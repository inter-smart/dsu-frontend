"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Link from "next/link";
import Image from "next/image";
import { BlocksRenderer } from "@/components/ui/blocks-renderer";
import { withLineBreaks } from "@/lib/line-breaks";

// `compact` (set by the overview template for specific pages only) tightens the gaps around the banner image
export default function WhySection({ data, compact = false }) {
  if (!data) return null;

  // The widest breakpoint shows 5 cards. When every card already fits on screen, looping/autoplay
  // only rotates them out of the editor's order, so keep the order fixed and loop only on overflow.
  const loopSlides = (data?.points?.length ?? 0) > 5;

  return (
    <section className="relative bg-[linear-gradient(135deg,#EFF6FF_0%,#F9FAFB_100%)] dark:bg-[linear-gradient(135deg,#000,#000)] py-[40px] xl:py-[50px] 2xl:py-[60px] 3xl:py-[80px]">
      <div className="container">
        {data?.heading && (
          <div className="cmn_Title mb-[15px]">{data.heading}</div>
        )}
        {data?.description?.length > 0 && (
          <div className="text_1 text-[#4A5565] dark:text-[#9CA3AF] leading-[1.6] xl:leading-[1.7] space-y-[14px] xl:space-y-[18px]  typography">
            <BlocksRenderer content={data.description} />
          </div>
        )}
        {data?.media?.url && (
          <div
            className={`w-full aspect-[1730/540] rounded-[10px] overflow-hidden ${
              compact ? "mt-[20px] xl:mt-[25px]" : "my-[30px]"
            }`}
          >
            <Image
              src={data?.media?.url}
              width={1730}
              height={540}
              alt={data?.media?.alternativeText}
              className={compact ? "w-full h-full object-cover" : undefined}
            />
          </div>
        )}
        {data?.points?.length > 0 && (
        <div
          className={`w-full relative ${
            compact ? "mt-[20px] xl:mt-[30px]" : "mt-[40px] 2xl:mt-[60px] "
          }`}
        >
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={10}
            loop={loopSlides}
            autoplay={
              loopSlides ? { delay: 2000, disableOnInteraction: false } : false
            }
            breakpoints={{
              480: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              678: {
                slidesPerView: 3,
                spaceBetween: 15,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 15,
              },
              1280: {
                slidesPerView: 5,
                spaceBetween: 15,
              },
              1480: {
                slidesPerView: 5,
                spaceBetween: 20,
              },
            }}
            className="w-full relative "
          >
            {data.points.map((process, id) => (
              <SwiperSlide key={id} className="w-full group !h-auto">
                <div className="w-full h-full bg-white dark:bg-[#242424] border border-[#E9E6EE] dark:border-white/10 rounded-[12px] p-[25px_15px] 2xl:p-[30px_20px] 3xl:p-[35px_25px]">
                  {process?.title && (
                    <div className="cmn_Txt mb-[10px] leading-tight">
                      {withLineBreaks(process.title)}
                    </div>
                  )}
                  {process?.description && <p>{process.description}</p>}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        )}
      </div>
    </section>
  );
}
