// The only bridge between the page and the Mac app: the weekly feed, menu commands, and Overdrive's key, live runs and coach.
// The page can ask for key status and runs, but can never read the key back.
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("FOLD", {
  feed: ipcRenderer.sendSync("feed:get"),
  onFeed: cb => ipcRenderer.on("feed:new", (_e, feed) => cb(feed)),
  onCommand: cb => ipcRenderer.on("cmd", (_e, c) => cb(String(c))),
  open: url => ipcRenderer.send("open", String(url)),
  focus: () => ipcRenderer.send("focus"),
  key: {
    status: () => ipcRenderer.invoke("key:status"),
    save: k => ipcRenderer.invoke("key:save", String(k)),
    remove: () => ipcRenderer.invoke("key:remove"),
  },
  lab: {
    run: (id, opts) => ipcRenderer.send("lab:run", String(id), opts),
    onChunk: cb => ipcRenderer.on("lab:chunk", (_e, id, t) => cb(id, t)),
    onDone: cb => ipcRenderer.on("lab:done", (_e, id, r) => cb(id, r)),
  },
  coach: {
    show: step => ipcRenderer.send("coach:show", step),
    hide: () => ipcRenderer.send("coach:hide"),
    act: a => ipcRenderer.send("coach:act", String(a)),
    onStep: cb => ipcRenderer.on("coach:step", (_e, s) => cb(s)),
  },
});
