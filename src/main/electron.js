const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const Store = require('electron-store');

const store = new Store();
let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    backgroundColor: '#0f0f0f',
    frame: true,
    titleBarStyle: 'default',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    icon: path.join(__dirname, '../../build/icon.png')
  });

  // Load the app
  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Window state management
  const windowState = store.get('windowState', {
    width: 1400,
    height: 900,
    x: undefined,
    y: undefined
  });

  if (windowState.width && windowState.height) {
    mainWindow.setBounds({
      width: windowState.width,
      height: windowState.height,
      x: windowState.x,
      y: windowState.y
    });
  }

  mainWindow.on('close', () => {
    const bounds = mainWindow.getBounds();
    store.set('windowState', bounds);
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC handlers for backend communication
ipcMain.handle('optimize-route', async (event, data) => {
  try {
    const axios = require('axios');
    const response = await axios.post('http://localhost:8000/api/optimize', data);
    return response.data;
  } catch (error) {
    console.error('Route optimization error:', error);
    return { error: error.message };
  }
});

ipcMain.handle('save-route', async (event, routeData) => {
  const routes = store.get('savedRoutes', []);
  routes.push({
    ...routeData,
    savedAt: new Date().toISOString()
  });
  store.set('savedRoutes', routes);
  return { success: true };
});

ipcMain.handle('get-saved-routes', async () => {
  return store.get('savedRoutes', []);
});

ipcMain.handle('delete-route', async (event, routeId) => {
  const routes = store.get('savedRoutes', []);
  const filtered = routes.filter(r => r.id !== routeId);
  store.set('savedRoutes', filtered);
  return { success: true };
});

ipcMain.handle('export-route', async (event, routeData) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'Export Route',
    defaultPath: `route-${Date.now()}.json`,
    filters: [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePath) {
    const fs = require('fs');
    fs.writeFileSync(result.filePath, JSON.stringify(routeData, null, 2));
    return { success: true, path: result.filePath };
  }

  return { success: false };
});
