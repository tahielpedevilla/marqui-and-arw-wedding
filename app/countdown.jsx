"use client"
import { useState, useEffect, useCallback } from "react"

export default function CountdownTimer({ targetDate }) {
	const calculateTimeLeft = useCallback(() => {
		const difference = new Date(targetDate) - new Date()

		if (difference > 0) {
			const months = Math.floor(difference / (1000 * 60 * 60 * 24 * 30))
			const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24))
			const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

			return { months, days, hours }
		} else {
			// If the target date has passed, return everything as zero
			return { months: 0, days: 0, hours: 0 }
		}
	}, [targetDate])

	const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

	useEffect(() => {
		const timer = setInterval(() => {
			setTimeLeft(calculateTimeLeft())
		}, 1000)

		return () => clearInterval(timer)
	}, [calculateTimeLeft])

	return (
		<section className="h-full justify-center items-center flex relative flex-col pt-56 pb-40">
			<h2 className="text-xl tracking-wide">CUENTA REGRESIVA PARA LA BODA</h2>
			<ul className="flex justify-center items-center gap-12 mt-8">
				<li className="flex flex-col items-center">
					<span className="text-9xl">{timeLeft.months}</span>
					<span className={`text-lg text-center mx-auto`}>meses</span>
				</li>
				<span className="text-9xl -mt-8">:</span>
				<li className="flex flex-col items-center">
					<span className="text-9xl">{timeLeft.days}</span>
					<span className={`text-lg text-center mx-auto`}>días</span>
				</li>
				<span className="text-9xl -mt-8">:</span>
				<li className="flex flex-col items-center">
					<span className="text-9xl">{timeLeft.hours}</span>
					<span className={`text-lg text-center mx-auto`}>horas</span>
				</li>
			</ul>
		</section>
	)
}
