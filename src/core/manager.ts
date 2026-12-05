import { Settings } from "../settings/settings"
import { Timer } from "./timer"

type TimerMode = "work" | "chill"

export class Manager {
	private timer = new Timer()

	private mode: TimerMode = "work"

	constructor(private settings: Settings) {
		this.timer.setDuration(this.settings.workTime)
	}

	start(onTick?: () => void) {
		this.timer.start(onTick)
	}

	stop() {
		this.timer.stop()
	}

	reset() {
		this.timer.reset(this.getCurrentDuration())
	}

	switchMode(mode: TimerMode) {
		this.mode = mode
		this.reset()
	}

	getCurrentMode() {
		return this.mode
	}

	getTimer() {
		return {
			...this.timer.getTime(),
			status: this.timer.timerStatus,
			mode: this.mode,
		}
	}

	getCurrentDuration() {
		return this.mode === "work" ? this.settings.workTime : this.settings.chillTime
	}

	getSettings() {
		return {
			workTime: this.settings.workTime,
			chillTime: this.settings.chillTime,
		}
	}

	changeWorkTime(time: number) {
		this.settings.changeWorkTime(time)

		if (this.mode === "work") {
			this.timer.reset(time)
		}
	}

	changeChillTime(time: number) {
		this.settings.changeChillTime(time)

		if (this.mode === "chill") {
			this.timer.reset(time)
		}
	}
}
