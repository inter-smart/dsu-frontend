"use client";
import Link from "next/link";
import { Text } from "@/components/ui/text";
import { Heading } from "@/components/ui/heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { withLineBreaks } from "@/lib/line-breaks";

// used while the Apply button fields are empty in the CMS
const DEFAULT_APPLY_LABEL = "Apply now";
const DEFAULT_APPLY_LINK =
  "https://admissions.dsu.edu.in/?utm_source=DSUHPB&utm_medium=CTA&utm_campaign=NEW%20WS";

export default function AdmissionProgramme({ data }) {
  const applyLabel = data?.applyLabel || DEFAULT_APPLY_LABEL;
  const applyLink = data?.applyLink || DEFAULT_APPLY_LINK;

  return (
    <section className="block h-auto w-full py-[10px_40px] sm:py-[10px_50px] lg:py-[40px_60px] 2xl:py-[40px_80px] 3xl:py-[40px_100px]">
      <div className="container">
        <div className="w-full h-auto block mb-5 sm:mb-7.5 lg:mb-10 2xl:mb-12.5 3xl:mb-15">
          <Heading as="h2" className="mb-2.5 lg:mb-3.75 2xl:mb-5 3xl:mb-6.25 cmn_Title">
            {withLineBreaks(data?.title)}
          </Heading>
          <Text className="text_1">{data?.description}</Text>
        </div>
        <Tabs defaultValue={data?.categories?.[0]?.id} className="w-full">
          <TabsList className="w-full h-auto! mb-5 2xl:mb-7.5 3xl:mb-8.75 gap-2.5 2xl:gap-3.75 p-0 bg-transparent rounded-none flex flex-wrap justify-start">
            {data?.categories?.map((items) => (
              <TabsTrigger
                key={items?.id}
                value={items?.id}
                className="text-[13px] 2xl:text-[15px] 3xl:text-lg leading-[1.1] font-medium text-center text-[#212121] w-auto h-8.75 2xl:h-10 3xl:h-12.5 px-6.25 2xl:px-7.5 3xl:px-10 flex-none rounded-md 2xl:rounded-[10px] border border-[#F3D8CC] bg-white hover:bg-(--basecolor2)/20 data-active:border-transparent data-active:bg-linear-to-r data-active:from-(--basecolor) data-active:to-(--basecolor2) data-active:text-white data-active:shadow-none data-active:pointer-events-none"
              >
                {withLineBreaks(items?.label)}
              </TabsTrigger>
            ))}
          </TabsList>
          {data?.categories?.map((items) => (
            <TabsContent key={items?.id} value={items?.id}>
              <Accordion
                defaultValue={[items?.courses?.[0]?.id]}
                className="w-full h-auto gap-1.25 2xl:gap-2.5"
              >
                {items?.courses?.map((item) => (
                  <AccordionItem
                    key={item?.id}
                    value={item?.id}
                    className="[--gap:10px_15px] lg:[--gap:15px_20px] 2xl:[--gap:20px_30px] 3xl:[--gap:25px_40px] w-full h-auto bg-linear-to-b from-[#FFF8EE] to-[#FFF3E0] border border-black/10 rounded-md 2xl:rounded-[10px] overflow-hidden"
                  >
                    <AccordionTrigger className="2xl:text-xl 3xl:text-[25px] leading-[1.1] font-semibold text-[#212121] w-full h-auto p-(--gap) items-center hover:no-underline [&>svg]:hidden! after:ml-3 after:text-lg after:font-bold after:content-['+'] after:content-text-inherit aria-expanded:after:content-['-']">
                      {withLineBreaks(item?.name)}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="w-full h-auto p-(--gap) pt-0 gap-1.25 flex flex-col">
                        {item?.items?.map((item, index) => {
                          const rowClassName =
                            "relative text-sm 2xl:text-base 3xl:text-xl leading-[1.4] font-medium text-[#212121] w-full h-auto p-[10px_15px] 2xl:p-[15px_20px] 3xl:p-[15px_30px] bg-white rounded-[10px] 2xl:rounded-[15px] border border-[#E3E9EF] overflow-hidden !no-underline flex items-center justify-between transition-colors duration-300";
                          return (
                            <div
                              key={`${item?.title}-${index}`}
                              className={`${rowClassName} ${item?.link ? "hover:bg-(--basecolor2)/10 hover:border-(--basecolor)" : ""}`}
                            >
                              {/* the programme link is stretched over the row, so the Apply link can sit beside it instead of inside it */}
                              {item?.link ? (
                                <Link
                                  href={item.link}
                                  className="!text-[#212121] !no-underline after:absolute after:inset-0"
                                >
                                  {item?.title}
                                </Link>
                              ) : (
                                <span>{item?.title}</span>
                              )}
                              <a
                                href={applyLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative z-10 shrink-0 inline-flex items-center justify-center whitespace-nowrap px-3 py-1.5 2xl:px-4 2xl:py-2 3xl:px-5 3xl:py-2.5 rounded-full border border-[#4A5565]/30 bg-white text-xs 2xl:text-[15px] 3xl:text-lg leading-[1.1] font-medium text-[#4A5565] !no-underline transition-colors duration-300 hover:bg-linear-to-r hover:from-(--basecolor) hover:to-(--basecolor2) hover:!text-white hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A5565]"
                              >
                                {withLineBreaks(applyLabel)}
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
