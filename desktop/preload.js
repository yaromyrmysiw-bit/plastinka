const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('plastinkaNative', {
  miniOpened: () => ipcRenderer.send('mini-opened'),
  miniClosed: () => ipcRenderer.send('mini-closed'),
  onOpenFiles: cb => ipcRenderer.on('open-files', (e, list) => cb(list))
});
