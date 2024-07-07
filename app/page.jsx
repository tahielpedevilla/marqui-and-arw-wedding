"use client"

import localFont from "next/font/local"
import Image from "next/image"
import CountdownTimer from "./components/countdown"
import Carousel from "./components/carousel"
import ConfirmForm from "./components/confirmForm"

import HeroOutline from "./components/heroOutline"
import ProximosPasosForm from "./components/proximosPasosForm"

export const circular = localFont({ src: "./../public/circular.woff2" })

export default function Home() {
	return (
		<main className="overflow-x-hidden">
			<section
				id="inicio"
				className="h-screen justify-center flex-col items-center flex relative z-10"
			>
				<h1 className="relative z-30 text-[19.2vw] leading-[92%] lg:leading-normal lg:text-[14.0972222222vw] text-center flex flex-col lg:block">
					<span className="whitespace-nowrap overflow-hidden lg:whitespace-normal lg:overflow-visible">
						Marqui
					</span>
					<span className="whitespace-normal lg:whitespace-normal lg:overflow-visible">
						{" "}
						& Arw
					</span>
				</h1>
				<HeroOutline />
			</section>
			<CountdownTimer targetDate="2024-02-24T18:00:00" />
			<section
				id="nosotros"
				className="h-full justify-center items-center flex relative flex-col py-32"
			>
				<div className="px-6 lg:px-0">
					<h2 className="text-4xl text-center lg:text-6xl">Nosotros</h2>
					<p
						className={`${circular.className} max-w-prose text-center text-lg mt-8`}
					>
						Marqui, apasionado del fútbol, el café y las charlas largas. Fan de
						Arw y extremadamente pensador.
					</p>
					<p
						className={`${circular.className} max-w-prose text-center text-lg`}
					>
						Arw, obsesiva de planear proyectos y fan de la creación de
						contenido. Enamorada de Marqui y extremadamente influyente.
					</p>
					<p
						className={`${circular.className} max-w-prose text-center text-lg py-2`}
					>
						Somos dos pibes que, después de trabajar muchos años juntos en la
						iglesia y servir en las mismas áreas, nos enamoramos (a decir
						verdad, él se enamoró primero).
					</p>
					<p
						className={`${circular.className} max-w-prose text-center text-lg py-2`}
					>
						El 2 de marzo de 2020, Marqui me regaló una carta donde expresaba
						todo lo que sentía por mí, y aunque no quería saber nada con él,
						casi 4 años después estamos aquí por vivir el día más importante de
						nuestras vidas.
					</p>
					<p
						className={`${circular.className} max-w-prose text-center text-lg py-2`}
					>
						Ambos somos visionarios, nos gusta vivir desafíos y, sobre todo,
						cumplir lo que Dios nos pide.
					</p>
				</div>
				<Carousel />
			</section>
			<section
				id="regalos"
				className="bg-[#262d1f] h-full justify-center items-center flex relative flex-col py-32 px-6 lg:px-0"
			>
				<Image src="/gifts.svg" width="115" height="68" alt="gifts" />
				<h2 className="text-6xl mt-8">Regalos</h2>
				<p
					className={`${circular.className} max-w-prose text-center text-lg py-2 mt-8`}
				>
					¡Amigos!
					<br />
					Como ya han leído, no podemos recibir regalos físicos porque nos
					mudamos de país pero si podemos recibir regalo financiero.
					<br />
					Te dejamos las opciones:
				</p>
				<ul
					className={`${circular.className} max-w-prose text-center text-lg py-2`}
				>
					<li>
						<p>
							<b>Dolares o euros en efectivo:</b> el día de la boda habrá una
							urna.
						</p>
					</li>
					<li>
						<p>
							<b>Transferencia bancaria:</b> marcos.d.benitez (Mercado Pago)
						</p>
					</li>
					<li>
						<p>
							<b>PayPal:</b> @apentimalle
						</p>
					</li>
				</ul>
			</section>
			<section
				id="confirmar"
				className="h-full justify-center items-center flex relative flex-col py-32 px-6 lg:px-0"
			>
				<div className="lg:flex items-center justify-between absolute z-10 w-full top-0 h-full hidden">
					<div className="aspect-[3/4] w-[43.2vw] lg:w-[22.7083333333vw] left-40 pointer-events-none p-[6px] bg-[#f6eed5] rotate-[14deg] translate-x-[-5.5555555556vw] translate-y-[2.5vw]">
						<Image
							src="/ma-8.jpg"
							priority
							alt="marcos & arw"
							width="3456"
							height="5184"
						/>
					</div>
					<div className="aspect-[3/4] w-[43.2vw] lg:w-[22.7083333333vw] left-40 pointer-events-none p-[6px] bg-[#f6eed5] rotate-[-7deg] translate-x-[4.8611111111vw] translate-y-[-4.9166666667vw]">
						<Image
							src="/ma-5.jpg"
							alt="marcos & arw"
							width="3456"
							height="5184"
						/>
					</div>
				</div>
				<div className="text-center">
					<h2 className="text-4xl text-center lg:text-6xl">
						Confirma tu lugar
					</h2>

					<p className={`${circular.className} max-w-prose text-lg py-2`}>
						Queremos invitarte a compartir con nosotros el día más importante de
						nuestras vidas.
					</p>

					<p className={`${circular.className} max-w-prose text-lg py-2`}>
						<strong>Fecha:</strong> 24/02/2024 <br />
						<strong>Hora:</strong> 18:00hrs (Llegar 20 minutos antes) <br />
						<strong>Lugar de la ceremonia:</strong> A confirmar <br />
						<strong>Ubicación de la fiesta:</strong> Complejo El Puma <br />
					</p>

					<div className="flex flex-col items-center mt-8">
						<h4 className="text-3xl lg:text-4xl">Menú</h4>

						<p className={`${circular.className} max-w-prose text-lg py-2`}>
							<strong>Entrada:</strong> Bondiola a cerveza <br />
							<strong>Plato principal:</strong> Pechuga de pollo rellena de
							jamón y queso con salsa y papás noisette <br />
							<strong>Bebida:</strong> Vino, gaseosas o agua
						</p>

						<h4 className="text-2xl lg:text-3xl mt-8">Menú infantil</h4>
						<p className={`${circular.className} max-w-prose text-lg py-2`}>
							Milanesas de pollo con papas
						</p>
					</div>
				</div>
				<ConfirmForm />
			</section>
			<section
				id="proximos-pasos"
				className="bg-[#262d1f] h-full justify-center items-center flex relative flex-col py-32 px-6 lg:px-0"
			>
				<h2 className="text-4xl text-center lg:text-6xl mt-8">
					Próximos pasos
				</h2>
				<p
					className={`${circular.className} max-w-prose text-center text-lg py-2`}
				>
					Como saben, Arw está viviendo en España ya hace 1 año y ambos
					entendemos que Dios nos llama a echar raíces en esa tierra.
				</p>
				<p
					className={`${circular.className} max-w-prose text-center text-lg py-2`}
				>
					Es por eso que el 4 de marzo nos vamos a nuestra luna de miel y desde
					allí volamos directo a España, donde comenzaremos nuestra vida como
					casados.
				</p>
				<p
					className={`${circular.className} max-w-prose text-center text-lg py-2`}
				>
					Para los que no sepan, estaremos enviando noticias y actualizaciones
					mensuales sobre nuestra vida como recién casados en España. Si te
					gustaría recibir nuestros reportes podes suscribirte acá.
				</p>
				<h3 className="text-center text-4xl mt-4">¡Suscribite acá!</h3>
				<ProximosPasosForm />
			</section>
			<footer className="bg-[#262d1f] py-6 px-6 flex justify-end items-center">
				<p className={`${circular.className} text-center`}>
					Desarrollado por{" "}
					<a
						href="https://www.tahielpedevilla.com"
						target="_blank"
						rel="noopener noreferrer"
						className="font-semibold hover:text-[#e5d9b3] transition-colors duration-300"
					>
						Tahiel Pedevilla
					</a>
				</p>
			</footer>
		</main>
	)
}
