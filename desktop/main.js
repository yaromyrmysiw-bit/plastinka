// Plastinka desktop app (Electron).
// The player itself is the same web app (../index.html + ../engine.js, copied into ./app at build time).
// The desktop shell adds what a browser can't: a frameless, transparent, always-on-top mini player,
// global shortcuts that work in games, and "Open with Plastinka" for audio files.
const { app, BrowserWindow, ipcMain, shell, globalShortcut, screen, powerMonitor, Tray, Menu, nativeImage, Notification, net } = require('electron');
const path = require('path');
const fs = require('fs');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const AUDIO = /\.(mp3|m4a|aac|flac|wav|ogg|oga|opus|webm|weba|aif|aiff|mp4)$/i;
const MIME = { mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac', wav: 'audio/wav', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/ogg', webm: 'audio/webm', weba: 'audio/webm', aif: 'audio/aiff', aiff: 'audio/aiff', mp4: 'audio/mp4' };
let win = null, mini = null, pending = [], tray = null, quitting = false, playing = false;
const BUILD = (() => { try { return require('./build.json').n | 0; } catch (e) { return 0; } })();

function filesFrom(argv) { return argv.slice(1).filter(a => AUDIO.test(a) && fs.existsSync(a)); }
let imports = Promise.resolve();
function sendFiles(paths) {
  if (!paths.length) return;
  if (!win || win.webContents.isLoading()) { pending.push(...paths); return; }
  // Bound IPC messages even for large mixes opened from Explorer.
  const target = win.webContents;
  for (const file of paths) {
    imports = imports.then(async () => {
      const ext = path.extname(file).slice(1).toLowerCase();
      const stat = await fs.promises.stat(file);
      if (!stat.isFile() || !MIME[ext]) return;
      target.send('audio-start', { name: path.basename(file), type: MIME[ext], lastModified: Math.trunc(stat.mtimeMs) });
      for await (const chunk of fs.createReadStream(file, { highWaterMark: 1024 * 1024 })) {
        target.send('audio-chunk', chunk);
      }
      target.send('audio-end');
    }).catch(err => {
      if (!target.isDestroyed()) target.send('audio-error');
      log('Audio import failed', err.code || 'read error');
    });
  }
}

