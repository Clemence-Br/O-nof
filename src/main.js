const { app, BrowserWindow, ipcMain } = require("electron");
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

/**
 * Creates the main application window, sets up IPC event listeners, and loads the initial HTML file.
 *
 * The window's size, fullscreen state, and other settings are retrieved from a persistent store.
 *
 * IPC Events:
 * - "close": Closes the application.
 * - "change_fullscreen": Toggles fullscreen mode based on the provided argument.
 * - "change_resolution": Changes the window resolution based on the provided argument.
 * - "get_settings": Returns the current settings stored in the persistent store.
 * - "select_from_database": Executes a select query on the database and returns the result.
 * - "save_settings": Saves the provided settings to the persistent store.
 */
const createWindow = () => {
  const store = new Store();

  // Store the database in the store
  store.set("database", database);
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: parseInt(
      store.get("settings", { resolution: "800x600" }).resolution.split("x")[0]
    ),
    height: parseInt(
      store.get("settings", { resolution: "800x600" }).resolution.split("x")[1]
    ),
    autoHideMenuBar: true,
    fullscreen: store.get("settings", true).fullscreen,
    icon: path.join(__dirname, "assets/icons/icon.png"),
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
    },
  });

  // and load the index.html of the app.
  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);
  mainWindow.center();
  mainWindow.setResizable(false);

  ipcMain.on("close", () => {
    app.quit();
  });

  ipcMain.on("change_fullscreen", (event, args) => {
    if (args.isFullScreen) {
      mainWindow.setFullScreen(true);
    } else {
      mainWindow.setFullScreen(false);
    }
  });

  ipcMain.on("change_resolution", (event, args) => {
    const [width, height] = args.split("x");
    mainWindow.setSize(parseInt(width), parseInt(height));
  });

  ipcMain.on("get_settings", (event) => {
    event.returnValue = store.get("settings", {
      fullscreen: true,
      resolution: "800x600",
      // sound: 100,
      // keyboard_controls: {
      //   up: "ArrowUp",
      //   down: "ArrowDown",
      //   left: "ArrowLeft",
      //   right: "ArrowRight",
      //   action: "Space",
      // },
    });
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

  ipcMain.on("save_settings", (event, args) => {
    store.set("settings", args);
  });

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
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

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
