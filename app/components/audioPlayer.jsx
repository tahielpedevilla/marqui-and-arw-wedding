import { useRef, useState } from "react"
import { circular } from "../page"
import { useLenis } from "@studio-freight/react-lenis"

const AudioPlayer = () => {
	const musicRef = useRef(null)
	const lenis = useLenis()

	const storedChoice =
		typeof window !== "undefined" && window.localStorage && localStorage.getItem("musicChoice")

	const initialShowMusicDialog = storedChoice === null

	const [showMusicDialog, setShowMusicDialog] = useState(initialShowMusicDialog)
	const [isPlaying, setIsPlaying] = useState(false)

	const togglePlay = () => {
		if (musicRef.current) {
			if (isPlaying) {
				musicRef.current.pause()
				setIsPlaying(false)
				lenis.current?.stop()
			} else {
				musicRef.current.play()
				setIsPlaying(true)
			}
		}
	}

	const handleMusicChoice = (choice) => {
		setShowMusicDialog(false)
		if (choice) {
			musicRef.current.play()
			setIsPlaying(true)
		}

		if (typeof window !== "undefined" && window.localStorage) {
			localStorage.setItem("musicChoice", JSON.stringify(choice))
		}
	}

	return (
		<>
			{showMusicDialog && (
				<div
					className={`${circular.className} fixed inset-0 px-6 flex items-center justify-center z-[9999]`}
				>
					<div className="bg-[#262d1f] rounded-md shadow-lg py-8 px-6 text-center">
						<p>¿Querés ver la invitación mientras escuchas una canción?</p>
						<div className="mt-4 flex justify-center gap-4">
							<button
								onClick={() => handleMusicChoice(true)}
								className="rounded-lg border py-2 px-6 text-center text-[#262d1f] hover:bg-[#e5d9b3] border-[#f6eed5] flex items-center justify-center leading-snug bg-[#f6eed5] hover:border-[#e5d9b3] transition-colors duration-300"
							>
								Sí
							</button>
							<button
								onClick={() => handleMusicChoice(false)}
								className="rounded-lg border py-2 px-6 text-center text-[#e5d9b3] border-[#f6eed5] flex items-center justify-center leading-snug hover:border-[#e5d9b3] transition-colors duration-300"
							>
								No, gracias.
							</button>
						</div>
					</div>
				</div>
			)}
			<div className="absolute top-4 right-4 z-50">
				<audio ref={musicRef} src="/JP-Saxe-If-The-World-Was-Ending.mp3" loop />
				<button onClick={togglePlay} aria-label={isPlaying ? "Pausar" : "Reproducir"} className="flex items-center gap-[2px]">
					<span className="text-sm pt-[2px]">{isPlaying ? "Pausar" : "Reproducir"}</span>
					{isPlaying ? (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							strokeWidth={1.5}
							stroke="currentColor"
							className="w-6 h-6"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M15.75 5.25v13.5m-7.5-13.5v13.5"
							/>
						</svg>
					) : (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							strokeWidth={1.5}
							stroke="currentColor"
							className="w-6 h-6"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
							/>
						</svg>
					)}
				</button>
			</div>
		</>
	)
}

export default AudioPlayer
