// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

const { ipcRenderer, contextBridge } = require("electron");

contextBridge.exposeInMainWorld("api", {
  // Electron Methods
  closeApp: () => ipcRenderer.send("close"),
  toggleFullScreen: (args) => ipcRenderer.send("change_fullscreen", args),
  setResolution: (args) => ipcRenderer.send("change_resolution", args),
  getSettings: () => ipcRenderer.sendSync("get_settings"),
  saveSettings: (args) => ipcRenderer.send("save_settings", args),
  selectFromDatabase: (args) =>
    ipcRenderer.sendSync("select_from_database", args),
});
