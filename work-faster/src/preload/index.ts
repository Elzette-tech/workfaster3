console.log("✅ Preload script loaded");
import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  closeApp: () => {
    console.log("✅ Preload closeApp called"); // debug
    ipcRenderer.send("close-app");
  },
});