import localFont from "next/font/local"
import "./globals.css"

const cyrene = localFont({ src: "./../public/cyrene-regular.woff2" })

export const metadata = {
	title: "Marqui & Arw",
	description: "Reserva tu lugar y descubre más sobre nuestra historia de amor",
}

export default function RootLayout({ children }) {
	return (
		<html lang="es">
			<body className={cyrene.className}>{children}</body>
		</html>
	)
}
