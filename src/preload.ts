import { contextBridge, ipcRenderer } from "electron"

contextBridge.exposeInMainWorld("timerAPI", {
	get: () => ipcRenderer.invoke("timer:get"),
	start: () => ipcRenderer.invoke("timer:start"),
	stop: () => ipcRenderer.invoke("timer:stop"),
	reset: () => ipcRenderer.invoke("timer:reset"),
	switchMode: (mode: TimerMode) => ipcRenderer.invoke("timer:switch-mode", mode),
	getCurrentDuration: () => ipcRenderer.invoke("timer:get-current-duration"),

	openSettings: () => ipcRenderer.invoke("settings:open"),
	closeSettings: () => ipcRenderer.invoke("settings:close"),
	getSettings: () => ipcRenderer.invoke("settings:get"),
	changeWorkTime: (time: number) => ipcRenderer.invoke("settings:changeWork", time),
	changeChillTime: (time: number) => ipcRenderer.invoke("settings:changeChill", time),

	isSoundsMuted: () => ipcRenderer.invoke("settings:get-sounds-muted"),
	toggleSounds: () => ipcRenderer.invoke("settings:toggle-sounds"),

	onUpdate: (callback: (state: TimerState) => void) => {
		const listener = (_event: Electron.IpcRendererEvent, state: TimerState) => {
			callback(state)
		}

		ipcRenderer.on("timer:update", listener)

		return () => {
			ipcRenderer.removeListener("timer:update", listener)
		}
	},
})
