"use client"

import { useEffect } from "react"
import Image from "next/image"
import gsap from "gsap"

export default function HeroOutline() {
	gsap.registerPlugin()
	useEffect(() => {
		const tl = gsap.timeline()

		gsap.config({ force3D: true })

		tl.to(".left-image", {
			duration: 0.8,
			ease: "power3.out",
			x: "-=70%",
			y: "-=70%",
		})
		tl.to(
			".right-image",
			{ duration: 0.8, ease: "power3.out", x: "+=70%", y: "+=70%" },
			"0.1",
		)
	}, [])

	return (
		<>
			<div className="left-image will-change-transform aspect-[3/4] absolute w-[43.2vw] lg:w-[17.3611111111vw] left-1/2 pointer-events-none p-[6px] bg-[#f6eed5] overflow-visible rotate-[-16deg] top-1/2 -translate-x-1/2 -translate-y-1/2">
				<Image
					loading="eager"
					src="/ma-1.jpg"
					alt="marcos & arw"
					width="1680"
					height="2524"
				/>
			</div>
			<div className="center-image will-change-transform aspect-[3/4] absolute w-[43.2vw] lg:w-[17.3611111111vw] left-1/2 pointer-events-none p-[6px] bg-[#f6eed5] overflow-visible top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
				<Image
					loading="eager"
					src="/ma-2.jpg"
					alt="marcos & arw"
					width="2290"
					height="3436"
				/>
			</div>
			<div className="right-image will-change-transform aspect-[3/4] absolute w-[43.2vw] lg:w-[17.3611111111vw] left-1/2 pointer-events-none p-[6px] bg-[#f6eed5] overflow-visible rotate-12 top-1/2 -translate-x-1/2 -translate-y-1/2">
				<Image
					loading="eager"
					src="/ma-3.jpg"
					priority
					alt="marcos & arw"
					width="2290"
					height="3436"
				/>
			</div>
		</>
	)
}
