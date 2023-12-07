"use client"

import { useState, useEffect } from "react"

const weddingDate = "2024-02-24T18:00:00"

const calculateTimeLeft = () => {
	const difference = new Date(weddingDate) - new Date()

	if (difference > 0) {
		const days = Math.floor(difference / (1000 * 60 * 60 * 24))
		const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
		const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
		const seconds = Math.floor((difference % (1000 * 60)) / 1000)

		return { days, hours, minutes, seconds }
	} else {
		return { days: 0, hours: 0, minutes: 0, seconds: 0 }
	}
}

export default function CountdownTimer({ targetDate }) {
	const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate))

	useEffect(() => {
		const interval = setInterval(() => {
			const updatedTimeLeft = calculateTimeLeft(targetDate)
			setTimeLeft(updatedTimeLeft)
		}, 1000)

		return () => clearInterval(interval)
	}, [targetDate])

	const formatTime = (value) => value.toString().padStart(2, "0")

	return (
		<section className="bg-[#262d1f] h-full justify-center items-center flex relative flex-col py-56 z-0">
			<h2 className="text-lg lg:text-2xl tracking-widest lg:tracking-wide">
				CUENTA REGRESIVA PARA LA BODA
			</h2>
			<ul className="flex justify-center items-center mt-8 space-x-4 lg:space-x-8">
				<li className="flex flex-col items-center">
					<span
						suppressHydrationWarning
						className="text-[9vw] leading-none block lg:text-9xl proportional-nums"
					>
						{formatTime(timeLeft.days)}
					</span>
					<span className={`text-lg text-center mx-auto`}>días</span>
				</li>
				<span className="text-[9vw] leading-none block lg:text-9xl proportional-nums -mt-4 lg:-mt-8">
					:
				</span>
				<li className="flex flex-col items-center">
					<span
						suppressHydrationWarning
						className="text-[9vw] leading-none block lg:text-9xl proportional-nums"
					>
						{formatTime(timeLeft.hours)}
					</span>
					<span className={`text-lg text-center mx-auto`}>horas</span>
				</li>
				<span className="text-[9vw] leading-none block lg:text-9xl proportional-nums -mt-4 lg:-mt-8">
					:
				</span>
				<li className="flex flex-col items-center">
					<span
						suppressHydrationWarning
						className="text-[9vw] leading-none block lg:text-9xl proportional-nums"
					>
						{formatTime(timeLeft.minutes)}
					</span>
					<span className={`text-lg text-center mx-auto`}>minutos</span>
				</li>
				<span className="text-[9vw] leading-none block lg:text-9xl proportional-nums -mt-4 lg:-mt-8">
					:
				</span>
				<li className="flex flex-col items-center">
					<span
						suppressHydrationWarning
						className="text-[9vw] leading-none block lg:text-9xl proportional-nums"
					>
						{formatTime(timeLeft.seconds)}
					</span>
					<span className={`text-lg text-center mx-auto`}>segundos</span>
				</li>
			</ul>
		</section>
	)
}
