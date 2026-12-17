const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('plastinkaNative', {
  miniOpened: () => ipcRenderer.send('mini-opened'),
  miniClosed: () => ipcRenderer.send('mini-closed'),
  miniIgnore: (ignore, forward) => ipcRenderer.send('mini-ignore', ignore, forward),
  miniMove: (x, y) => ipcRenderer.send('mini-move', x, y),
  miniDrag: on => ipcRenderer.send('mini-drag', on),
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
