"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { useLenis } from "@studio-freight/react-lenis"
import { circular } from "../page"
import AudioPlayer from "./audioPlayer"

export default function Navbar() {
	const lenis = useLenis()
	const [isOpen, setIsOpen] = useState(false)
	const toggleMenu = () => setIsOpen(!isOpen)
	const menuButton = useRef(null)

	useEffect(() => {
		const tl = gsap.timeline()

		gsap.fromTo(
			".menu-mobile-li",
			{ opacity: 0, y: "100%" }, // Added y-axis translation for vertical movement
			{
				opacity: isOpen ? 1 : 0,
				y: "0", // Animates from 100% to 0, bringing the element up
				stagger: 0.1,
				duration: 0.8,
				ease: "power3.out",
			},
		)

		tl.to(".menu-mobile-wrapper", {
			height: isOpen ? "auto" : 0,
			pointerEvents: isOpen ? "auto" : "none",
			marginBottom: isOpen ? "8px" : 0,
			duration: 0.8,
			ease: "power3.inOut",
		})
	}, [isOpen])

	return (
		<>
			<header
				className={`${circular.className} bg-[#38343a] duration-300 p-1 fixed z-50 bottom-6 rounded-xl -translate-x-1/2 left-1/2 border border-[#49454c] w-full max-w-max`}
			>
				<nav className="hidden lg:flex items-center justify-between">
					<ul className="flex space-x-1">
						<li>
							<a
								onClick={() => lenis.scrollTo("#inicio")}
								href="#inicio"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
							>
								Inicio
							</a>
						</li>
						<li>
							<a
								onClick={() => lenis.scrollTo("#nosotros")}
								href="#nosotros"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
							>
								Nosotros
							</a>
						</li>
						<li>
							<a
								onClick={() => lenis.scrollTo("#regalos")}
								href="#regalos"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
							>
								Regalos
							</a>
						</li>
						<li>
							<a
								onClick={() => lenis.scrollTo("#confirmar")}
								href="#confirmar"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
							>
								Confirmar
							</a>
						</li>
						<li>
							<a
								onClick={() => lenis.scrollTo("#proximos-pasos")}
								href="#proximos-pasos"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
							>
								Próximos Pasos
							</a>
						</li>
					</ul>
				</nav>
				<div className="lg:hidden">
					<ul className="overflow-hidden h-0 menu-mobile-wrapper flex flex-col space-y-1 text-[#f3e7c3]">
						<li className="menu-mobile-li">
							<a
								onClick={() => lenis.scrollTo("#inicio")}
								href="#inicio"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block text-center rounded-lg text-sm transition-colors duration-150 ease-out"
							>
								Inicio
							</a>
						</li>
						<li className="menu-mobile-li">
							<a
								onClick={() => lenis.scrollTo("#nosotros")}
								href="#nosotros"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block text-center rounded-lg text-sm transition-colors duration-150 ease-out"
							>
								Nosotros
							</a>
						</li>
						<li className="menu-mobile-li">
							<a
								onClick={() => lenis.scrollTo("#regalos")}
								href="#regalos"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block text-center rounded-lg text-sm transition-colors duration-150 ease-out"
							>
								Regalos
							</a>
						</li>
						<li className="menu-mobile-li">
							<a
								onClick={() => lenis.scrollTo("#confirmar")}
								href="#confirmar"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block text-center rounded-lg text-sm transition-colors duration-150 ease-out"
							>
								Confirmar
							</a>
						</li>
						<li className="menu-mobile-li">
							<a
								onClick={() => lenis.scrollTo("#proximos-pasos")}
								href="#proximos-pasos"
								className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block text-center rounded-lg text-sm transition-colors duration-150 ease-out"
							>
								Próximos Pasos
							</a>
						</li>
					</ul>
					<button
						onClick={toggleMenu}
						ref={menuButton}
						className="text-[#f3e7c3] w-full px-4 py-2 focus:outline-none z-10 gap-4 flex items-center justify-between"
					>
						Menu
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							strokeWidth={1.5}
							stroke="currentColor"
							className="w-6 h-6"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
							/>
						</svg>
					</button>
				</div>
			</header>
			<AudioPlayer />
		</>
	)
}
