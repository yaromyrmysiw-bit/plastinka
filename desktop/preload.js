const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('plastinkaNative', {
  desktop: options => ipcRenderer.send('desktop-options', options),
  recoverMini: () => ipcRenderer.send('recover-mini'),
  onDesktop: cb => ipcRenderer.on('desktop-command', (_, id) => cb(id)),
  onMiniHover: cb => ipcRenderer.on('mini-hover', (_, x, y) => cb(x, y)),
  miniOpened: () => ipcRenderer.send('mini-opened'),
  miniClosed: () => ipcRenderer.send('mini-closed'),
  miniIgnore: (ignore, forward) => ipcRenderer.send('mini-ignore', ignore, forward),
  miniDrag: action => ipcRenderer.send('mini-drag', action),
  setGlobalKeys: list => ipcRenderer.send('global-keys', list),
  onGlobalKey: cb => ipcRenderer.on('global-key', (e, id) => cb(id)),
  setPlaying: v => ipcRenderer.send('playing', v),
  onKeysFailed: cb => ipcRenderer.on('global-keys-failed', (e, l) => cb(l)),
  onUpdate: cb => ipcRenderer.on('update', (e, url) => cb(url)),
  onOpenFiles: cb => {
    for (const event of ['audio-start', 'audio-chunk', 'audio-end', 'audio-error']) {
      ipcRenderer.on(event, (_, value) => cb(event, value));
    }
  }
});
