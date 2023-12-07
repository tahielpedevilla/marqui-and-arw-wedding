import { useForm } from "react-hook-form"
import { sendProximosPasos } from "@/utils/send-proximos-pasos"
import { circular } from "../page"

export default function ProximosPasosForm() {
	const { register, handleSubmit, reset } = useForm()

	function onSubmit(data) {
		sendProximosPasos(data)
		reset()
	}

	return (
		<form
			className={`flex mt-4 lg:mt-8 place-items-center border-[#f3e7c3] border p-1 rounded-xl relative w-full md:max-w-sm ${circular.className}`}
			onSubmit={handleSubmit(onSubmit)}
		>
			<input
				className="bg-transparent w-full group border-none placeholder:text-[#f3e7c3] text-[#f3e7c3] relative z-10 focus:border-none focus:outline-none px-2"
				type="text"
				required
				name="whatsapp"
				placeholder="Escribí tu WhatsApp"
				{...register("whatsapp", { required: true })}
			/>
			<button
				type="submit"
				className="rounded-lg border py-2 px-6 text-center text-[#38343a] hover:bg-[#d9d0b4] border-[#f3e7c3] flex items-center justify-center leading-snug bg-[#f3e7c3] hover:border-[#d9d0b4] transition-colors duration-300"
			>
				Enviar
			</button>
		</form>
	)
}
