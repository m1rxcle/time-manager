const closeSettingsButton = document.querySelector("#button-back")

const workHourInput = document.querySelector("#work-hours") as HTMLInputElement
const workMinuteInput = document.querySelector("#work-minutes") as HTMLInputElement
const workSecondInput = document.querySelector("#work-seconds") as HTMLInputElement

const chillHourInput = document.querySelector("#chill-hours") as HTMLInputElement
const chillMinuteInput = document.querySelector("#chill-minutes") as HTMLInputElement
const chillSecondInput = document.querySelector("#chill-seconds") as HTMLInputElement

const saveSettingsButton = document.querySelector(".save-settings-button") as HTMLButtonElement

closeSettingsButton?.addEventListener("click", () => {
	window.timerAPI.closeSettings()
})

const getCurrentTime = async () => {
	const { workTime, chillTime } = await window.timerAPI.getSettings()

	const work = {
		hours: Math.floor(workTime / 3600),
		minutes: Math.floor((workTime % 3600) / 60),
		seconds: workTime % 60,
	}

	const chill = {
		hours: Math.floor(chillTime / 3600),
		minutes: Math.floor((chillTime % 3600) / 60),
		seconds: chillTime % 60,
	}

	if (workHourInput) workHourInput.value = String(work.hours)
	if (workMinuteInput) workMinuteInput.value = String(work.minutes)
	if (workSecondInput) workSecondInput.value = String(work.seconds)

	if (chillHourInput) chillHourInput.value = String(chill.hours)
	if (chillMinuteInput) chillMinuteInput.value = String(chill.minutes)
	if (chillSecondInput) chillSecondInput.value = String(chill.seconds)
}

getCurrentTime()

const submitChangeTime = async () => {
	let workTime = 0
	let chillTime = 0

	if (workHourInput) {
		workTime += Number(workHourInput.value) * 3600
	}

	if (workMinuteInput) {
		workTime += Number(workMinuteInput.value) * 60
	}
	if (workSecondInput) {
		workTime += +workSecondInput.value
	}

	if (chillHourInput) chillTime += +chillHourInput.value * 3600
	if (chillMinuteInput) chillTime += +chillMinuteInput.value * 60
	if (chillSecondInput) chillTime += +chillSecondInput.value

	await Promise.all([await window.timerAPI.changeWorkTime(workTime), await window.timerAPI.changeChillTime(chillTime)])
}

saveSettingsButton.addEventListener("click", async () => {
	await submitChangeTime()
})
