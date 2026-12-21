// End-to-end check of the desktop app on a real Windows machine (GitHub Actions windows runner).
// Verifies: mini player stays above other windows and a full-screen "game", transparency/click-through
// window styles, a second launch exits quietly, and the app keeps running for several minutes.
const { _electron } = require('playwright-core');
const { execFileSync, spawn } = require('child_process');
const fs = require('fs'), path = require('path');

const EXE = process.env.PLASTINKA_EXE || path.resolve(__dirname, '../release/win-unpacked/Plastinka.exe');
const OUT = path.resolve(__dirname, '../test-out'); fs.mkdirSync(OUT, { recursive: true });
const ps = (...a) => execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'win.ps1'), ...a], { encoding: 'utf8' }).trim();
const wins = () => JSON.parse(ps('list'));
const shot = n => ps('shot', path.join(OUT, n + '.png'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const R = { checks: [] };
const check = (name, ok, info) => { R.checks.push({ name, ok: !!ok, info }); console.log((ok ? 'PASS ' : 'FAIL ') + name, info ? JSON.stringify(info) : ''); };
const above = (list, a, b) => { const A = list.find(w => w.title === a), B = list.find(w => w.title.startsWith(b)); return { ok: !!(A && B && A.z < B.z), mini: A, other: B }; };

(async () => {
  const launch = () => _electron.launch({ executablePath: EXE, args: [] });
  const app = await launch();
  R.memory = [];
  let phase = 'startup';
  const sample = async () => {
    const processes = await app.evaluate(({ app }) => app.getAppMetrics().map(p => ({
      type: p.type, pid: p.pid, kib: p.memory.privateBytes, resident: p.memory.workingSetSize
    })));
    const bytes = 1024 * processes.reduce((sum, p) => sum + p.kib, 0);
    R.memory.push({ phase, at: Date.now(), bytes, processes });
  };
  const page = await app.firstWindow();
  await sample();
  const monitor = setInterval(() => sample().catch(e => errs.push(String(e))), 500);
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await sleep(10000);
  await sample();
  phase = 'playback';
  await page.evaluate(() => { if (Plastinka.s.miniLock) Plastinka.setMiniLock(false); Plastinka.play(1); Plastinka.setMini('vinyl'); });
  await page.waitForFunction(() => Plastinka.playing);
  await sleep(3000);
  phase = 'mini';
  const wp = app.waitForEvent('window'); await page.evaluate(() => Plastinka.openPiP()); await wp; await sleep(2500);

  let L = wins(); R.start = L;
  const m = L.find(w => w.title === 'Plastinka mini');
  check('mini window exists', !!m, m);
  check('mini is topmost', m && m.topmost, m);
  check('mini is layered (transparent window)', m && m.layered, m);
  check('mini lets clicks through when idle', m && m.transparent, m);
  check('music playing', await page.evaluate(() => Plastinka.playing));
  shot('1-mini-over-app');

  const np = spawn('notepad.exe'); await sleep(3000);
  L = wins(); R.notepad = L;
  check('mini above Notepad (Notepad focused)', above(L, 'Plastinka mini', 'Untitled').ok || above(L, 'Plastinka mini', '*Untitled').ok || above(L, 'Plastinka mini', 'Notepad').ok, L.slice(0, 6));
  shot('2-mini-over-notepad');

  const g1 = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'win.ps1'), 'game', 'normal']); await sleep(5000);
  L = wins(); R.game = L;
  check('mini above borderless full-screen game', above(L, 'Plastinka mini', 'FakeGame').ok, L.slice(0, 6));
  shot('3-mini-over-game');
  g1.kill(); try { execFileSync('taskkill', ['/F', '/T', '/PID', String(g1.pid)]); } catch (e) {}
  await sleep(1500);

  const g2 = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'win.ps1'), 'game', 'topmost']); await sleep(7000);
  L = wins(); R.gameTop = L;
  // Observe repeated attempts to steal z-order, including the initial snapshot.
  const frames = [L, ...ps('sample').split(/\r?\n/).map(line => JSON.parse(line))];
  let visible = 0, misses = 0, longest = 0;
  for (const frame of frames) {
    if (above(frame, 'Plastinka mini', 'FakeGame').ok) { visible++; misses = 0; }
    else longest = Math.max(longest, ++misses);
  }
  R.competition = { visible, total: frames.length, longest, initial: above(L, 'Plastinka mini', 'FakeGame').ok };
  check('mini recovers from repeated topmost requests', visible >= frames.length * 0.85 && longest <= 3, R.competition);
  shot('4-mini-over-topmost-game');
  try { execFileSync('taskkill', ['/F', '/T', '/PID', String(g2.pid)]); } catch (e) {}
  await sleep(1500);

  // lock mode: clicks pass through completely
  await page.evaluate(() => Plastinka.setMiniLock(true)); await sleep(800);
  L = wins(); const ml = L.find(w => w.title === 'Plastinka mini');
  check('lock makes mini click-through', ml && ml.transparent, ml);
  await page.evaluate(() => Plastinka.setMiniLock(false));

  // second launch must exit quietly (no error dialog) and keep the first copy
  const t0 = Date.now(); let code = null;
  try { execFileSync(EXE, [], { timeout: 20000 }); code = 0; } catch (e) { code = e.status; }
  await sleep(1500); L = wins();
  check('second launch exits quietly', code === 0 && !L.some(w => /^Error$/i.test(w.title) || /JavaScript error/i.test(w.title)), { code, ms: Date.now() - t0, titles: L.map(w => w.title).slice(0, 10) });

  try { await require('./modes')({ app, page, ps, wins, shot, sleep, check }); }
  catch (err) { check('Windows modes test', false, String(err)); }
  try { await require('./controls')({ page, app, check, sleep, wins, shot }); }
  catch (err) { check('Desktop controls test', false, String(err)); }
  phase = 'import';
  await page.evaluate(() => {
    const n = 44100 * 2 * 120;
    const a = new ArrayBuffer(44 + n), v = new DataView(a);
    for (let [i, str] of [[0,'RIFF'], [8,'WAVEfmt '], [36,'data']])
      for (const c of str) v.setUint8(i++, c.charCodeAt(0));
    for (const [i,x] of [[4,n+36],[16,16],[20,65537],[24,44100],[28,88200],[32,1048578],[40,n]])
      v.setUint32(i,x,true);
    for (let i=44; i<a.byteLength; i+=2) v.setInt16(i,12000*Math.sin(i/32),true);
    Plastinka.addFiles(Array.from({length: 5}, (_,i) => new File([a], 'ram-'+i+'.wav', {type:'audio/wav'})));
  });
  await page.waitForFunction(() => Plastinka.tracks.filter(t => t.file && t.state === 'ready').length >= 5, null, {timeout: 90000});
  await sample();
  phase = 'soak';
  // stability: keep running and playing for a few minutes
  const mins = +(process.env.SOAK_MIN || 4);
  for (let i = 1; i <= mins * 2; i++) {
    await sleep(30000);
    let alive = true, playing = false, miniOpen = false;
    try { const st = await page.evaluate(() => ({ p: Plastinka.playing, m: !!Plastinka.pip })); playing = st.p; miniOpen = st.m; } catch (e) { alive = false; }
    L = wins(); const mm = L.find(w => w.title === 'Plastinka mini');
    R['soak' + i] = { alive, playing, miniOpen, mini: mm };
    console.log('soak', i * 30, 's', JSON.stringify(R['soak' + i]));
    if (!alive) break;
  }
  const last = R['soak' + mins * 2] || {};
  check('still running after ' + mins + ' min', last.alive && last.miniOpen, last);
  check('mini still topmost after ' + mins + ' min', last.mini && last.mini.topmost, last.mini);
  clearInterval(monitor);
  await sample();
  for (const name of ['startup','playback','mini','import','soak']) {
    const rows = R.memory.filter(m => m.phase === name);
    const peak = Math.max(...rows.map(m => m.bytes));
    console.log('RAM', name, 'peak MB', Math.round(peak/1e6), 'last MB', Math.round(rows.at(-1)?.bytes/1e6));
    check(name + ' private memory under 1 GB', peak > 0 && peak < 1e9);
  }
  shot('5-after-soak');
  check('no page errors', errs.length === 0, errs.slice(0, 5));

  try { R.log = fs.readFileSync(path.join(process.env.APPDATA, 'Plastinka', 'plastinka.log'), 'utf8'); } catch (e) { R.log = String(e); }
  try { np.kill(); } catch (e) {}
  const keys = await page.evaluate(() => {
    const imported = Plastinka.tracks.filter(t => t.file && /^ram-/.test(t.file.name));
    Plastinka.like(imported[0], true);
    return imported.map(t => t.key).sort();
  });
  await require("./collection")(page,check);
  await app.close();
  if (process.env.GITHUB_ACTIONS === 'true' && process.env.PLASTINKA_INSTALLER) {
    // Only reinstall in the disposable CI directory, never in a developer's profile.
    const dest = path.resolve(process.env.RUNNER_TEMP, 'Plastinka Beta');
    if (path.dirname(EXE) !== dest) throw Error('Unexpected installation directory');
    execFileSync(process.env.PLASTINKA_INSTALLER, ['/S', '/D=' + dest], {
      windowsVerbatimArguments: true, timeout: 120000
    });
    check('reinstall completed', fs.existsSync(EXE));
  }
  const restarted = await launch();
  try {
    const restored = await restarted.firstWindow();
    await restored.waitForFunction(() => Plastinka.tracks.some(t => t.demo));
    check('restored playlist persists', await restored.evaluate(()=>Plastinka.lib.playlists.some(p=>p.name==='Night • Ніч' && p.keys.length===2)));
    const library = await restored.evaluate(() => {
      const imports = Plastinka.tracks.filter(t => t.file && /^ram-/.test(t.file.name));
      return { keys: imports.map(t => t.key).sort(), likes: imports.filter(t => Plastinka.isLiked(t)).length };
    });
    check('five distinct files restored after exit', new Set(keys).size === 5 &&
      JSON.stringify(keys) === JSON.stringify(library.keys), library);
    check('like survives restart', library.likes === 1);
    await restored.evaluate(() => Plastinka.play(Plastinka.tracks.findIndex(t => t.file)));
    await restored.waitForFunction(() => Plastinka.playing && Plastinka.active().el.currentTime > 0.3);
    check('restored audio plays', true);
  } finally { await restarted.close(); }
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 2));
  const failed = R.checks.filter(c => !c.ok).map(c => c.name);
  if (failed.length) process.exitCode = 1;
  console.log(failed.length ? 'FAILED: ' + failed.join('; ') : 'ALL PASSED');
})().catch(e => { console.error(e); fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(Object.assign(R, { crash: String(e.stack || e) }), null, 2)); process.exit(1); });
