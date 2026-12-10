"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { Text } from "@/components/ui/text";
import { Heading } from "@/components/ui/heading";
import ExaminationSidebar from "./examination-sidebar";
import { fileLinkProps } from "@/lib/schools/link-props";
import { withLineBreaks } from "@/lib/line-breaks";

// Links per page
const PAGE_SIZE = 15;

// Page numbers to show: always first, last and the current page's neighbours, "…" for gaps
function pageList(page, pageCount) {
  const pages = [];
  for (let p = 1; p <= pageCount; p++) {
    if (p === 1 || p === pageCount || Math.abs(p - page) <= 1) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "…") {
      pages.push("…");
    }
  }
  return pages;
}

function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;

  const btn =
    "min-w-8 h-8 2xl:min-w-10 2xl:h-10 px-2 text-sm 2xl:text-[15px] 3xl:text-lg leading-none font-medium rounded-full border border-black/10 transition-colors duration-300 flex items-center justify-center";

  return (
    <nav
      aria-label="Pagination"
      className="w-full h-auto py-6.25 lg:py-7.5 2xl:py-10 flex flex-wrap items-center justify-center gap-1.5 2xl:gap-2.5"
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={`${btn} text-[#212121] hover:text-(--basecolor2) disabled:opacity-40 disabled:pointer-events-none`}
      >
        &lsaquo;
      </button>
      {pageList(page, pageCount).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-sm 2xl:text-[15px] 3xl:text-lg text-[#212121]">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={`${btn} ${
              p === page
                ? "text-white border-transparent bg-linear-to-r from-(--basecolor) to-(--basecolor2)"
                : "text-[#212121] hover:text-(--basecolor2)"
            }`}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount}
        aria-label="Next page"
        className={`${btn} text-[#212121] hover:text-(--basecolor2) disabled:opacity-40 disabled:pointer-events-none`}
      >
        &rsaquo;
      </button>
    </nav>
  );
}

export default function ExaminationResult({ data, sidebar }) {
  const results = data?.results || [];
  const pageCount = Math.ceil(results.length / PAGE_SIZE);
  const [page, setPage] = useState(1);
  const contentRef = useRef(null);
  const lenis = useLenis();

  const start = (page - 1) * PAGE_SIZE;
  const items = results.slice(start, start + PAGE_SIZE);

  const changePage = (next) => {
    if (next < 1 || next > pageCount || next === page) return;
    setPage(next);
    // bring the top of the list back into view
    const el = contentRef.current;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -120 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="w-full h-auto py-[20px_40px] sm:py-[30px_50px] lg:py-[60px_70px] 2xl:py-[70px_90px] 3xl:py-[90px_130px] block relative z-0">
      <div className="container">
        <div className="[--width:100%] lg:[--width:210px] 2xl:[--width:270px] 3xl:[--width:330px] w-full h-auto flex flex-wrap">
          <ExaminationSidebar data={sidebar} />
          <div
            ref={contentRef}
            className="w-full lg:w-[calc(100%-var(--width))] lg:pl-3.75 2xl:pl-5 3xl:pl-7.5"
          >
            <div className="w-full h-auto p-[20px_20px_0px_20px] sm:p-[30px_30px_0px_30px] 2xl:p-[40px_40px_0px_40px] 3xl:p-[50px_50px_0px_50px] border border-black/10 rounded-[10px] sm:rounded-[13px] 2xl:rounded-[20px] overflow-hidden">
              <div className="w-full h-auto mb-6.25 lg:mb-7.5 2xl:mb-10 3xl:mb-12.5 space-y-3.75 lg:space-y-3.75 3xl:space-y-7.5">
                <Heading as="h2">{data?.title}</Heading>
                <Text>{data?.description}</Text>
              </div>
              <div className="w-full h-auto block">
                {items.map((item) => (
                  <div
                    key={item?.id}
                    className={`w-full h-auto border-b border-black/10 first:[&_a]:pt-0 block${pageCount > 1 ? "" : " last:border-b-0"}`}
                  >
                    <Link
                      href={item?.url || "#"}
                      {...fileLinkProps()}
                      className="text-sm 2xl:text-[15px] 3xl:text-lg leading-[1.2] font-medium text-[#212121] py-2.5 sm:py-3.75 2xl:py-5 gap-1.5 2xl:gap-2.5 transition-colors duration-300 hover:text-(--basecolor2) flex relative z-0 before:content-[''] before:size-2.75 2xl:before:size-3.75 before:shrink-0 before:border-[1.5px] before:border-transparent before:[background:linear-gradient(white,white)_padding-box,linear-gradient(to_right,#DC2626,#F97316)_border-box] before:rounded-full before:translate-y-[1.5px] 3xl:before:translate-y-0.5 before:inline-block"
                    >
                      {withLineBreaks(item?.label)}
                      {item?.isNew && (
                        <span className="text-sm 2xl:text-[15px] 3xl:text-lg leading-[1.1] font-semibold bg-linear-to-r from-(--basecolor) to-(--basecolor2) bg-clip-text text-transparent w-fit">
                          New
                        </span>
                      )}
                    </Link>
                  </div>
                ))}
                <Pagination page={page} pageCount={pageCount} onChange={changePage} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
