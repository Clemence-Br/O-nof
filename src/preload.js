const { ipcRenderer, contextBridge } = require("electron");
/**
 * Exposes methods to the main world via Electron's contextBridge.
 *
 * @namespace api
 */

contextBridge.exposeInMainWorld("api", {
  /**
   * Sends a request to close the application.
   *
   * @function closeApp
   */
  closeApp: () => ipcRenderer.send("close"),

  /**
   * Sends a synchronous request to select data from the database.
   *
   * @function selectFromDatabase
   * @param {Object} args - The arguments to be sent with the request.
   * @returns {any} The result of the database selection.
   */
  selectFromDatabase: (args) =>
    ipcRenderer.sendSync("select_from_database", args),
});
