// Desktop shell for Ridge Paper: the live site in its own window, so the app and the website are always the same.
const { app, BrowserWindow, shell, session } = require('electron')
const HOME = process.env.RIDGE_URL || 'https://blackhawk12222.github.io/ridge-paper/'
const ours = url => url.startsWith(HOME) || url.startsWith('blob:') || url === 'about:blank'
const web = url => { if (/^(https?|mailto):/.test(url)) shell.openExternal(url) }
let win

function open() {
  win = new BrowserWindow({ width: 1280, height: 840, minWidth: 380, minHeight: 500, title: 'Ridge Paper', autoHideMenuBar: true, backgroundColor: '#ffffff' })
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
