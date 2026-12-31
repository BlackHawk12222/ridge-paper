// The only thing the page can ask the desktop app: is there a newer app, and install it.
const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('ridgeDesktop', {
  check: () => ipcRenderer.invoke('ridge:check'),
  install: () => ipcRenderer.invoke('ridge:install')
})
