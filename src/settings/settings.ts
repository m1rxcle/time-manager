export class Settings {
	public isSoundsEnabled: boolean = true

	public workTime: number = 60 * 60 * 2
	public chillTime: number = 60 * 0.5 * 60

	public changeWorkTime(time: number) {
		if (time < 0) return
		this.workTime = time
	}

	public changeChillTime(time: number) {
		if (time < 0) return
		this.chillTime = time
	}

	public toggleSounds() {
		this.isSoundsEnabled = !this.isSoundsEnabled
	}
}
