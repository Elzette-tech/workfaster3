import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import path from 'path'
import url from 'url'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.ico?asset'


function createMainWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    title: 'Work Faster',
    width: 400,
    height: 400,
    frame: false,
    autoHideMenuBar: true,
    icon: path.join(__dirname, '../../resources/icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
    },
  });

  
  const startURL = url.format({
    pathname: path.join(__dirname, '../renderer/index.html'),
    protocol: 'file:',
    slashes: true,
  });

  mainWindow.loadURL(startURL);

  mainWindow.setAlwaysOnTop(true, "screen-saver");

  // listen for 'close-app' event
  ipcMain.on('close-app', () => {
    console.log("main: received close-app event");
    app.quit(); // This will close the entire app
  });
}

app.whenReady().then(createMainWindow);
console.log("Preload path:", path.join(__dirname, 'preload.js'));



// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
