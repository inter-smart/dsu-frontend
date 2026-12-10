"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import ImageSliderArrows from "@/components/sections/placements/image-slider-arrows";

// Image slider for an overview section's gallery: [{ url, alternativeText }]
export default function OverviewGallery({ images, alt }) {
    const swiperRef = useRef(null);

    return (
        <div className="relative [--navigation-btn-size:33px] 2xl:[--navigation-btn-size:40px]">
            <Swiper
                modules={[Autoplay]}
                loop={images.length > 1}
                autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                className="w-full"
            >
                {images.map((image, index) => (
                    <SwiperSlide key={image.url + index}>
                        <Image
                            src={image.url}
                            width={750}
                            height={420}
                            alt={image.alternativeText || alt || ""}
                            className="w-full h-auto aspect-750/420 object-cover"
                            priority={index === 0}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
            <ImageSliderArrows
                onPrev={() => swiperRef.current?.slidePrev()}
                onNext={() => swiperRef.current?.slideNext()}
            />
        </div>
    );
}
