const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    fullscreen: true,          // ✅ Full screen
    frame: false,              // ✅ No window controls (POS style)
    alwaysOnTop: true,         // ✅ Prevent accidental minimize
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
      devTools: false
    }
  });

  win.loadFile("renderer/index.html");

  // Remove menu & shortcuts
  win.setMenu(null);
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
