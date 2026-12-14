// Foldwise for Mac: one window with the learning app, a Go menu for moving around,
// and a weekly feed of new ideas downloaded from GitHub (written there every Monday).
const { app, BrowserWindow, Menu, ipcMain, shell, net } = require("electron");
const fs = require("fs");
const path = require("path");

const FEED_URL = "https://raw.githubusercontent.com/aditya02165711-max/app-dev/main/foldwise/feed/concepts.json";
const CHECK_EVERY = 6 * 60 * 60 * 1000; // new ideas land on Monday; checking a few times a day catches them the same day
const MAX_FEED = 2 * 1024 * 1024;
const feedFile = () => path.join(app.getPath("userData"), "concepts.json");
const bundledFeed = path.join(__dirname, "app", "feed.json");
let win = null, quitting = false;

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
    title: "Foldwise", backgroundColor: "#f5f1ea", titleBarStyle: "default", show: false,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: true },
  });
  win.loadFile(path.join(__dirname, "app", "index.html"), { hash: "start" });
  win.once("ready-to-show", () => win.show());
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
  app.setAboutPanelOptions({ applicationName: "Foldwise", applicationVersion: app.getVersion(), copyright: "Tech and AI, unfolded." });
  ipcMain.on("feed:get", e => { e.returnValue = savedFeed(); });
  ipcMain.on("open", (_e, url) => { if (/^https:\/\/[^\s]+$/.test(url)) shell.openExternal(url); });
  ipcMain.on("focus", () => { if (win) { win.show(); win.focus(); } });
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
