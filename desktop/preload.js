const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('plastinkaNative', {
  miniOpened: () => ipcRenderer.send('mini-opened'),
  miniClosed: () => ipcRenderer.send('mini-closed'),
  miniIgnore: (ignore, forward) => ipcRenderer.send('mini-ignore', ignore, forward),
  miniMove: (x, y) => ipcRenderer.send('mini-move', x, y),
  setGlobalKeys: list => ipcRenderer.send('global-keys', list),
  onGlobalKey: cb => ipcRenderer.on('global-key', (e, id) => cb(id)),
  onOpenFiles: cb => ipcRenderer.on('open-files', (e, list) => cb(list))
});
