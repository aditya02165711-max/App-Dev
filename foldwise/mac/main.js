// Engineerish for Mac: one window with the learning app, a Go menu for moving around,
// and a weekly feed of new ideas downloaded from GitHub (written there every Monday).
const { app, BrowserWindow, Menu, ipcMain, shell, net, safeStorage, screen } = require("electron");
const od = require("./anthropic");
const fs = require("fs");
const path = require("path");

// keep reading progress, the feed and the saved key from the folder the app used when it was called Foldwise
app.setPath("userData", path.join(app.getPath("appData"), "Foldwise"));

const FEED_URL = "https://raw.githubusercontent.com/aditya02165711-max/app-dev/main/foldwise/feed/concepts.json";
const CHECK_EVERY = 6 * 60 * 60 * 1000; // new ideas land on Monday; checking a few times a day catches them the same day
const MAX_FEED = 2 * 1024 * 1024;
const feedFile = () => path.join(app.getPath("userData"), "concepts.json");
const bundledFeed = path.join(__dirname, "app", "feed.json");
let win = null, quitting = false, coachWin = null;
const keyFile = () => path.join(app.getPath("userData"), "od-key.bin");

// the API key: encrypted with the Keychain-backed safeStorage, read only here, never sent to the page
function readKey() { try { return safeStorage.decryptString(fs.readFileSync(keyFile())); } catch { return null; } }
function keyStatus() { const k = readKey(); return k ? { hasKey: true, last4: k.slice(-4) } : { hasKey: false }; }
async function saveKey(raw) {
  const key = typeof raw === "string" ? raw.trim() : "";
  if (!od.keyOk(key)) return { ok: false, error: "That doesn't look like an API key. It should start with sk-ant-." };
  if (!safeStorage.isEncryptionAvailable()) return { ok: false, error: "Your Mac's Keychain isn't available, so the key can't be saved safely." };
  const v = await od.verify(key);
  if (!v.ok) return v;
  fs.mkdirSync(path.dirname(keyFile()), { recursive: true });
  fs.writeFileSync(keyFile(), safeStorage.encryptString(key), { mode: 0o600 });
  return { ok: true, last4: key.slice(-4) };
}

