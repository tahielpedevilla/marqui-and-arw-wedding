import localFont from "next/font/local"
import Navbar from "./components/navbar"

import "./globals.css"
import SmoothScroll from "./components/smoothScroll"

const cyrene = localFont({ src: "./../public/cyrene-regular.woff2" })

export const metadata = {
	title: "Marqui & Arw",
	description: "Reservá tu lugar y descubrí más sobre nuestra historia de amor",
	openGraph: {
		images: "/og-image.png",
	},
	twitter: {
		card: "summary_large_image",
		title: "Marqui & Arw",
		description: "Reservá tu lugar y descubrí más sobre nuestra historia de amor",
		creator: "",
		images: ["https://marqui-arw-boda.vercel.app/og-image.png"],
	},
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
