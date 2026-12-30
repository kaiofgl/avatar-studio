const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

const DEV_URL = process.env.VITE_DEV_SERVER_URL;
const ALLOWED_HOSTS = ['generativelanguage.googleapis.com'];

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: '#0b0b10',
    title: 'Avatar Studio',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Links externos abrem no navegador padrão
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  if (DEV_URL) win.loadURL(DEV_URL);
  else win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
}

// Proxy HTTP para a API do Google (evita CORS e mantém a chave fora do navegador)
ipcMain.handle('net:request', async (_e, req) => {
  const url = new URL(req.url);
  if (!ALLOWED_HOSTS.includes(url.hostname) && !url.hostname.endsWith('.googleusercontent.com') && !url.hostname.endsWith('.googleapis.com')) {
    throw new Error('Host não permitido: ' + url.hostname);
  }
  const res = await fetch(req.url, {
    method: req.method || 'GET',
    headers: req.headers || {},
    body: req.body,
    redirect: 'follow',
  });
  const contentType = res.headers.get('content-type') || '';
  if (req.responseType === 'binary') {
    const buf = Buffer.from(await res.arrayBuffer());
    return { status: res.status, ok: res.ok, contentType, base64: buf.toString('base64') };
  }
  const text = await res.text();
  return { status: res.status, ok: res.ok, contentType, text };
});

ipcMain.handle('file:save', async (_e, { defaultName, base64, filters }) => {
  const { canceled, filePath } = await dialog.showSaveDialog({ defaultPath: defaultName, filters });
  if (canceled || !filePath) return { saved: false };
  await fs.writeFile(filePath, Buffer.from(base64, 'base64'));
  return { saved: true, filePath };
});

ipcMain.handle('file:open', async (_e, { filters }) => {
  const { canceled, filePaths } = await dialog.showOpenDialog({ properties: ['openFile'], filters });
  if (canceled || !filePaths[0]) return null;
  const buf = await fs.readFile(filePaths[0]);
  return { name: path.basename(filePaths[0]), base64: buf.toString('base64') };
});

ipcMain.handle('shell:open', (_e, url) => {
  if (/^https?:/.test(url)) return shell.openExternal(url);
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
