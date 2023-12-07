import { useForm } from "react-hook-form"
import { sendProximosPasos } from "@/utils/send-proximos-pasos"
import { circular } from "../page"
import { useState } from "react"

export default function ProximosPasosForm() {
	const { register, handleSubmit, reset } = useForm()

	const [formSubmitted, setFormSubmitted] = useState(false)

	function onSubmit(data) {
		if (!formSubmitted) {
			sendProximosPasos(data)
			setFormSubmitted(true)
		}
		reset()
	}

	return (
		<form
			className={`flex mt-2 lg:mt-4 place-items-center border-[#f6eed5] border p-1 rounded-xl relative w-full md:max-w-sm ${circular.className}`}
			onSubmit={handleSubmit(onSubmit)}
		>
			<input
				className="bg-transparent w-full group border-none placeholder:text-[#f6eed5] text-[#f6eed5] relative z-10 focus:border-none focus:outline-none px-2"
				type="text"
				required
				name="whatsapp"
				placeholder="Escribí tu WhatsApp"
				{...register("whatsapp", { required: true })}
			/>
			<button
				type="submit"
				disabled={formSubmitted}
				className="rounded-lg border py-2 px-6 text-center text-[#262d1f] hover:bg-[#e5d9b3] border-[#f6eed5] flex items-center justify-center leading-snug bg-[#f6eed5] hover:border-[#e5d9b3] transition-colors duration-300"
			>
				Enviar
			</button>
		</form>
	)
}
