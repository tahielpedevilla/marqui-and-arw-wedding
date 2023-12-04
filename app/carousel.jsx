import Image from "next/image";

const images = ["/ma-1.jpg", "/ma-2.jpg", "/ma-3.jpg", "/ma-4.jpg", "/ma-5.jpg"];

export default function Carousel() {
  return (
    <div className="relative w-full flex gap-6 snap-x overflow-x-auto py-20">
      <div className="snap-center shrink-0">
        <div className="shrink-0 w-4 sm:w-48"></div>
      </div>
      {images.map((image, index) => (
        <div key={index} className="snap-center shrink-0 first:pl-8 last:mr-48 p-[6px] bg-[#f3e7c3]">
          <Image
            alt={`marcos & arwen ${index}`}
            width={3456}
            height={5184}
            className="shrink-0 aspect-[3/4] max-w-[20vw] object-cover h-auto bg-[#f3e7c3]"
            src={image}
          />
        </div>
      ))}
    </div>
  );
}
