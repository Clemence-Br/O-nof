/**
 * Exposes Electron IPC methods to the renderer process via the `api` object.
 *
 * @namespace api
 * @property {Function} closeApp - Sends a message to close the application.
 * @property {Function} toggleFullScreen - Sends a message to toggle full screen mode.
 * @property {Function} setResolution - Sends a message to change the screen resolution.
 * @property {Function} getSettings - Sends a synchronous message to get application settings.
 * @property {Function} saveSettings - Sends a message to save application settings.
 * @property {Function} selectFromDatabase - Sends a synchronous message to select data from the database.
 */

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
