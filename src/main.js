const { app, BrowserWindow, ipcMain, globalShortcut } = require("electron");
const path = require("node:path");
import Store from "electron-store";
import database from "./data/database";
import { selectQuery } from "./data/dataBaseFunctions";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require("electron-squirrel-startup")) {
  app.quit();
}

app.commandLine.appendSwitch("high-dpi-support", 1);
app.commandLine.appendSwitch("force-device-scale-factor", 1);

app.disableHardwareAcceleration();

/**
 * Creates the main application window, sets up IPC event listeners, and loads the initial HTML file.
 *
 * - Stores the database in the store.
 * - Creates the browser window with specified options.
 * - Loads the index.html of the app.
 * - Centers the main window.
 * - Sets up IPC event listeners for closing the app and selecting from the database.
 */
const createWindow = () => {
  const store = new Store();

  // Store the database in the store
  store.set("database", database);
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    autoHideMenuBar: true,
    fullscreen: true,
    icon: path.join(__dirname, "assets/icons/icon.png"),
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
    },
  });

  // and load the index.html of the app.
  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);
  mainWindow.center();

  ipcMain.on("close", () => {
    app.quit();
  });

  // Args Format: { table: string, selectedColumns: string[], condition: {column: string, value: any, comparisonFunction: string}[] }
  ipcMain.on("select_from_database", (event, args) => {
    event.returnValue = selectQuery(
      store,
      args.table,
      args.selectedColumns,
      args.condition
    );
  });

  // Open the DevTools.
  //mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// app.on("browser-window-focus", () => {
//   globalShortcut.register("F11", () => {
//     console.log("F11 is pressed: Shortcut Disabled");
//   });
// });

// app.on("browser-window-blur", () => {
//   globalShortcut.unregister("F11");
// });

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
