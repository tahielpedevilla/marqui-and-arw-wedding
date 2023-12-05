import Image from "next/image"
import { Swiper, SwiperSlide, useSwiper } from "swiper/react"

import "swiper/css"

const images = ["/ma-1.jpg", "/ma-2.jpg", "/ma-3.jpg", "/ma-4.jpg", "/ma-6.jpg"]

export default function Carousel() {
	return (
		<div className="mt-20">
			<Swiper spaceBetween={24} slidesPerView="auto">
				{images.map((image, index) => (
					<SwiperSlide
						key={index}
						className="max-w-[33.33vw] p-[6px] bg-[#f3e7c3] w-full first:ml-6 last:mr-6"
					>
						<Image
							loading="eager"
							alt={`marcos & arwen ${index}`}
							width={3456}
							height={5184}
							className="shrink-0 aspect-[3/4] object-cover bg-[#f3e7c3]"
							src={image}
						/>
					</SwiperSlide>
				))}
				<SwiperNavigationPrev />
				<SwiperNavigationNext />
			</Swiper>
		</div>
	)
}

function SwiperNavigationPrev() {
	const swiper = useSwiper()
	return (
		<button
			className="w-16 h-16 flex items-center justify-center rounded-full bg-[#f3e7c3] absolute z-[1] bottom-1/2 left-40 translate-y-1/2 lg:hover:scale-105 transition-transform duration-500 ease-out"
			onClick={() => swiper.slidePrev()}
		>
			<svg
				width="32"
				height="12"
				viewBox="0 0 32 12"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M6.62402 10.7471L2.00002 6.12307L6.62402 1.50007"
					stroke="#778768"
					strokeWidth="1.2"
					strokeLinecap="round"
				/>
				<path
					d="M2.00049 6.12353L30.0005 6.12354"
					stroke="#778768"
					strokeWidth="1.2"
					strokeLinecap="round"
				/>
			</svg>
		</button>
	)
}

function SwiperNavigationNext() {
	const swiper = useSwiper()
	return (
		<button
			className="w-16 h-16 flex items-center justify-center rounded-full bg-[#f3e7c3] absolute z-[1] bottom-1/2 right-40 translate-y-1/2 lg:hover:scale-105 transition-transform duration-500 ease-out"
			onClick={() => swiper.slideNext()}
		>
			<svg
				width="30"
				height="12"
				viewBox="0 0 30 12"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M24.3765 1.5L29.0005 6.124L24.3765 10.747"
					stroke="#778768"
					strokeWidth="1.2"
					strokeLinecap="round"
				/>
				<path d="M29 6.12354H1" stroke="#778768" strokeWidth="1.2" strokeLinecap="round" />
			</svg>
		</button>
	)
}
