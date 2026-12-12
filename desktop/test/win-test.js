// End-to-end check of the desktop app on a real Windows machine (GitHub Actions windows runner).
// Verifies: mini player stays above other windows and a full-screen "game", transparency/click-through
// window styles, a second launch exits quietly, and the app keeps running for several minutes.
const { _electron } = require('playwright-core');
const { execFileSync, spawn } = require('child_process');
const fs = require('fs'), path = require('path');

const EXE = path.resolve(__dirname, '../release/win-unpacked/Plastinka.exe');
const OUT = path.resolve(__dirname, '../test-out'); fs.mkdirSync(OUT, { recursive: true });
const ps = (...a) => execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'win.ps1'), ...a], { encoding: 'utf8' }).trim();
const wins = () => JSON.parse(ps('list'));
const shot = n => ps('shot', path.join(OUT, n + '.png'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const R = { checks: [] };
const check = (name, ok, info) => { R.checks.push({ name, ok: !!ok, info }); console.log((ok ? 'PASS ' : 'FAIL ') + name, info ? JSON.stringify(info) : ''); };
const above = (list, a, b) => { const A = list.find(w => w.title === a), B = list.find(w => w.title.startsWith(b)); return { ok: !!(A && B && A.z < B.z), mini: A, other: B }; };

(async () => {
  const app = await _electron.launch({ executablePath: EXE, args: [] });
  const page = await app.firstWindow();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await sleep(5000);
  await page.evaluate(() => { if (Plastinka.s.miniLock) Plastinka.setMiniLock(false); Plastinka.play(1); Plastinka.setMini('vinyl'); });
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
  check('mini above a game that forces itself on top (best effort)', above(L, 'Plastinka mini', 'FakeGame').ok, L.slice(0, 6));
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
  shot('5-after-soak');
  check('no page errors', errs.length === 0, errs.slice(0, 5));

  try { R.log = fs.readFileSync(path.join(process.env.APPDATA, 'Plastinka', 'plastinka.log'), 'utf8'); } catch (e) { R.log = String(e); }
  try { np.kill(); } catch (e) {}
  await app.close().catch(() => {});
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(R, null, 2));
  const failed = R.checks.filter(c => !c.ok).map(c => c.name);
  console.log(failed.length ? 'FAILED: ' + failed.join('; ') : 'ALL PASSED');
})().catch(e => { console.error(e); fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(Object.assign(R, { crash: String(e.stack || e) }), null, 2)); process.exit(1); });
