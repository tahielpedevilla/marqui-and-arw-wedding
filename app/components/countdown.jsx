"use client"

import { useState, useEffect, useCallback } from "react"

const calculateTimeLeft = (targetDate) => {
	const difference = new Date(targetDate) - new Date()

	if (difference > 0) {
		return {
			days: Math.floor(difference / (1000 * 60 * 60 * 24)),
			hours: Math.floor(
				(difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
			),
			minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
			seconds: Math.floor((difference % (1000 * 60)) / 1000),
			isFinished: false,
		}
	} else {
		return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true }
	}
}

export default function CountdownTimer({ targetDate }) {
	const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate))

	const updateTimeLeft = useCallback(() => {
		setTimeLeft(calculateTimeLeft(targetDate))
	}, [targetDate])

	useEffect(() => {
		const interval = setInterval(updateTimeLeft, 1000)
		return () => clearInterval(interval)
	}, [updateTimeLeft])

	const formatTime = (value) => value.toString().padStart(2, "0")

	return (
		<section className="bg-[#262d1f] h-full justify-center items-center flex relative flex-col py-56 z-0">
			<h2 className="text-lg lg:text-2xl tracking-widest lg:tracking-wide">
				{timeLeft.isFinished
					? "¡LA BODA HA COMENZADO!"
					: "CUENTA REGRESIVA PARA LA BODA"}
			</h2>
			<ul className="flex justify-center items-center mt-8 space-x-4 lg:space-x-8">
				{[
					{ value: timeLeft.days, label: "días" },
					{ value: timeLeft.hours, label: "horas" },
					{ value: timeLeft.minutes, label: "minutos" },
					{ value: timeLeft.seconds, label: "segundos" },
				].map((item, index) => (
					<li key={item.label} className="flex items-center">
							{index > 0 && index < 3 && (
								<span className="text-[9vw] leading-none block lg:text-9xl proportional-nums -mt-4 lg:-mt-8 mr-4">
									:
								</span>
							)}
						<div className="flex flex-col items-center">
							<span
								suppressHydrationWarning
								className="text-[9vw] leading-none block lg:text-9xl proportional-nums"
							>
								{formatTime(item.value)}
							</span>
							<span className={`text-lg text-center mx-auto`}>
								{item.label}
							</span>
						</div>
					</li>
				))}
			</ul>
		</section>
	)
}
