const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  isElectron: true,
  request: (req) => ipcRenderer.invoke('net:request', req),
  saveFile: (opts) => ipcRenderer.invoke('file:save', opts),
  openFile: (opts) => ipcRenderer.invoke('file:open', opts),
  openExternal: (url) => ipcRenderer.invoke('shell:open', url),
});
