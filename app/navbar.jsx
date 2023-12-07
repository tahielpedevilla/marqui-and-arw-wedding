"use client"

import { useState } from "react"
import { circular } from "./page"
import { useLenis } from "@studio-freight/react-lenis"

export default function Navbar() {
	const lenis = useLenis()

	return (
		<header
			className={`${circular.className} bg-[#38343a] p-2 fixed z-50 bottom-4 rounded-xl -translate-x-1/2 left-1/2 border border-[#49454c]`}
		>
			<nav className="hidden lg:flex items-center justify-between">
				<ul className="flex space-x-2">
					<li>
						<a
							onClick={() => lenis.scrollTo("#inicio")}
							className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
						>
							Inicio
						</a>
					</li>
					<li>
						<a
							onClick={() => lenis.scrollTo("#nosotros")}
							className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
						>
							Nosotros
						</a>
					</li>
					<li>
						<a
							onClick={() => lenis.scrollTo("#regalos")}
							className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
						>
							Regalos
						</a>
					</li>
					<li>
						<a
							onClick={() => lenis.scrollTo("#confirmar")}
							className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
						>
							Confirmar
						</a>
					</li>
					<li>
						<a
							onClick={() => lenis.scrollTo("#proximos-pasos")}
							className="w-full px-4 py-2 text-[#f3e7c3] select-none hover:bg-[#f3e7c3] hover:text-[#38343a] block rounded-lg transition-colors duration-150 ease-out"
						>
							Próximos Pasos
						</a>
					</li>
				</ul>
			</nav>
			<MenuMobile />
		</header>
	)
}

function MenuMobile() {
	const [isOpen, setIsOpen] = useState(false)

	const toggleMenu = () => setIsOpen(!isOpen)

	return (
		<div className="lg:hidden">
			<button onClick={toggleMenu} className="text-[#f3e7c3] focus:outline-none">
				Toggle Menu
			</button>
			{isOpen && (
				<ul className="flex flex-col space-y-2 text-[#f3e7c3] mt-2">
					<li>
						<a href="#inicio">Inicio</a>
					</li>
					<li>
						<a href="#nosotros">Nosotros</a>
					</li>
					<li>
						<a href="#regalos">Regalos</a>
					</li>
					<li>
						<a href="#confirmar">Confirmar</a>
					</li>
					<li>
						<a href="#proximos-pasos">Próximos Pasos</a>
					</li>
				</ul>
			)}
		</div>
	)
}
