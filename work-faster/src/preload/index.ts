import { contextBridge, ipcRenderer } from "electron";

console.log("✅ Preload script loaded");


contextBridge.exposeInMainWorld("electronAPI", {
  closeApp: () => {
    console.log("renderer -> preload closeApp called"); // debug
    ipcRenderer.send("close-app");
  },
});