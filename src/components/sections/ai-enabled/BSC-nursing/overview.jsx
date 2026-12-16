"use client";

import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { BlocksRenderer } from "@/components/ui/blocks-renderer";
import { sanitizeRichHtml as sanitizeHtml } from "@/lib/sanitize-rich-html";

export default function BscOverview({ data }) {
    return (
        <section className="realtive  py-[10px_40px] xl:py-[50px_40px] 2xl:py-[70px_40px] 3xl:py-[90px_50px]">
            <div className="container">
                <div className="relative max-lg:flex max-lg:flex-col-reverse gap-[20px] after:content-[''] after:table after:clear-both ">
                    {data?.media?.url && (
                        <div className="w-full lg:w-[450px] xl:w-[500px] 2xl:w-[600px] 3xl:w-[750px] lg:float-right ml-0 lg:ml-[30px] xl:ml-[45px] 2xl:ml-[55px] mb-[25px] lg:mb-[20px]">
                            <div className="w-full rounded-[10px] overflow-hidden">
                                <Image src={data.media.url} width={740} height={345} className="w-full h-full object-cover" alt={data.media.alternativeText || data.heading || ""} />
                            </div>
                        </div>
                    )}
                    <div className="w-full">

                        <div>
                            {data?.eyebrow && (
                                <div className="flex items-center gap-[8px] mb-[10px] xl:mb-[14px]">
                                    <span className="w-[18px] xl:w-[22px] h-[2px] bg-[#DC2626]" />
                                    <span className="text-[12px] xl:text-[14px] 2xl:text-[15px] font-normal tracking-wider  bg-gradient-to-r from-[#DC2626] from-[80%] to-[#F97316] tracking-tighter bg-clip-text text-transparent uppercase">
                                        {data.eyebrow}
                                    </span>
                                </div>
                            )}

                            {data?.heading && (
                                <h2
                                    className="cmn_Title mb-[25px] 2xl:mb-[40px]"
                                    dangerouslySetInnerHTML={{ __html: data?.heading || "" }}
                                />
                            )}

                            {data?.intro && (
                                /* CKEditor HTML from Strapi goes straight into the text container (no overflow wrapper:
                                   that would stop the text flowing around the floated image); the legacy
                                   programme overview still sends blocks */
                                typeof data.intro === "string" ? (
                                    <div
                                        className="text_1 text-[#4A5565] dark:text-[#9CA3AF] leading-[1.6] xl:leading-[1.7] space-y-[14px] xl:space-y-[18px]  typography"
                                        dangerouslySetInnerHTML={{
                                            __html: sanitizeHtml(data.intro),
                                        }}
                                    />
                                ) : (
                                    <div className="text_1 text-[#4A5565] dark:text-[#9CA3AF] leading-[1.6] xl:leading-[1.7] space-y-[14px] xl:space-y-[18px]  typography">
                                        <BlocksRenderer content={data.intro} />
                                    </div>
                                )
                            )}

                            {data?.brochure?.url && (
                                <div className="mt-[18px] xl:mt-[24px]">
                                    <a href={data.brochure.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "default", size: "default" })}>
                                        View Brochure
                                        <Image src="/images/icon-btn.svg" alt="" width={15} height={15} className="size-3.75" data-icon="inline-end" />
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
