import Image from "next/image"
import { useEffect } from "react"
import { gsap } from "gsap"

export default function HeroOutline() {
	useEffect(() => {
		gsap.registerPlugin()

		const tl = gsap.timeline()

		gsap.config({ force3D: true })

		tl.to(".left-image", { duration: 0.8, ease: "power3.out", x: "-=70%", y: "-=70%" })
		tl.to(".right-image", { duration: 0.8, ease: "power3.out", x: "+=70%", y: "+=70%" }, "0.1")
	}, [])

	return (
		<>
			{/* <svg
				viewBox="0 0 515 515"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				className="w-[100.6173333333vw] lg:w-[38.0152777778vw] block left-1/2 pointer-events-none overflow-visible absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
			>
				<path
					className="fill-transparent"
					id="curve"
					transform="rotate(-180, 257.5, 257.5)"
					d="M 515,257.5
       A 257.5,257.5 0 1 1 0,257.5
       A 257.5,257.5 0 1 1 515,257.5"
				/>
				<text width="400" fill="#f6eed5" stroke="none" className="tracking-[0.5px] uppercase">
					<textPath href="#curve" startOffset="340.937244">
						<tspan>¡</tspan>
						<tspan>E</tspan>
						<tspan>l</tspan>
						<tspan>l</tspan>
						<tspan>a</tspan>
						<tspan> </tspan>
						<tspan>d</tspan>
						<tspan>i</tspan>
						<tspan>j</tspan>
						<tspan>o</tspan>
						<tspan> </tspan>
						<tspan>q</tspan>
						<tspan>u</tspan>
						<tspan>e</tspan>
						<tspan> </tspan>
						<tspan>s</tspan>
						<tspan>í</tspan>
						<tspan>!</tspan>
					</textPath>
				</text>
			</svg>
			<svg
				viewBox="0 0 102 101"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				className="block pointer-events-none w-[101.2666666667vw] lg:w-[37.6388888889vw] absolute z-10"
			>
				<path
					d="M1 31.531C9.10811 11.6111 27.3263 2.6021 35.8348 0.5"
					pathLength="1"
					className=" stroke-[#f6eed5] stroke-[0.25px] opacity-40"
					strokeDashoffset="2"
					strokeDasharray="1"
				/>
				<path
					d="M65.9648 0.600586C87.4864 6.70669 97.2962 23.4234 100.8 31.5315"
					pathLength="1"
					className=" stroke-[#f6eed5] stroke-[0.25px] opacity-40"
					strokeDashoffset="2"
					strokeDasharray="1"
				/>
				<path
					d="M101 72.9727C94.4936 88.7885 83.1822 96.4962 78.2773 99.299"
					pathLength="1"
					className=" stroke-[#f6eed5] stroke-[0.25px] opacity-40"
					strokeDashoffset="2"
					strokeDasharray="1"
				/>
				<path
					d="M24.5235 99.9992C9.7087 91.2904 3.30229 79.3785 1.40039 74.6738"
					pathLength="1"
					className=" stroke-[#f6eed5] stroke-[0.25px] opacity-40"
					strokeDashoffset="2"
					strokeDasharray="1"
				/>
			</svg> */}
			<div className="left-image will-change-transform aspect-[3/4] absolute w-[43.2vw] lg:w-[17.3611111111vw] left-1/2 pointer-events-none p-[6px] bg-[#f6eed5] overflow-visible rotate-[-16deg] top-1/2 -translate-x-1/2 -translate-y-1/2">
				<Image loading="eager" src="/ma-1.jpg" alt="marcos & arw" width="3456" height="5184" />
			</div>
			<div className="center-image will-change-transform aspect-[3/4] absolute w-[43.2vw] lg:w-[17.3611111111vw] left-1/2 pointer-events-none p-[6px] bg-[#f6eed5] overflow-visible top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
				<Image loading="eager" src="/ma-2.jpg" alt="marcos & arw" width="3456" height="5184" />
			</div>
			<div className="right-image will-change-transform aspect-[3/4] absolute w-[43.2vw] lg:w-[17.3611111111vw] left-1/2 pointer-events-none p-[6px] bg-[#f6eed5] overflow-visible rotate-12 top-1/2 -translate-x-1/2 -translate-y-1/2">
				<Image
					loading="eager"
					src="/ma-3.jpg"
					priority
					alt="marcos & arw"
					width="3456"
					height="5184"
				/>
			</div>
		</>
	)
}
