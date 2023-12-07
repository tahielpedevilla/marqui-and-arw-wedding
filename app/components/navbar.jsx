"use client"

import { useState } from "react"
import { circular } from "../page"
import { useLenis } from "@studio-freight/react-lenis"
import AudioPlayer from "./audioPlayer"

export default function Navbar() {
	const lenis = useLenis()

	return (
		<>
			<header
				className={`${circular.className} bg-[#38343a] duration-300 p-2 fixed z-50 bottom-6 rounded-xl -translate-x-1/2 left-1/2 border border-[#49454c] w-full max-w-max`}
			>
				<nav className="hidden lg:flex items-center justify-between">
					<ul className="flex space-x-2">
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
				<MenuMobile />
			</header>
			<AudioPlayer />
		</>
	)
}

function MenuMobile() {
	const [isOpen, setIsOpen] = useState(false)

	const toggleMenu = () => setIsOpen(!isOpen)

	return (
		<div className="lg:hidden">
			{isOpen && (
				<ul className="flex flex-col space-y-2 text-[#f3e7c3] mb-2">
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
			)}
			<button onClick={toggleMenu} className="text-[#f3e7c3] px-4 py-2 focus:outline-none w-full gap-4 flex items-center justify-between">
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
	)
}
