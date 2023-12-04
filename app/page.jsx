"use client"

import localFont from "next/font/local"
import Image from "next/image"
import { useEffect } from "react"
import Lenis from "@studio-freight/lenis"

const din = localFont({ src: "./../public/din-alternate-bold.woff2" })
const circular = localFont({ src: "./../public/circular.woff2" })

export default function Home() {
	useEffect(() => {
		const lenis = new Lenis()

		function raf(time) {
			lenis.raf(time)
			requestAnimationFrame(raf)
		}

		requestAnimationFrame(raf)
	}, [])

	return (
		<main>
			<section className="h-screen justify-center flex-col items-center flex relative">
				<h1 className="relative z-30 text-[14.0972222222vw]">Marqui & Arw</h1>
				<svg
					viewBox="0 0 515 515"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="w-[38.0152777778vw] block left-1/2 pointer-events-none overflow-visible absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
				>
					<path
						className="fill-transparent"
						id="curve"
						transform="rotate(-180, 257.5, 257.5)"
						d="M 515,257.5
       A 257.5,257.5 0 1 1 0,257.5
       A 257.5,257.5 0 1 1 515,257.5"
					/>
					<text width="400" fill="#F2F2EF" stroke="none" className="tracking-[0.5px] uppercase">
						<textPath href="#curve" startOffset="340.937244" style={{ fillOpacity: 1 }}>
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
					className="block pointer-events-none w-[37.6388888889vw] absolute z-10"
				>
					<path
						d="M1 31.531C9.10811 11.6111 27.3263 2.6021 35.8348 0.5"
						pathLength="1"
						className=" stroke-[#F2F2EF] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
					<path
						d="M65.9648 0.600586C87.4864 6.70669 97.2962 23.4234 100.8 31.5315"
						pathLength="1"
						className=" stroke-[#F2F2EF] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
					<path
						d="M101 72.9727C94.4936 88.7885 83.1822 96.4962 78.2773 99.299"
						pathLength="1"
						className=" stroke-[#F2F2EF] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
					<path
						d="M24.5235 99.9992C9.7087 91.2904 3.30229 79.3785 1.40039 74.6738"
						pathLength="1"
						className=" stroke-[#F2F2EF] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
				</svg>
				<div className="aspect-[3/4] absolute w-80 left-1/2 pointer-events-none border-8 overflow-visible -mt-80 -ml-80 -rotate-12 top-1/2 -translate-x-1/2 -translate-y-1/2">
					<Image src="/ma-1.jpg" alt="marcos & arw" width="3456" height="5184" />
				</div>
				<div className="aspect-[3/4] absolute w-80 left-1/2 pointer-events-none border-8 overflow-visible top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
					<Image src="/ma-2.jpg" alt="marcos & arw" width="3456" height="5184" />
				</div>
				<div className="aspect-[3/4] absolute w-80 left-1/2 pointer-events-none border-8 overflow-visible mt-80 ml-72 rotate-12 top-1/2 -translate-x-1/2 -translate-y-1/2">
					<Image src="/ma-3.jpg" alt="marcos & arw" width="3456" height="5184" />
				</div>
			</section>
			<section className="h-full justify-center items-center flex relative flex-col pt-56 pb-40">
				<h2 className="text-xl tracking-wide">CUENTA REGRESIVA PARA LA BODA</h2>
				<ul className="flex justify-center items-center gap-12 mt-8">
					<li className="flex flex-col items-center">
						<span className="text-9xl">3</span>
						<span className={`text-lg text-center mx-auto`}>meses</span>
					</li>
					<span className="text-9xl -mt-8">:</span>
					<li className="flex flex-col items-center">
						<span className="text-9xl">12</span>
						<span className={`text-lg text-center mx-auto`}>días</span>
					</li>
					<span className="text-9xl -mt-8">:</span>
					<li className="flex flex-col items-center">
						<span className="text-9xl">6</span>
						<span className={`text-lg text-center mx-auto`}>horas</span>
					</li>
				</ul>
			</section>
			<section className="h-full justify-center items-center flex relative flex-col py-40">
				<h2 className="text-4xl">Nosotros</h2>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2 mt-8`}>
					Marqui, apasionado del fútbol, el café y las charlas largas. Fan de Arw y extremadamente
					pensador. Arw, obsesiva de planear proyectos y fan de la creación de contenido. Enamorada
					de Marqui y extremadamente influyente.
				</p>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					Somos dos pibes que, después de trabajar muchos años juntos en la iglesia y servir en las
					mismas áreas, nos enamoramos (a decir verdad, él se enamoró primero).
				</p>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					El 2 de marzo de 2020, Marqui me regaló una carta donde expresaba todo lo que sentía por
					mí, y aunque no quería saber nada con él, casi 4 años después estamos aquí por vivir el
					día más importante de nuestras vidas.
				</p>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					Ambos somos visionarios, nos gusta vivir desafíos y, sobre todo, cumplir lo que Dios nos
					pide.
				</p>
				<h2 className="text-4xl mt-8">Próximos pasos</h2>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					Como saben, Arw está viviendo en España ya hace 1 año y ambos entendemos que Dios no llama
					a echar raíces en esa tierra.
				</p>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					Es por eso que el 4 de marzo nos vamos a nuestra luna de miel y de ahí volamos directo a
					España donde comenzaríamos nuestra vida de casados.
				</p>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					Para los que no sepan, estaremos enviando noticas y reportes de manera mensual de todo de
					haremos en españa como misioneros, si te gustaría recibir nuestros reportes post boda.
				</p>
				<h3 className="text-4xl mt-8">Enterate de todas nuestros reportes</h3>
				<form
					className={`flex mt-8 place-items-center border-[#F2F2EF] border p-1 rounded-full relative w-full lg:max-w-sm ${circular.className}`}
				>
					<input
						className="bg-transparent w-full border-none placeholder:text-[#F2F2EF] text-[#F2F2EF] relative z-10 focus:border-none focus:outline-none px-2"
						type="text"
						name="email"
						placeholder="Escribí tu e-mail"
					/>
					<button
						type="submit"
						className=" rounded-full border py-2 px-6 text-center text-[#374709] hover:bg-[#dcdcd7] border-[#F2F2EF] flex items-center justify-center leading-snug bg-[#F2F2EF] hover:border-[#dcdcd7]"
					>
						<span>Enviar</span>
					</button>
				</form>
			</section>
			<section className="h-full justify-center items-center flex relative flex-col pb-40">
				<Image src="/gifts.svg" width="115" height="68" alt="gifts" />
				<h2 className="text-4xl mt-20">Regalos</h2>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2 mt-8`}>
					¡Amigos!
					<br />
					Como ya han leído, no podemos recibir regalos físicos porque nos mudamos de país pero si
					podemos recibir regalo financiero.
          <br />
          Te dejamos las opciones:
				</p>
				<ul className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					<li>
						<b>Dolares o euros en efectivo:</b> el día de la boda habrá una urna
					</li>
					<li>
						<b>Transferencia bancaria:</b> marcos.d.benitez (Mercado Pago)
					</li>
					<li>
						<b>PayPal:</b> @apentimalle
					</li>
				</ul>
			</section>
		</main>
	)
}
