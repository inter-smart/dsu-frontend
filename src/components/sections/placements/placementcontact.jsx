"use client";
import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import useEmblaCarousel from "embla-carousel-react";
import { withLineBreaks } from "@/lib/line-breaks";

function ContactPerson({ person }) {
    return (
        <>
            <div className="text-[16px] sm:text-[17px] xl:text-[18px] 2xl:text-[20px] font-bold text-[#1F1F1F] dark:text-white mb-1">
                {withLineBreaks(person.name)}
            </div>
            <div className="text_1 text-[#4A5565] dark:text-[#CBD5E1] leading-relaxed">
                {withLineBreaks(person.designation)}
            </div>
            <div className="text_1 text-[#4A5565] dark:text-[#CBD5E1] leading-relaxed">
                {person.organization}
            </div>
        </>
    );
}

function ContactDetails({ details, className = "" }) {
    if (!details || details.length === 0) return null;
    return (
        <div className={`flex flex-col gap-1.5  ${className}`}>
            {details.map((item) => (
                // CHANGED: flex-wrap so the value moves to the next line as a whole instead of breaking inside the email
                <div key={item?.id || item?.label} className="flex flex-wrap items-baseline gap-x-1.5 text-[13px] sm:text-[14px] 2xl:text-[15px] 3xl:text-[18px] text-[#1F1F1F] dark:text-white">
                    <span className="text_1 font-bold text-[#1F1F1F] dark:text-white shrink-0 ">  
                        {withLineBreaks(item?.label)}
                    </span>
                    {item?.href ? (
                        <a
                            href={item.href}
                            className="text_1 text-[#374151] dark:text-[#D1D5DB] hover:text-(--basecolor) transition-colors font-medium break-words min-w-0" // CHANGED: break-all -> break-words
                        >
                            {item.value}
                        </a>
                    ) : (
                        <span className="text_1 text-[#374151] dark:text-[#D1D5DB] min-w-0 break-words">
                            {item.value}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}

// mobile slider (swipe, peek of next card, gradient dots)
function ContactSlider({ people }) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        containScroll: "trimSnaps",
        loop: false,
    });
    const [selected, setSelected] = useState(0);
    const [snaps, setSnaps] = useState([]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelected(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        const onReInit = () => {
            setSnaps(emblaApi.scrollSnapList());
            onSelect();
        };
        onReInit();
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onReInit);
        return () => {
            emblaApi.off("select", onSelect);
            emblaApi.off("reInit", onReInit);
        };
    }, [emblaApi, onSelect]);

    return (
        <div>
            <div ref={emblaRef} className="overflow-hidden py-2">
                <div className="flex touch-pan-y touch-pinch-zoom -ml-3">
                    {people.map(({ person, details }, index) => (
                        <div key={index} className="min-w-0 flex-[0_0_85%] pl-3 flex">
                            <div className="relative w-full overflow-hidden rounded-[12px] bg-white/70 dark:bg-[#2D2018] border border-[#F1DFCF] dark:border-[#38281F] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.3)] px-5 pt-7 pb-5">
                                {/* gradient accent bar */}
                                <span className="absolute inset-x-0 top-0 h-[4px] bg-linear-to-r from-(--basecolor) to-(--basecolor2)" />
                                <ContactPerson person={person} />
                                <div className="w-full h-[1px] bg-[#EAD8CA] dark:bg-[#38281F] my-3" />
                                <ContactDetails details={details} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* dots */}
            {snaps.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                    {snaps.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            aria-label={`Go to contact ${i + 1}`}
                            onClick={() => emblaApi?.scrollTo(i)}
                            className={`h-[6px] rounded-full transition-all duration-300 ${
                                i === selected
                                    ? "w-6 bg-linear-to-r from-(--basecolor) to-(--basecolor2)"
                                    : "w-[6px] bg-[#E0CDBB] dark:bg-[#4A3A2E]"
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default function PlacementContact(props) {
    const data = props?.data || props;

    // one list of people (main contact + morePeople), each with their own details
    const people =
        data?.morePeople?.length > 0
            ? [
                  { person: data?.contact, details: data?.details },
                  ...data.morePeople.map((person) => ({ person, details: person.details })),
              ].filter((item) => item.person)
            : data?.contact
            ? [{ person: data.contact, details: data?.details }]
            : [];

    return (
        <section className="relative py-[20px] sm:py-[30px] xl:py-[40px] 2xl:py-[50px] bg-[#FFF6EE] bg-[#FFF6EE] dark:bg-[#231A14]">
            <div className="container">
                <div className="w-full rounded-[14px] sm:rounded-[18px] 2xl:rounded-[22px] flex flex-col gap-6 lg:gap-8 xl:gap-10">

                    {/* title and button on the same line */}
                    <div className="flex flex-wrap items-center justify-center max-sm:text-center sm:justify-between gap-4 lg:gap-8">
                        <div className=" ">
                            <h2 className="text-[24px] sm:text-[28px] xl:text-[35px] 2xl:text-[44px] font-bold text-[#1F1F1F] dark:text-white leading-[1.12]">
                                {data?.heading?.includes("Contact for Training") ? (
                                    <>
                                        Contact for<br className='max-lg:hidden' />Training
                                    </>
                                ) : (
                                    data?.heading || "Contact for Training"
                                )}
                            </h2>
                        </div>

                        {data?.button && (
                            <div className="shrink-0">
                                <Link
                                    href={data.button.href || "#"}
                                    className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-[3px] 2xl:rounded-[4px] text-white text-[13px] sm:text-[14px] 2xl:text-[15px]  3xl:text-[18px] font-semibold bg-linear-to-r from-(--basecolor) to-(--basecolor2) hover:opacity-90 transition-opacity shadow-xs whitespace-nowrap"
                                >
                                    <span>{data.button.label || "Placement Contact Us"}</span>
                                    <Image
                                        src="/images/icon-btn.svg"
                                        width={14}
                                        height={12}
                                        alt="icon"
                                        className="w-[14px] h-auto object-contain"
                                    />
                                </Link>
                            </div>
                        )}
                    </div>

                    {people.length > 0 && (
                        <>
                            {/* mobile slider (below md) */}
                            <div className="md:hidden">
                                <ContactSlider people={people} />
                            </div>

                            {/* flex-grow row: up to 4 per line, fewer items share the full width */}
                            <div className="hidden md:flex md:flex-wrap gap-3">
                                {people.map(({ person, details }, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col min-w-0 grow basis-[calc(50%-10px)] lg:basis-[calc(25%-15px)] rounded-md bg-white/70 dark:bg-[#2D2018] border border-[#EAD8CA] dark:border-[#38281F] p-4 2xl:p-5"
                                    >
                                        <ContactPerson person={person} />
                                        <ContactDetails details={details} className="mt-3 lg:mt-auto lg:pt-3" />
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                </div>
            </div>
        </section>
    );
}