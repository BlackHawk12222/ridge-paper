// Desktop shell for Ridge Paper: the live site in its own window, so the app and the website are always the same.
const { app, BrowserWindow, shell, session, ipcMain, net } = require('electron')
const path = require('path')
const HOME = process.env.RIDGE_URL || 'https://blackhawk12222.github.io/ridge-paper/'
const ours = url => url.startsWith(HOME) || url.startsWith('blob:') || url === 'about:blank'
const RELEASE = 'https://github.com/BlackHawk12222/ridge-paper/releases/download/desktop/'
const web = url => { if (/^(https?|mailto):/.test(url)) shell.openExternal(url) }
let win

function open() {
  win = new BrowserWindow({ width: 1280, height: 840, minWidth: 380, minHeight: 500, title: 'Ridge Paper', autoHideMenuBar: true, backgroundColor: '#ffffff', webPreferences: { preload: path.join(__dirname, 'preload.js') } })
  const wc = win.webContents
  wc.setWindowOpenHandler(({ url }) => { web(url); return { action: 'deny' } })
  wc.on('will-navigate', (e, url) => { if (!ours(url) && !url.startsWith('data:')) { e.preventDefault(); web(url) } })
  // first launch with no internet: say so and offer to try again
  wc.on('did-fail-load', (e, code, why, url, main) => {
    if (!main || code === -3) return
    win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent('<body style="font:16px system-ui;display:grid;place-content:center;height:90vh;text-align:center"><h2>Can’t reach Ridge Paper</h2><p>Check the internet connection.</p><p><a href="' + HOME + '">Try again</a></p>'))
  })
  win.loadURL(HOME)
}

/* Updates to the app itself. The notebook inside it is the website, which updates on its own.
   Windows downloads and installs the new version. An unsigned Mac app cannot replace itself, so Mac opens the download. */
const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false }
const updater = () => require('electron-updater').autoUpdater
let downloaded = null
async function check() {
  const current = app.getVersion()
  const res = await net.fetch(RELEASE + 'version.txt', { cache: 'no-store' })
  if (!res.ok) return { state: 'none', current }
  const version = (await res.text()).trim()
  if (!/^\d+\.\d+\.\d+$/.test(version) || !newer(version, current)) return { state: 'none', current }
  if (process.platform !== 'win32') return { state: 'download', version, current }
  if (downloaded !== version) { await updater().checkForUpdates().then(r => r && r.downloadPromise); downloaded = version }
  return { state: 'ready', version, current }
}
function install() {
  if (downloaded) { setImmediate(() => updater().quitAndInstall()); return true }
  if (process.platform === 'darwin') { shell.openExternal(RELEASE + 'Ridge-Paper-Mac.dmg'); return true }
  return false
}
// only the notebook's own page may ask
const fromUs = e => ours(e.senderFrame.url)
ipcMain.handle('ridge:check', e => fromUs(e) && app.isPackaged ? check() : { state: 'none', current: app.getVersion() })
ipcMain.handle('ridge:install', e => fromUs(e) ? install() : false)

if (!app.requestSingleInstanceLock()) app.quit()
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus() } })
  app.whenReady().then(() => {
    // the notebook needs the clipboard, and nothing else
    session.defaultSession.setPermissionRequestHandler((wc, permission, done) => done(ours(wc.getURL()) && /^clipboard/.test(permission)))
    open()
    app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) open() })
  })
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
}
