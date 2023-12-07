import localFont from "next/font/local"
import Navbar from "./components/navbar"

import "./globals.css"
import SmoothScroll from "./components/smoothScroll"

const cyrene = localFont({ src: "./../public/cyrene-regular.woff2" })

export const metadata = {
	title: "Marqui & Arw",
	description: "Reserva tu lugar y descubre más sobre nuestra historia de amor",
}

export default function RootLayout({ children }) {
	return (
		<html lang="es">
			<body className={cyrene.className}>
				<SmoothScroll>
					<Navbar />
					{children}
				</SmoothScroll>
			</body>
		</html>
	)
}