// keep a window fully on a connected screen (monitor unplugged, resolution or scaling changed)
// log file + recovery: if a part of the app crashes, write why and bring it back instead of closing
const LOG = path.join(app.getPath('userData'), 'plastinka.log');
function log(...a) { try { fs.appendFileSync(LOG, new Date().toISOString() + ' ' + a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ') + '\n'); } catch (e) {} }
process.on('uncaughtException', e => log('main error', String(e && e.stack || e)));
process.on('unhandledRejection', e => log('main rejection', String(e && e.stack || e)));
app.on('child-process-gone', (e, d) => log('child process gone', d));
app.on('render-process-gone', (e, wc, d) => {
  log('renderer gone', d);
  if (d.reason === 'clean-exit') return;
  if (win && !win.isDestroyed() && wc === win.webContents) setTimeout(() => { if (win && !win.isDestroyed()) win.reload(); }, 500);
});
app.on('ready', () => log('start', app.getVersion(), 'build', BUILD, process.platform, require('os').release()));
function onScreen(w) {
  if (!w || w.isDestroyed()) return;
  const b = w.getBounds(), wa = screen.getDisplayMatching(b).workArea;
  const x = Math.min(Math.max(b.x, wa.x), wa.x + wa.width - Math.min(b.width, wa.width));
  const y = Math.min(Math.max(b.y, wa.y), wa.y + wa.height - Math.min(b.height, wa.height));
  if (x !== b.x || y !== b.y) w.setBounds({ x, y, width: b.width, height: b.height });
}
let prefs = {};
function positionMini(w = mini, display) {
  if (!w || w.isDestroyed() || drag) return;
  if (!['tl','tr','bl','br'].includes(prefs.corner)) return onScreen(w);
  const b = w.getBounds();
  const a = (display || screen.getDisplayMatching(b)).workArea;
  const gap = Math.min(64, Math.max(0, Number(prefs.gap) || 0));
  const x = prefs.corner.endsWith('r') ? a.width - b.width - gap : gap;
  const y = prefs.corner.startsWith('b') ? a.height - b.height - gap : gap;
  w.setPosition(a.x + Math.max(0, Math.min(x, a.width-b.width)), a.y + Math.max(0, Math.min(y, a.height-b.height)));
}
ipcMain.on('desktop-options', (e, options) => {
  if (e.sender !== win?.webContents || !options) return;
  prefs = options;
  if (mini && !mini.isDestroyed()) {
    mini.setOpacity(Math.max(.35, Math.min(1, Number(prefs.opacity)/100 || 1)));
    positionMini();
  }
});
ipcMain.on('recover-mini', e => {
  if (e.sender === win?.webContents) positionMini(mini, screen.getPrimaryDisplay());
});
function showMain() { if (!win) return create(); if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
function send(ch, ...a) { if (win && !win.isDestroyed()) win.webContents.send(ch, ...a); }
function makeTray() {
  if (tray) return;
  tray = new Tray(nativeImage.createFromPath(path.join(__dirname, 'app', 'icons', 'favicon-32.png')));
  tray.setToolTip('Plastinka');
  const action = (label,id) => ({label,click:()=>send('desktop-command',id)});
  const key = (label,id) => ({label,click:()=>send('global-key',id)});
  const menu = () => Menu.buildFromTemplate([
    { label: 'Open Plastinka', click: showMain },
    { label: playing ? 'Pause' : 'Play', click: () => send('global-key', 'play') },
    { label: 'Next track', click: () => send('global-key', 'next') },
    { label: 'Previous track', click: () => send('global-key', 'prev') },
    { label: 'Mini player', click: () => send('global-key', 'mini') },
    action('Unlock mini player','unlock'),
    action('Bring back to primary screen','recover'),
    { label:'Profiles',submenu:[action('Game','game'),action('Stream','stream'),action('Work','work'),action('Night','night'),action('My layout','load')] },
    { label:'Audio',submenu:[key('Mute / unmute','mute'),action('Quiet for call / restore','duck'),key('Volume up','volUp'),key('Volume down','volDown'),key('Back 5 s','back'),key('Forward 5 s','fwd'),key('Like / unlike','like'),key('Shuffle','shuffle'),key('Repeat','repeat')] },
    { label:'Sleep timer',submenu:[action('After this track','timerEnd'),action('30 min','timer30'),action('60 min','timer60'),action('Cancel','timerOff')] },
    action(prefs.noKeys ? 'Enable global shortcuts' : 'Disable global shortcuts','keys'),
    { label:'Desktop settings',click:()=>{showMain();send('desktop-command','settings');} },
    { type: 'separator' },
    { label: 'Quit', click: () => { quitting = true; app.quit(); } }
  ]);
  tray.on('click', showMain);
  tray.on('right-click', () => tray.popUpContextMenu(menu()));
  tray.setContextMenu(process.platform === 'darwin' ? menu() : null);
}
function checkUpdate() {
  if (!BUILD || app.getVersion().includes('-')) return;
  const req = net.request({ url: 'https://api.github.com/repos/yaromyrmysiw-bit/plastinka/releases/latest', headers: { 'User-Agent': 'Plastinka-desktop' } });
  let body = '';
  req.on('response', r => { r.on('data', c => body += c); r.on('end', () => {
    try { const j = JSON.parse(body), n = +String(j.tag_name || '').replace(/\D/g, ''); if (n > BUILD && j.html_url === 'https://github.com/yaromyrmysiw-bit/plastinka/releases/tag/desktop-' + n) {
      send('update', j.html_url);
      if (!prefs.quiet && Notification.isSupported()) { const no = new Notification({ title: 'Plastinka', body: 'A new version is available. Click to download.' }); no.on('click', () => shell.openExternal(j.html_url)); no.show(); }
    } } catch (e) {}
  }); });
  req.on('error', () => {}); req.end();
}

function create() {
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 380, minHeight: 520,
    backgroundColor: '#0b0b10', title: 'Plastinka', autoHideMenuBar: true,
    icon: path.join(__dirname, 'app', 'icons', 'icon-512.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, backgroundThrottling: false }
  });
  // closing the window while music plays or the mini player is open keeps Plastinka running in the tray
  win.on('close', e => { if (quitting) return; if (playing || mini || prefs.keepTray) { e.preventDefault(); win.hide(); makeTray(); if (!prefs.quiet && !app._trayHint && Notification.isSupported()) { app._trayHint = 1; new Notification({ title: 'Plastinka keeps playing', body: 'It is in the tray (next to the clock). Right-click the icon to quit.' }).show(); } } });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.on('did-finish-load', () => { const p = pending; pending = []; sendFiles(p); });

  win.webContents.setWindowOpenHandler(({ url, frameName }) => {
    if (frameName === 'plmini' && url === 'about:blank') {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          frame: false, transparent: true, backgroundColor: '#00000000', hasShadow: false, thickFrame: false,
          alwaysOnTop: true, resizable: false, maximizable: false, minimizable: false, fullscreenable: false,
          // never steals focus from a game or another program; stays out of Alt+Tab and the taskbar
          focusable: false, skipTaskbar: true, show: false, title: 'Plastinka mini',
          webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, backgroundThrottling: false }
        }
      };
    }

    return { action: 'deny' };
  });
  win.webContents.on('did-create-window', child => {
    mini = child;
    child.webContents.setWindowOpenHandler(() => ({action:'deny'}));
    child.webContents.on('will-navigate', e => e.preventDefault());
    makeTray();
    const top = () => { if (!child.isDestroyed()) child.setAlwaysOnTop(true, 'screen-saver', 1); };
    top();
    child.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    child.showInactive(); // appear without taking focus from the game / current program
    // other "always on top" programs or games can knock us down: put the flag back whenever it changes
    child.on('always-on-top-changed', (e, on) => { if (!on) setTimeout(top, 50); });
    child.on('blur', top); child.on('show', top);
    child.setIgnoreMouseEvents(true, { forward: true });
    child.clickThrough = true;
    let fit;
    const scheduleFit = () => {
      clearTimeout(fit);
      fit = setTimeout(() => { if (!drag) positionMini(child); }, 100);
    };
    child.on('resize', scheduleFit);
    scheduleFit();
    // A competing topmost window can cover the player without changing its flag.
    // Only use the shorter recovery interval while another Windows app has focus.
    let keep;
    const recover = () => {
      if (quitting || child.isDestroyed()) return;
      if (!child.isVisible()) child.showInactive();
      if (!child.isAlwaysOnTop()) top();
      child.moveTop();
      // Windows can stop forwarding mousemove after click-through is unlocked.
      // Recheck hit testing only inside the mini, never move it from this timer.
      if (process.platform === 'win32' && child.clickThrough && !child.locked && !drag) {
        const c = screen.getCursorScreenPoint(), b = child.getBounds();
        const x = c.x - b.x, y = c.y - b.y;
        if (x >= 0 && y >= 0 && x < b.width && y < b.height) send('mini-hover', x, y);
      }
      const background = process.platform === 'win32' && win && !win.isDestroyed() && !win.isFocused();
      keep = setTimeout(recover, background ? 40 : 150);
    };
    recover();
    child.on('closed', () => {
      clearTimeout(keep);
      clearTimeout(fit);
      if (mini === child) { drag = null; mini = null; }
    });
  });
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.on('closed', () => { log('main window closed'); win = null; if (mini) mini.close(); });
  win.webContents.on('unresponsive', () => log('main window unresponsive'));
  win.webContents.on('console-message', (e, level, msg) => { if (level >= 3) log('page error', msg); });
}

