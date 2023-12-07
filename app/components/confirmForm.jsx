import { useForm } from "react-hook-form"
import { sendEmail } from "@/utils/send-email"
import { circular } from "../page"
import { useState } from "react"

export default function ConfirmForm() {
	const { register, handleSubmit, reset } = useForm()

	const [formSubmitted, setFormSubmitted] = useState(false)

	function onSubmit(data) {
		if (!formSubmitted) {
			sendEmail(data)
			setFormSubmitted(true)
		}
		reset()
	}

	return (
		<form
			className={`${circular.className} max-w-lg mt-8 flex flex-col w-full relative z-20`}
			onSubmit={handleSubmit(onSubmit)}
		>
			<label className="text-sm pb-1" htmlFor="nombre">
				Nombre
			</label>
			<input
				placeholder="Escribí acá tu nombre"
				required
				type="text"
				className="bg-transparent w-full border rounded-xl placeholder:text-[#f6eed5] border-[#f6eed5] hover:border-[#f6eed5] focus:ring-1 ring-current text-[#f6eed5] relative z-10 focus:outline-none px-4 py-2"
				{...register("name", { required: true })}
			/>
			<label className="text-sm pb-1 mt-4" htmlFor="correo">
				WhatsApp
			</label>
			<input
				placeholder="Escribí tu WhatsApp"
				required
				type="text"
				className="bg-transparent w-full border rounded-xl placeholder:text-[#f6eed5] border-[#f6eed5] hover:border-[#f6eed5] focus:ring-1 ring-current text-[#f6eed5] relative z-10 focus:outline-none px-4 py-2"
				{...register("whatsapp", { required: true })}
			/>

			<span className="text-sm mt-8">Elegí la salsa para el plato principal</span>
			<label
				htmlFor="cuatroQuesos"
				className="relative flex flex-col bg-transparent py-3 px-2 rounded-xl cursor-pointer border-[#f6eed5] border mt-1"
			>
				<span className="text-[#f6eed5] pl-10 leading-tight">Cuatro quesos</span>
				<input
					type="radio"
					name="platoPrincipal"
					id="cuatroQuesos"
					value="Cuatro quesos"
					className="radio-confirm absolute h-0 w-0 accent-none"
					{...register("platoPrincipal", { required: true })}
					defaultChecked
				/>
				<span
					aria-hidden="true"
					className="hidden absolute inset-0 border-[#f6eed5] bg-[#e5d9b3] bg-opacity-10 rounded-xl"
				>
					<span className="absolute -translate-y-1/2 top-1/2 left-4 h-5 w-5 inline-flex items-center justify-center rounded-full bg-[#e5d9b3]">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
							fill="currentColor"
							className="h-4 w-4 text-[#262d1f]"
						>
							<path
								fillRule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clipRule="evenodd"
							/>
						</svg>
					</span>
				</span>
			</label>

			<label
				htmlFor="roquefort"
				className="relative flex flex-col bg-transparent py-3 px-2 rounded-xl cursor-pointer border-[#f6eed5] border mt-4"
			>
				<span className="text-[#f6eed5] pl-10 leading-tight">Roquefort</span>
				<input
					type="radio"
					name="platoPrincipal"
					id="roquefort"
					value="Roquefort"
					className="radio-confirm absolute h-0 w-0 accent-none"
					{...register("platoPrincipal", { required: true })}
				/>
				<span
					aria-hidden="true"
					className="hidden absolute inset-0 border-[#f6eed5] bg-[#e5d9b3] bg-opacity-10 rounded-xl"
				>
					<span className="absolute -translate-y-1/2 top-1/2 left-4 h-5 w-5 inline-flex items-center justify-center rounded-full bg-[#e5d9b3]">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
							fill="currentColor"
							className="h-4 w-4 text-[#262d1f]"
						>
							<path
								fillRule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clipRule="evenodd"
							/>
						</svg>
					</span>
				</span>
			</label>

			<span className="text-sm mt-8">Elegí tu bebida</span>
			<label
				htmlFor="vino"
				className="relative flex flex-col bg-transparent py-3 px-2 rounded-xl cursor-pointer border-[#f6eed5] border mt-1"
			>
				<span className="text-[#f6eed5] pl-10 leading-tight">Vino</span>
				<input
					type="radio"
					name="bebida"
					id="vino"
					value="Vino"
					className="radio-confirm absolute h-0 w-0 accent-none"
					{...register("bebida", { required: true })}
					defaultChecked
				/>
				<span
					aria-hidden="true"
					className="hidden absolute inset-0 border-[#f6eed5] bg-[#e5d9b3] bg-opacity-10 rounded-xl"
				>
					<span className="absolute -translate-y-1/2 top-1/2 left-4 h-5 w-5 inline-flex items-center justify-center rounded-full bg-[#e5d9b3]">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
							fill="currentColor"
							className="h-4 w-4 text-[#262d1f]"
						>
							<path
								fillRule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clipRule="evenodd"
							/>
						</svg>
					</span>
				</span>
			</label>

			<label
				htmlFor="gaseosa"
				className="relative flex flex-col bg-transparent py-3 px-2 rounded-xl cursor-pointer border-[#f6eed5] border mt-4"
			>
				<span className="text-[#f6eed5] pl-10 leading-tight">Gaseosa</span>
				<input
					type="radio"
					name="bebida"
					id="gaseosa"
					value="Gaseosa"
					className="radio-confirm absolute h-0 w-0 accent-none"
					{...register("bebida", { required: true })}
				/>
				<span
					aria-hidden="true"
					className="hidden absolute inset-0 border-[#f6eed5] bg-[#e5d9b3] bg-opacity-10 rounded-xl"
				>
					<span className="absolute -translate-y-1/2 top-1/2 left-4 h-5 w-5 inline-flex items-center justify-center rounded-full bg-[#e5d9b3]">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
							fill="currentColor"
							className="h-4 w-4 text-[#262d1f]"
						>
							<path
								fillRule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clipRule="evenodd"
							/>
						</svg>
					</span>
				</span>
			</label>

			<label
				htmlFor="agua"
				className="relative flex flex-col bg-transparent py-3 px-2 rounded-xl cursor-pointer border-[#f6eed5] border mt-4"
			>
				<span className="text-[#f6eed5] pl-10 leading-tight">Agua</span>
				<input
					type="radio"
					name="bebida"
					id="agua"
					value="Agua"
					className="radio-confirm absolute h-0 w-0 accent-none"
					{...register("bebida", { required: true })}
				/>
				<span
					aria-hidden="true"
					className="hidden absolute inset-0 border-[#f6eed5] bg-[#e5d9b3] bg-opacity-10 rounded-xl"
				>
					<span className="absolute -translate-y-1/2 top-1/2 left-4 h-5 w-5 inline-flex items-center justify-center rounded-full bg-[#e5d9b3]">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
							fill="currentColor"
							className="h-4 w-4 text-[#262d1f]"
						>
							<path
								fillRule="evenodd"
								d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
								clipRule="evenodd"
							/>
						</svg>
					</span>
				</span>
			</label>

			<button
				type="submit"
				disabled={formSubmitted}
				className="rounded-lg border py-2 px-12 text-center text-[#262d1f] hover:bg-[#e5d9b3] border-[#f6eed5] flex items-center justify-center leading-snug bg-[#f6eed5] hover:border-[#e5d9b3] transition-colors duration-300 lg:w-fit mt-8 mx-auto"
			>
				Enviar
			</button>
		</form>
	)
}
