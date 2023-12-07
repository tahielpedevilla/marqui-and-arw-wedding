import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request) {
	const { name, whatsapp, platoPrincipal, bebida } = await request.json()

	const transport = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: process.env.MY_EMAIL,
			pass: process.env.MY_PASSWORD,
		},
	})

	const confirmationMessage = `
  Nombre: ${name}
  WhatsApp: ${whatsapp}

  Salsa elegida: ${platoPrincipal}
  Bebida seleccionada: ${bebida}
`

	const mailOptions = {
		from: process.env.MY_EMAIL,
		to: process.env.RECIPIENT_EMAIL,
		subject: `${name} confirmó su asistencia a tu boda`,
		text: confirmationMessage,
	}

	const sendMailPromise = () =>
		new Promise((resolve, reject) => {
			transport.sendMail(mailOptions, function (err) {
				if (!err) {
					resolve("Email sent")
				} else {
					reject(err.message)
				}
			})
		})

	try {
		await sendMailPromise()
		return NextResponse.json({
			message: `¡Gracias por confirmar tu asistencia a nuestra boda! Esperamos con ansias celebrar este día especial con vos.`,
		})
	} catch (err) {
		console.error(err)
		return NextResponse.json({ error: err }, { status: 500 })
	}
}
