// Plastinka desktop app (Electron).
// The player itself is the same web app (../index.html + ../engine.js, copied into ./app at build time).
// The desktop shell adds what a browser can't: a frameless, transparent, always-on-top mini player,
// global shortcuts that work in games, and "Open with Plastinka" for audio files.
const { app, BrowserWindow, ipcMain, shell, globalShortcut } = require('electron');
const path = require('path');
const fs = require('fs');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const AUDIO = /\.(mp3|m4a|aac|flac|wav|ogg|oga|opus|webm|weba|aif|aiff|mp4)$/i;
const MIME = { mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac', wav: 'audio/wav', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/ogg', webm: 'audio/webm', weba: 'audio/webm', aif: 'audio/aiff', aiff: 'audio/aiff', mp4: 'audio/mp4' };
let win = null, mini = null, pending = [];

function filesFrom(argv) { return argv.slice(1).filter(a => AUDIO.test(a) && fs.existsSync(a)); }
function sendFiles(paths) {
  if (!paths.length) return;
  if (!win || win.webContents.isLoading()) { pending.push(...paths); return; }
  const list = paths.map(p => { const ext = path.extname(p).slice(1).toLowerCase(); return { name: path.basename(p), type: MIME[ext] || '', data: fs.readFileSync(p) }; });
  win.webContents.send('open-files', list);
}

function create() {
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 380, minHeight: 520,
    backgroundColor: '#0b0b10', title: 'Plastinka', autoHideMenuBar: true,
    icon: path.join(__dirname, 'app', 'icons', 'icon-512.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, backgroundThrottling: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.on('did-finish-load', () => { const p = pending; pending = []; sendFiles(p); });

  win.webContents.setWindowOpenHandler(({ url, frameName }) => {
    if (frameName === 'plmini') {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          frame: false, transparent: true, backgroundColor: '#00000000', hasShadow: false, thickFrame: false,
          alwaysOnTop: true, resizable: false, maximizable: false, minimizable: false, fullscreenable: false,
          // never steals focus from a game or another program; stays out of Alt+Tab and the taskbar
          focusable: false, skipTaskbar: true, title: 'Plastinka mini',
          webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, backgroundThrottling: false }
        }
      };
    }
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('did-create-window', child => {
    mini = child;
    child.setAlwaysOnTop(true, 'screen-saver');
    child.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    child.setIgnoreMouseEvents(true, { forward: true });
    // full-screen games and Alt+Tab can push other windows down: keep putting the mini player back on top
    const keep = setInterval(() => { if (child.isDestroyed()) return; child.setAlwaysOnTop(true, 'screen-saver'); child.moveTop(); }, 1500);
    child.on('closed', () => { clearInterval(keep); mini = null; });
  });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); } });
  win.on('closed', () => { win = null; if (mini) mini.close(); });
}

ipcMain.on('mini-opened', () => {});
ipcMain.on('mini-closed', () => {});
ipcMain.on('mini-ignore', (e, ignore, forward) => { if (mini && !mini.isDestroyed()) mini.setIgnoreMouseEvents(!!ignore, ignore ? { forward: !!forward } : undefined); });
ipcMain.on('mini-move', (e, x, y) => { if (mini && !mini.isDestroyed()) { const b = mini.getBounds(); mini.setBounds({ x: Math.round(x), y: Math.round(y), width: b.width, height: b.height }); } });
// shortcuts that work everywhere (games, other programs, the mini player)
ipcMain.on('global-keys', (e, list) => {
  globalShortcut.unregisterAll();
  (list || []).forEach(([id, acc]) => { try { globalShortcut.register(acc, () => { if (win && !win.isDestroyed()) win.webContents.send('global-key', id); }); } catch (er) {} });
});
app.on('will-quit', () => globalShortcut.unregisterAll());

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', (e, argv) => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } sendFiles(filesFrom(argv)); });
  app.on('open-file', (e, p) => { e.preventDefault(); sendFiles([p]); }); // macOS
  app.whenReady().then(() => { create(); pending.push(...filesFrom(process.argv)); });
  app.on('window-all-closed', () => app.quit());
  app.on('activate', () => { if (!win) create(); });
}
