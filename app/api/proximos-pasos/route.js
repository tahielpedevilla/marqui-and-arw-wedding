import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request) {
	const { whatsapp } = await request.json()

	const transport = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: process.env.MY_EMAIL,
			pass: process.env.MY_PASSWORD,
		},
	})

	const confirmationMessage = `
	Un invitado a tu boda se ha suscrito para recibir reportes post-boda:
	Su número de WhatsApp es: ${whatsapp}
`

	const mailOptions = {
		from: process.env.MY_EMAIL,
		to: process.env.RECIPIENT_EMAIL,
		subject: `Nueva subscripción a reportes de post-boda`,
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
			message: `Recibimos tu mensaje. Te estaremos contactando pronto para contarte todas nuestras aventuras.`,
		})
	} catch (err) {
		console.error(err)
		return NextResponse.json({ error: err }, { status: 500 })
	}
}