ipcMain.on('mini-opened', () => { if (win && !win.isVisible()) makeTray(); });
ipcMain.on('mini-closed', () => {});
ipcMain.on('mini-ignore', (e, ignore, forward) => {
  if (!mini || mini.isDestroyed() || e.sender !== win?.webContents) return;
  mini.clickThrough = !!ignore;
  mini.locked = ignore && !forward;
  if (mini.locked) drag = null;
  mini.setIgnoreMouseEvents(!!ignore, ignore ? { forward: !!forward } : undefined);
});
// Only move in response to captured pointer motion. A missing pointerup must
// never leave a cursor polling loop running over another application.
let drag = null;
ipcMain.on('mini-drag', (e, action) => {
  if (!mini || mini.isDestroyed() || e.sender !== win?.webContents) return;
  if (action === 'end') {
    drag = null;
    onScreen(mini);
    return;
  }
  const cursor = screen.getCursorScreenPoint();
  if (mini.locked || prefs.freeze) return;
  if (action === 'start') {
    const b = mini.getBounds();
    drag = { dx: cursor.x - b.x, dy: cursor.y - b.y };
  } else if (action === 'move' && drag) {
    mini.setPosition(cursor.x - drag.dx, cursor.y - drag.dy);
  }
});
// shortcuts that work everywhere (games, other programs, the mini player)
ipcMain.on('global-keys', (e, list) => {
  globalShortcut.unregisterAll();
  const failed = [];
  (list || []).forEach(([id, acc]) => { let ok = false; try { ok = globalShortcut.register(acc, () => send('global-key', id)); } catch (er) {} if (!ok) failed.push(acc); });
  if (failed.length) { makeTray(); send('global-keys-failed', failed); } // another program already uses them
});
ipcMain.on('playing', (e, v) => { playing = !!v; });

app.on('will-quit', () => { if (app.isReady()) globalShortcut.unregisterAll(); });

if (!app.requestSingleInstanceLock()) { app.exit(0); }
else {
  app.on('second-instance', (e, argv) => {
    const files = filesFrom(argv);
    if (!files.length || prefs.focusImport !== false) showMain();
    sendFiles(files);
  });
  app.on('before-quit', () => { quitting = true; log('quit'); });
  app.on('open-file', (e, p) => { e.preventDefault(); sendFiles([p]); }); // macOS
  app.whenReady().then(() => {
    create(); makeTray(); pending.push(...filesFrom(process.argv));
    let settled;
    const fix = () => {
      drag = null;
      onScreen(win);
      onScreen(mini);
      // Display drivers can report a temporary work area during a mode switch.
      clearTimeout(settled);
      settled = setTimeout(() => {
        if (!drag) positionMini();
        if (!quitting && mini && !mini.isDestroyed()) {
          mini.setAlwaysOnTop(true, 'screen-saver', 1);
          mini.moveTop();
        }
      }, 500);
    };
    screen.on('display-added', fix);
    powerMonitor.on('lock-screen', () => send('desktop-command','pauseLock'));
    powerMonitor.on('suspend', () => send('desktop-command','pauseSleep'));
    powerMonitor.on('resume', fix);
    powerMonitor.on('unlock-screen', fix);
    screen.on('display-removed', fix); screen.on('display-metrics-changed', fix);
    setTimeout(checkUpdate, 8000);
  });
  app.on('window-all-closed', () => app.quit());
  app.on('activate', showMain);
}
