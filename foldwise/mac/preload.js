// The only bridge between the page and the Mac app: the saved weekly feed, two events and three actions.
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("FOLD", {
  feed: ipcRenderer.sendSync("feed:get"),
  onFeed: cb => ipcRenderer.on("feed:new", (_e, feed) => cb(feed)),
  onCommand: cb => ipcRenderer.on("cmd", (_e, c) => cb(String(c))),
  open: url => ipcRenderer.send("open", String(url)),
  focus: () => ipcRenderer.send("focus"),
});
