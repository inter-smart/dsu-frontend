import Image from "next/image";

// Round blurred prev/next buttons on the image edges (same look as the home Campus Life slider).
// The parent must be `relative`.
const buttonClass =
    "w-(--navigation-btn-size) h-(--navigation-btn-size) my-auto rounded-full overflow-hidden backdrop-blur-[5px] bg-black/20 flex items-center justify-center absolute z-20 inset-y-0 cursor-pointer transition-opacity duration-300 hover:opacity-75";

export default function ImageSliderArrows({ onPrev, onNext }) {
    return (
        <>
            <button type="button" onClick={onPrev} aria-label="Previous image" className={`${buttonClass} left-2.5 sm:left-4`}>
                <Image src="/images/testimonial-slider-btn-mobile.svg" alt="" width={33} height={33} className="w-full h-full object-contain" />
            </button>
            <button type="button" onClick={onNext} aria-label="Next image" className={`${buttonClass} right-2.5 sm:right-4`}>
                <Image src="/images/testimonial-slider-btn-mobile.svg" alt="" width={33} height={33} className="w-full h-full object-contain scale-x-[-1]" />
            </button>
        </>
    );
}
