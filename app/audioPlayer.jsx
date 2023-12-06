import { useEffect, useRef, useState } from "react"
import { circular } from "./page"

const AudioPlayer = () => {
	const musicRef = useRef(null)
	const [showMusicDialog, setShowMusicDialog] = useState(true)
	const [isMuted, setIsMuted] = useState(true)

	const toggleMuted = () => {
		if (musicRef.current) {
			musicRef.current.muted = !musicRef.current.muted
			setIsMuted(!musicRef.current.muted)
		}
	}

	const handleMusicChoice = (choice) => {
		setShowMusicDialog(false)
		if (choice && musicRef.current) {
			musicRef.current.muted = false
			setIsMuted(false)
		}
	}

	return (
		<>
			{showMusicDialog && (
				<div
					className={`${circular.className} fixed inset-0 flex items-center justify-center z-50`}
				>
					<div className="bg-[#38343a] rounded-md shadow-lg py-8 px-6 text-center">
						<p>¿Querés ver la invitación mientras escuchas una canción?</p>
						<div className="mt-4 flex justify-center gap-4">
							<button
								onClick={() => handleMusicChoice(true)}
								className="rounded-lg border py-2 px-6 text-center text-[#38343a] hover:bg-[#d9d0b4] border-[#f3e7c3] flex items-center justify-center leading-snug bg-[#f3e7c3] hover:border-[#d9d0b4] transition-colors duration-300"
							>
								Si
							</button>
							<button
								onClick={() => handleMusicChoice(false)}
								className="rounded-lg border py-2 px-6 text-center text-[#d9d0b4] border-[#f3e7c3] flex items-center justify-center leading-snug hover:border-[#d9d0b4] transition-colors duration-300"
							>
								No, gracias.
							</button>
						</div>
					</div>
				</div>
			)}

			<div className="absolute top-4 right-4">
				<audio ref={musicRef} src="/JP-Saxe-If-The-World-Was-Ending.mp3" loop muted autoPlay />
				<button onClick={toggleMuted} aria-label={isMuted ? "Unmute" : "Mute"}>
					{isMuted ? (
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
								d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.531V19.94a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.506-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.395C2.806 8.757 3.63 8.25 4.51 8.25H6.75z"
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
								d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
							/>
						</svg>
					)}
				</button>
			</div>
		</>
	)
}

export default AudioPlayer
