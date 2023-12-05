"use client"

import localFont from "next/font/local"
import Image from "next/image"
import { useEffect, useState } from "react"
import Lenis from "@studio-freight/lenis"
import CountdownTimer from "./countdown"
import Carousel from "./carousel"

const din = localFont({ src: "./../public/din-alternate-bold.woff2" })
export const circular = localFont({ src: "./../public/circular.woff2" })

export default function Home() {
	useEffect(() => {
		const lenis = new Lenis()

		function raf(time) {
			lenis.raf(time)
			requestAnimationFrame(raf)
		}

		requestAnimationFrame(raf)
	}, [])

	const [reservationStatus, setReservationStatus] = useState(null)

	const weddingDate = "2024-02-24T18:00:00"

	return (
		<main className="overflow-x-hidden">
			<section className="h-screen justify-center flex-col items-center flex relative z-10">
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
					<text width="400" fill="#f3e7c3" stroke="none" className="tracking-[0.5px] uppercase">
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
						className=" stroke-[#f3e7c3] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
					<path
						d="M65.9648 0.600586C87.4864 6.70669 97.2962 23.4234 100.8 31.5315"
						pathLength="1"
						className=" stroke-[#f3e7c3] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
					<path
						d="M101 72.9727C94.4936 88.7885 83.1822 96.4962 78.2773 99.299"
						pathLength="1"
						className=" stroke-[#f3e7c3] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
					<path
						d="M24.5235 99.9992C9.7087 91.2904 3.30229 79.3785 1.40039 74.6738"
						pathLength="1"
						className=" stroke-[#f3e7c3] stroke-[0.25px] opacity-40"
						strokeDashoffset="2"
						strokeDasharray="1"
					/>
				</svg>
				<div className="aspect-[3/4] absolute w-80 left-1/2 pointer-events-none p-[6px] bg-[#f3e7c3] overflow-visible -mt-80 -ml-80 -rotate-12 top-1/2 -translate-x-1/2 -translate-y-1/2">
					<Image loading="eager" src="/ma-1.jpg" alt="marcos & arw" width="3456" height="5184" />
				</div>
				<div className="aspect-[3/4] absolute w-80 left-1/2 pointer-events-none p-[6px] bg-[#f3e7c3] overflow-visible top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
					<Image loading="eager" src="/ma-2.jpg" alt="marcos & arw" width="3456" height="5184" />
				</div>
				<div className="aspect-[3/4] absolute w-80 left-1/2 pointer-events-none p-[6px] bg-[#f3e7c3] overflow-visible mt-80 ml-72 rotate-12 top-1/2 -translate-x-1/2 -translate-y-1/2">
					<Image loading="eager" src="/ma-3.jpg" priority alt="marcos & arw" width="3456" height="5184" />
				</div>
			</section>
			<CountdownTimer targetDate={weddingDate} />
			<section className="h-full justify-center items-center flex relative flex-col py-32">
				<h2 className="text-6xl">Nosotros</h2>
				<p className={`${circular.className} max-w-prose text-center text-lg mt-8`}>
					Marqui, apasionado del fútbol, el café y las charlas largas. Fan de Arw y extremadamente
					pensador.
				</p>
				<p className={`${circular.className} max-w-prose text-center text-lg`}>
					Arw, obsesiva de planear proyectos y fan de la creación de contenido. Enamorada de Marqui
					y extremadamente influyente.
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
				<Carousel />
			</section>
			<section className="bg-[#38343a] h-full justify-center items-center flex relative flex-col py-32">
				<h2 className="text-6xl mt-8">Próximos pasos</h2>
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
					className={`flex mt-8 place-items-center border-[#f3e7c3] border p-1 rounded-xl relative w-full lg:max-w-sm ${circular.className}`}
				>
					<input
						className="bg-transparent w-full border-none placeholder:text-[#f3e7c3] text-[#f3e7c3] relative z-10 focus:border-none focus:outline-none px-2"
						type="text"
						name="email"
						placeholder="Escribí tu e-mail"
					/>
					<button
						type="submit"
						className="rounded-lg border py-2 px-6 text-center text-[#38343a] hover:bg-[#d9d0b4] border-[#f3e7c3] flex items-center justify-center leading-snug bg-[#f3e7c3] hover:border-[#d9d0b4] transition-colors duration-300"
					>
						Enviar
					</button>
				</form>
			</section>
			<section className="h-full justify-center items-center flex relative flex-col py-32">
				<Image src="/gifts.svg" width="115" height="68" alt="gifts" />
				<h2 className="text-6xl mt-8">Regalos</h2>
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
			<section className="bg-[#38343a] h-full justify-center items-center flex relative flex-col py-32">
				<div className="flex items-center justify-between absolute z-10 w-full top-0 h-full">
					<div className="aspect-[3/4] w-[22.7083333333vw] left-40 pointer-events-none p-[6px] bg-[#f3e7c3] rotate-[14deg] translate-x-[-5.5555555556vw] translate-y-[2.5vw]">
						<Image src="/ma-2.jpg" alt="marcos & arw" width="3456" height="5184" />
					</div>
					<div className="aspect-[3/4] w-[22.7083333333vw] left-40 pointer-events-none p-[6px] bg-[#f3e7c3] rotate-[-7deg] translate-x-[4.8611111111vw] translate-y-[-4.9166666667vw]">
						<Image src="/ma-3.jpg" alt="marcos & arw" width="3456" height="5184" />
					</div>
				</div>
				<h2 className="text-6xl">Reserva la fecha</h2>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					Queremos invitarte a compartir con nosotros el día más importante de nuestras vidas.
				</p>
				<p className={`${circular.className} max-w-prose text-center text-lg py-2`}>
					<strong>Fecha:</strong> 24/02/2024
					<br />
					<strong>Hora:</strong> 18:00hrs (Llegar 20 minutos antes)
					<br />
					<strong>Lugar de la ceremonia:</strong> A confirmar
					<br />
					<strong>Ubicación de la fiesta:</strong> Complejo El Puma
				</p>
				{reservationStatus && <p style={{ color: "green" }}>{reservationStatus}</p>}
				<form className={`${circular.className} max-w-md mt-8 flex flex-col w-full relative z-20`}>
					<label className="text-sm pb-1" htmlFor="nombre">
						Nombre
					</label>
					<input
						placeholder="Escribí acá tu nombre"
						required
						type="text"
						className="bg-transparent w-full border rounded-xl placeholder:text-[#f3e7c3] border-[#f3e7c3] hover:border-[#f3e7c3] hover:ring-0 text-[#f3e7c3] relative z-10 focus:outline-none px-4 py-2"
					/>
					<label className="text-sm pb-1 mt-4" htmlFor="correo">
						Email
					</label>
					<input
						placeholder="Escribí tu e-mail"
						required
						type="email"
						className="bg-transparent w-full border rounded-xl placeholder:text-[#f3e7c3] border-[#f3e7c3] hover:border-[#f3e7c3] hover:ring-0 text-[#f3e7c3] relative z-10 focus:outline-none px-4 py-2"
					/>
					<label className="text-sm pb-1 mt-4" htmlFor="asistencia">
						Número de asistentes
					</label>
					<input
						placeholder="¿Cuántos asistentes van a ser?"
						required
						type="text"
						className="bg-transparent w-full border rounded-xl placeholder:text-[#f3e7c3] border-[#f3e7c3] hover:border-[#f3e7c3] hover:ring-0 text-[#f3e7c3] relative z-10 focus:outline-none px-4 py-2"
					/>
					<button
						type="submit"
						className="rounded-xl border py-2 px-12 text-center text-[#38343a] hover:bg-[#d9d0b4] border-[#f3e7c3] flex items-center justify-center leading-snug bg-[#f3e7c3] hover:border-[#d9d0b4] transition-colors duration-300 lg:w-fit mt-8 mx-auto"
					>
						Confirmar mí lugar
					</button>
				</form>
			</section>
		</main>
	)
}