// the coach: a small card that floats above the browser while a mission sends the person there
function coach() {
  if (coachWin && !coachWin.isDestroyed()) return coachWin;
  const wa = screen.getPrimaryDisplay().workArea;
  coachWin = new BrowserWindow({
    width: 360, height: 220, x: wa.x + wa.width - 380, y: wa.y + wa.height - 240, frame: false, resizable: false, alwaysOnTop: true,
    skipTaskbar: true, show: false, backgroundColor: "#12151b", title: "Engineerish coach",
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  coachWin.setAlwaysOnTop(true, "floating");
  coachWin.loadFile(path.join(__dirname, "coach.html"));
  coachWin.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  coachWin.webContents.on("will-navigate", e => e.preventDefault());
  return coachWin;
}
const hideCoach = () => { if (coachWin && !coachWin.isDestroyed()) coachWin.hide(); };

function readJSON(f) { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return null; } }
function savedFeed() {
  const a = readJSON(feedFile()), b = readJSON(bundledFeed);
  if (!a) return b;
  if (!b) return a;
  return String(a.generated || "") >= String(b.generated || "") ? a : b;
}

async function checkFeed(manual) {
  try {
    const r = await net.fetch(FEED_URL, { cache: "no-cache" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const text = await r.text();
    if (text.length > MAX_FEED) throw new Error("feed too large");
    const feed = JSON.parse(text); // the page checks every field again before using it
    if (!feed || !Array.isArray(feed.items)) throw new Error("not a feed");
    const old = savedFeed();
    if (old && String(feed.generated || "") <= String(old.generated || "")) { if (manual) send("cmd", "feed:none"); return; }
    fs.mkdirSync(path.dirname(feedFile()), { recursive: true });
    fs.writeFileSync(feedFile(), text);
    send("feed:new", feed);
  } catch (e) {
    console.warn("weekly feed check failed:", e.message); // offline is fine: the saved ideas still work
    if (manual) send("cmd", "feed:offline");
  }
}
function send(ch, v) { if (win && !win.isDestroyed()) win.webContents.send(ch, v); }
const go = cmd => () => { if (!win) return; win.show(); send("cmd", cmd); };

function createWindow() {
  win = new BrowserWindow({
    width: 1320, height: 880, minWidth: 900, minHeight: 640,
    title: "Engineerish", backgroundColor: "#f5f1ea", titleBarStyle: "default", show: false,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: true },
  });
  win.loadFile(path.join(__dirname, "app", "index.html"), { hash: "start" });
  win.once("ready-to-show", () => win.show());
  win.on("focus", hideCoach); // back in Engineerish: the coach steps aside
  // keep the page alive when the window closes, so streak reminders and Monday checks still run
  win.on("close", e => { if (process.platform === "darwin" && !quitting) { e.preventDefault(); win.hide(); } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file://")) { e.preventDefault(); if (/^https:\/\//.test(url)) shell.openExternal(url); } });
}

function buildMenu() {
  const login = app.getLoginItemSettings().openAtLogin;
  const T = [
    { role: "appMenu", submenu: [
      { role: "about" }, { type: "separator" },
      { label: "Check for New Ideas", click: () => checkFeed(true) },
      { label: "Open at Login", type: "checkbox", checked: login, click: m => app.setLoginItemSettings({ openAtLogin: m.checked }) },
      { type: "separator" }, { role: "hide" }, { role: "hideOthers" }, { role: "unhide" }, { type: "separator" }, { role: "quit" },
    ] },
    { role: "editMenu" },
    { label: "Go", submenu: [
      { label: "Jump to…", accelerator: "CmdOrCtrl+K", click: go("palette") },
      { type: "separator" },
      { label: "Home", accelerator: "CmdOrCtrl+1", click: go("go:start") },
      { label: "Learn", accelerator: "CmdOrCtrl+2", click: go("go:learn") },
      { label: "Ask", accelerator: "CmdOrCtrl+3", click: go("go:ask") },
      { label: "Play", accelerator: "CmdOrCtrl+4", click: go("go:play") },
      { label: "Fit Check", accelerator: "CmdOrCtrl+5", click: go("go:fit") },
      { label: "Insights", accelerator: "CmdOrCtrl+6", click: go("go:insights") },
      { type: "separator" },
      { label: "Overdrive On or Off", accelerator: "CmdOrCtrl+O", click: go("od:toggle") },
      { type: "separator" },
      { label: "Continue Where I Left Off", accelerator: "CmdOrCtrl+Return", click: go("continue") },
      { label: "This Week's New Ideas", accelerator: "CmdOrCtrl+N", click: go("new") },
      { label: "Next Idea", accelerator: "CmdOrCtrl+]", click: go("next") },
      { label: "Previous Idea", accelerator: "CmdOrCtrl+[", click: go("prev") },
      { label: "Mark as Understood", accelerator: "CmdOrCtrl+D", click: go("done") },
      { type: "separator" },
      { label: "Back", click: () => win && win.webContents.navigationHistory.goBack() },
      { label: "Forward", click: () => win && win.webContents.navigationHistory.goForward() },
    ] },
    { role: "viewMenu", submenu: [{ role: "resetZoom" }, { role: "zoomIn" }, { role: "zoomOut" }, { type: "separator" }, { role: "togglefullscreen" }] },
    { role: "windowMenu" },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(T));
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.setAboutPanelOptions({ applicationName: "Engineerish", applicationVersion: app.getVersion(), copyright: "Learn to speak Engineerish." });
  ipcMain.on("feed:get", e => { e.returnValue = savedFeed(); });
  ipcMain.on("open", (_e, url) => { if (/^https:\/\/[^\s]+$/.test(url)) shell.openExternal(url); });
  ipcMain.on("focus", () => { if (win) { win.show(); win.focus(); } });
  ipcMain.handle("key:status", () => keyStatus());
  ipcMain.handle("key:save", (_e, k) => saveKey(k));
  ipcMain.handle("key:remove", () => { try { fs.rmSync(keyFile(), { force: true }); } catch {} return { hasKey: false }; });
  ipcMain.on("lab:run", async (e, id, opts) => {
    if (typeof id !== "string" || id.length > 40) return;
    const res = await od.run(readKey(), opts, t => { if (!e.sender.isDestroyed()) e.sender.send("lab:chunk", id, t); });
    if (!e.sender.isDestroyed()) e.sender.send("lab:done", id, res);
  });
  ipcMain.on("coach:show", (_e, step) => {
    const c = coach(), s = { title: String(step?.title || "").slice(0, 120), text: String(step?.text || "").slice(0, 400), i: +step?.i || 0, n: +step?.n || 1 };
    const send = () => { c.webContents.send("coach:step", s); c.showInactive(); };
    if (c.webContents.isLoading()) c.webContents.once("did-finish-load", send); else send();
  });
  ipcMain.on("coach:hide", hideCoach);
  ipcMain.on("coach:act", (_e, a) => { if (["next", "back", "done", "close"].includes(a)) { if (a === "done" || a === "close") hideCoach(); send("cmd", "coach:" + a); } });
  app.on("second-instance", () => { if (win) { win.show(); win.focus(); } });
  app.on("before-quit", () => { quitting = true; });
  app.on("activate", () => { if (win) win.show(); else createWindow(); });
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
  app.whenReady().then(() => {
    buildMenu();
    createWindow();
    win.webContents.once("did-finish-load", () => checkFeed(false));
    setInterval(() => checkFeed(false), CHECK_EVERY);
  });
}
