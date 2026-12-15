"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../theme-toggle";
import { Fragment, useEffect, useLayoutEffect, useState, useRef } from "react"; // CHANGED: added useLayoutEffect
import { createPortal } from "react-dom"; // ADDED
import { useLenis } from "lenis/react";
import { Home, ChevronRight, ChevronDown, X, User, LogOut, DivideCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { withLineBreaks } from "@/lib/line-breaks";
import {
  GoogleTranslateLoader,
  LanguageTranslator,
} from "./language-translator";

// ADDED: flyout items shown to the right of "Pro-Vice Chancellor" (replace labels/urls)
const proViceChancellorSubMenu = [
  { id: 1, url: "#!", label: "Prof. R Janardhan" },
  { id: 2, url: "#!", label: "Dr. Prakash S" },
];

// ADDED: on the 404 page (which carries data-not-found) the header gets a brand gradient background.
// Menu text stays white. Change the from/to colors here to adjust the gradient.
const NOT_FOUND_HEADER_GRADIENT =
  "[body:has([data-not-found])_&]:bg-linear-to-r [body:has([data-not-found])_&]:from-(--basecolor)/80 [body:has([data-not-found])_&]:to-(--basecolor2)/80";

// ADDED: max height of the mega menu panel = screen height minus the header (top bar + logo row + menu row).
// Taller lists scroll inside the panel. Increase the px values if the panel touches the bottom of the screen.
const MEGA_MENU_MAX_HEIGHT =
  "max-h-[calc(100vh-200px)] 2xl:max-h-[calc(100vh-230px)] 3xl:max-h-[calc(100vh-260px)]";

// ADDED: minimum gap (px) kept between the mega menu panel and the screen edges
const MEGA_MENU_EDGE_GAP = 16;

const local_data = {
  // topBar: {
  //   topBarButtons: [
  //     {
  //       id: 1,
  //       url: "#!",
  //       label: "CDSIMER",
  //     },
  //     {
  //       id: 2,
  //       url: "#!",
  //       label: "DSU Online",
  //     },
  //   ],
  //   topBarLinkIcons: [
  //     {
  //       id: 1,
  //       url: "#!",
  //       label: "Virtual Tour",
  //       isExternal: false,
  //     },
  //     {
  //       id: 2,
  //       url: "#!",
  //       label: "E-Brochure",
  //       isExternal: false,
  //     },
  //   ],
  // },
  // logo: {
  //   mainlogo: {
  //     link: "/",
  //     url: "/images/dsu-logo.svg",
  //     alt: "DSU Logo",
  //   },
  //   alternativelogo: {
  //     link: "/",
  //     url: "/images/header-logo-2.svg",
  //     alt: "DSU Logo",
  //   },
  //   logoText: "India's AI-First <br> University",
  // },
  // actionLinks: [
  //   {
  //     id: 1,
  //     url: "#!",
  //     label: "NVIDIA's AI Architecture",
  //   },
  //   {
  //     id: 2,
  //     url: "#!",
  //     label: "AI-First @ DSU",
  //   },
  //   {
  //     id: 3,
  //     url: "#!",
  //     label: "Centres of Excellence",
  //   },
  // ],
  navigationLinks: [
    {
      id: 1,
      url: "#!",
      label: "Why DSU?",
      children: [
        {
          id: 1,
          url: "#!",
          label: "About DSU",
          children: [
            {
              id: 1,
              url: "#!",
              label: "Chancellor",
            },
            {
              id: 2,
              url: "#!",
              label: "Pro Chancellor",
            },
            {
              id: 3,
              url: "#!",
              label: "Vice Chancellor",
            },
            {
              id: 4,
              url: "#!",
              label: "Pro-Vice Chancellor",
              subMenu: proViceChancellorSubMenu, // ADDED
            },
            {
              id: 5,
              url: "#!",
              label: "Registrar",
            },
            {
              id: 6,
              url: "#!",
              label: "COE",
            },
            {
              id: 7,
              url: "#!",
              label: "Finance Officer",
            },
          ],
        },
        {
          id: 2,
          url: "#!",
          label: "Leadership",
          children: [
            {
              id: 1,
              url: "#!",
              label: "Chancellor",
            },
            {
              id: 2,
              url: "#!",
              label: "Pro Chancellor",
            },
            {
              id: 3,
              url: "#!",
              label: "Vice Chancellor",
            },
            {
              id: 4,
              url: "#!",
              label: "Pro-Vice Chancellor",
              subMenu: proViceChancellorSubMenu, // ADDED
            },
            {
              id: 5,
              url: "#!",
              label: "Registrar",
            },
            {
              id: 6,
              url: "#!",
              label: "COE",
            },
            {
              id: 7,
              url: "#!",
              label: "Finance Officer",
            },
          ],
        },
        {
          id: 3,
          url: "#!",
          label: "Governance",
          children: [
            {
              id: 1,
              url: "#!",
              label: "Governance-1",
            },
            {
              id: 2,
              url: "#!",
              label: "Governance-2",
            },
          ],
        },
        {
          id: 4,
          url: "#!",
          label: "Recognition and Rankings",
          children: [
            {
              id: 1,
              url: "#!",
              label: "Recognition & Rankings-1",
            },
            {
              id: 2,
              url: "#!",
              label: "Recognition & Rankings-2",
            },
          ],
        },
        {
          id: 5,
          url: "#!",
          label: "Excellence & Quality Assurance",
          children: [
            {
              id: 1,
              label: "IQAC",
              children: [
                {
                  id: 1,
                  url: "/why-us/IQAC",
                  label: "IQAC",
                },
                {
                  id: 2,
                  url: "#!",
                  label: "IQAC Committee",
                },
                {
                  id: 3,
                  url: "/why-us/IQAC-activities",
                  label: "IQAC Activities",
                },
                {
                  id: 4,
                  url: "#!",
                  label: "IQAC Composition",
                },
              ],
            },
            {
              id: 2,
              label: "Feedback",
              children: [
                {
                  id: 1,
                  url: "#!",
                  label: "Student Feedback",
                },
                {
                  id: 2,
                  url: "#!",
                  label: "Faculty Feedback",
                },
                {
                  id: 3,
                  url: "#!",
                  label: "Alumni Feedback",
                },
                {
                  id: 4,
                  url: "#!",
                  label: "Employer Feedback",
                },
                {
                  id: 5,
                  url: "#!",
                  label: "Stakeholder Feedback",
                },
                {
                  id: 6,
                  url: "#!",
                  label: "Feedback Analysis",
                },
                {
                  id: 7,
                  url: "#!",
                  label: "Action Taken Reports",
                },
              ],
            },
            {
              id: 3,
              label: "Quality Process",
              children: [
                {
                  id: 1,
                  url: "#!",
                  label: "Academic Audit",
                },
                {
                  id: 2,
                  url: "#!",
                  label: "Administrative Audit",
                },
                {
                  id: 3,
                  url: "#!",
                  label: "Best Practices",
                },
                {
                  id: 4,
                  url: "#!",
                  label: "Institutional Distinctiveness",
                },
              ],
            },
            {
              id: 4,
              label: "AQAR",
              children: [
                {
                  id: 1,
                  url: "#!",
                  label: "AQAR Reports",
                },
                {
                  id: 2,
                  url: "#!",
                  label: "Quality Initiatives",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 2,
      url: "#!",
      label: "AI-Enabled Academics",
      children: [
        {
          id: 1,
          url: "#!",
          label: "Undergraduate",
          children: [
            { id: 1, url: "#!", label: "B.Tech Programs" },
            { id: 2, url: "#!", label: "B.Sc AI & Data Science" },
            { id: 3, url: "#!", label: "B.Des Interaction Design" },
            { id: 4, url: "#!", label: "BBA Technology Management" },
          ],
        },
        {
          id: 2,
          url: "#!",
          label: "Postgraduate",
          children: [
            { id: 1, url: "#!", label: "M.Tech Artificial Intelligence" },
            { id: 2, url: "#!", label: "M.Sc Data Science" },
            { id: 3, url: "#!", label: "MBA AI & Analytics" },
          ],
        },
        {
          id: 3,
          url: "#!",
          label: "Doctoral",
          children: [
            { id: 1, url: "#!", label: "PhD Programmes" },
            { id: 2, url: "#!", label: "Integrated PhD" },
            { id: 3, url: "#!", label: "Research Fellowships" },
          ],
        },
        {
          id: 4,
          url: "#!",
          label: "AI Curriculum",
          children: [
            { id: 1, url: "#!", label: "AI + Domain Majors" },
            { id: 2, url: "#!", label: "Interdisciplinary Learning" },
            { id: 3, url: "#!", label: "Industry Certifications" },
            { id: 4, url: "#!", label: "Capstone Projects" },
          ],
        },
      ],
    },
    {
      id: 3,
      url: "#!",
      label: "Research & Innovation",
    },
    {
      id: 4,
      url: "#!",
      label: "Industry Collaborations",
    },
    {
      id: 5,
      url: "#!",
      label: "Placements",
      children: [
        {
          id: 1,
          url: "#!",
          label: "Undergraduate Admissions",
        },
        {
          id: 2,
          url: "#!",
          label: "Undergraduate Admissions",
        },
      ],
    },
    {
      id: 6,
      url: "#!",
      label: "Admissions",
      children: [
        {
          id: 1,
          url: "#!",
          label: "Undergraduate Admissions",
          children: [
            { id: 1, url: "#!", label: "Eligibility" },
            { id: 2, url: "#!", label: "Application Process" },
            { id: 3, url: "#!", label: "Entrance Exams" },
            { id: 4, url: "#!", label: "Fee Structure" },
          ],
        },
        {
          id: 2,
          url: "#!",
          label: "Postgraduate Admissions",
          children: [
            { id: 1, url: "#!", label: "Eligibility" },
            { id: 2, url: "#!", label: "Application Process" },
            { id: 3, url: "#!", label: "Entrance Exams" },
            { id: 4, url: "#!", label: "Scholarships" },
          ],
        },
        {
          id: 3,
          url: "#!",
          label: "International Admissions",
          children: [
            { id: 1, url: "#!", label: "Eligibility" },
            { id: 2, url: "#!", label: "Application Process" },
            { id: 3, url: "#!", label: "Visa Support" },
            { id: 4, url: "#!", label: "Fee Structure" },
          ],
        },
        {
          id: 4,
          url: "#!",
          label: "Scholarships",
          children: [
            { id: 1, url: "#!", label: "Merit Scholarships" },
            { id: 2, url: "#!", label: "Need-Based Aid" },
            { id: 3, url: "#!", label: "Sports Quota" },
          ],
        },
      ],
    },
    {
      id: 7,
      url: "#!",
      label: "International Relations",
    },
    {
      id: 8,
      url: "#!",
      label: "Locate Us",
    },
  ],
};

const TOP_BAR_ICONS = [
  { src: "/images/header-360-icon.svg", alt: "Virtual Tour" },
  { src: "/images/header-brochure-icon.svg", alt: "E-Brochure" },
  { src: "/images/header-coffee-table-icon.svg", alt: "Coffee Table" },
];

const MOBILE_TOP_BAR_ICONS = [
  "/images/header-360-icon-black.svg",
  "/images/header-brochure-icon-black.svg",
  "/images/header-coffee-table-icon-black.svg",
];

export default function Header({ data = local_data }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpenPath, setMobileOpenPath] = useState([]);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const mobileSearchInputRef = useRef(null);
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  // Enter in a search box -> /search?q=<keyword>; an empty box keeps focus instead
  const goToSearch = (event, query, inputRef) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) {
      inputRef.current?.focus();
      return;
    }
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };
  const submitSearch = (event) =>
    goToSearch(event, searchQuery, searchInputRef);
  const submitMobileSearch = (event) =>
    goToSearch(event, mobileSearchQuery, mobileSearchInputRef);
  // Focus the box once the panel has become visible (it is `invisible` until this render is painted)
  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = setTimeout(() => searchInputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, [isSearchOpen]);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [activeChildId, setActiveChildId] = useState(null);
  const closeMenuTimer = useRef(null);
  const openMenu = (id) => {
    clearTimeout(closeMenuTimer.current);
    setOpenMenuId(id);
  };
  const scheduleCloseMenu = () => {
    clearTimeout(closeMenuTimer.current);
    closeMenuTimer.current = setTimeout(() => setOpenMenuId(null), 180);
  };
  const keepMenuOpen = () => clearTimeout(closeMenuTimer.current);
  useEffect(() => {
    return () => clearTimeout(closeMenuTimer.current);
  }, []);
  // Close the desktop dropdown after a link navigates (the pointer is still over it, so no mouseleave fires).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpenMenuId(null);
    setActiveChildId(null);
  }
  // Lock page scroll while a desktop dropdown is open so wheel scrolling doesn't hide the header and close it.
  const lenis = useLenis();
  useEffect(() => {
    if (!openMenuId) return undefined;
    lenis?.stop();
    return () => lenis?.start();
  }, [openMenuId, lenis]);
  useEffect(() => {
    document.body.classList.toggle("header-visible", isHeaderVisible);

    return () => {
      document.body.classList.remove("header-visible");
    };
  }, [isHeaderVisible]);
  useEffect(() => {
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      window.requestAnimationFrame(() => {
        const currentScrollY = Math.max(0, window.scrollY);
        setIsScrolled(currentScrollY > 10);

        if (currentScrollY <= 10) {
          setIsHeaderVisible(true);
        } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
          setIsHeaderVisible(false);
          setOpenMenuId(null);
        } else if (currentScrollY < lastScrollY) {
          setIsHeaderVisible(true);
        }

        lastScrollY = currentScrollY;
        ticking = false;
      });
      ticking = true;
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  useEffect(() => {
    if (!isSearchOpen) return;
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    const handleScrollClose = () => {
      setIsSearchOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScrollClose, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScrollClose);
    };
  }, [isSearchOpen]);
  const isMobile = useIsMobile();
  // Language translator: switched on/off in the CMS (Header > Enable Translator)
  const showTranslator = Boolean(data?.translator?.enabled);
  const TopHeaderTextStyle =
    // max-[1169px]:after:* = invisible 48px-tall touch target on mobile
    "text-[11px] sm:text-[12px] 2xl:text-[14px] 3xl:text-[16px] leading-[1.1] font-medium text-white w-auto h-auto px-[5px] sm:px-[10px] min-[1170px]:px-[15px] 2xl:px-5 border-r border-white/20 gap-[5px] min-[1170px]:gap-2.5 flex items-center max-[1169px]:relative max-[1169px]:after:absolute max-[1169px]:after:inset-x-0 max-[1169px]:after:-inset-y-3.5 max-[1169px]:after:content-['']";
  return (
    <>
    <header
      className={cn(
        "w-full h-auto block transition-all duration-800 fixed z-20 min-[1170px]:z-[9999] inset-[0_0_auto_0]",
        isHeaderVisible ? "translate-y-0" : "-translate-y-full",
        isScrolled
          ? [
            "bg-black/70 backdrop-blur-xl transition-all duration-800 shadow-md",
          ]
          : isHome
            ? [
              "bg-black/50 xl:bg-linear-to-r",
              "from-(--basecolor)/10",
              "to-(--basecolor2)/10",
            ]
            : ["backdrop-blur-md shadow-md border-b border-white/10"],
        NOT_FOUND_HEADER_GRADIENT,
      )}
    >
      <div className={cn("w-full h-11.25 min-[1170px]:h-8.5 2xl:h-9.75 3xl:h-11 bg-linear-to-r from-[#450A03] via-[#7F1D1D] to-[#B91C1C] block transition-all", isScrolled && "min-[1170px]:h-auto min-[1170px]:py-1.5")}>
        {/* CHANGED: justify-between on mobile (tagline left, links right), justify-end on desktop */}
        <div className="container h-full flex items-center justify-between min-[1170px]:justify-end">
          {/* CHANGED (mobile only): "India's AI-First University" tagline shown in the top bar */}
          <div className="flex items-center">
            <div
              className=" shrink-0 pr-2 text-[11px] sm:text-[10px] leading-[1.2] font-medium text-white text-center sm:hidden"
              dangerouslySetInnerHTML={{
                __html: data?.logo?.logoText,
              }}
            />
            {/* CDSIMER and DSU Online are hidden on small screens (they live in the hamburger menu). */}
            <div className="w-auto h-auto gap-1.25 sm:gap-1.75 2xl:gap-2.5 flex">
              {data?.topBar?.topBarButtons?.map((item) => (
                <div key={item?.id} className="w-auto h-auto">
                  <Link
                    href={item?.url || "#"}
                    aria-label={item?.label}
                    {...(item?.isExternal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="text-[10px] sm:text-xs 2xl:text-sm 3xl:text-base leading-[1.1] font-medium text-center text-white w-auto h-full min-[1170px]:h-auto p-[6px_4px] sm:p-2.5 max-[1169px]:relative max-[1169px]:after:absolute max-[1169px]:after:inset-x-0 max-[1169px]:after:-inset-y-1 max-[1169px]:after:content-[''] sm:p-[5px_20px] 3xl:p-[5px_30px] bg-linear-to-r from-(--basecolor) to-(--basecolor2) rounded-[3px] 2xl:rounded-[5px] flex items-center justify-center transition-colors duration-500 hover:from-(--basecolor2) hover:to-(--basecolor)"
                  >
                    {withLineBreaks(item?.label)}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="w-auto h-auto min-[1170px]:gap-2.5 3xl:gap-2.5 flex items-center ">
            {data?.topBar?.topBarLinkIcons?.map((item, index) => (
              <div key={item?.id} className="w-auto h-auto max-sm:hidden">
                <Link
                  href={item?.url || "#"}
                  aria-label={item?.label}
                  {...(item?.isExternal && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className={cn(
                    "transition-opacity duration-300 hover:opacity-70",
                    TopHeaderTextStyle,
                  )}
                >
                  <span className="w-[calc(100%-10px)] sm:w-[calc(100%-15px)] whitespace-nowrap">
                    {withLineBreaks(item?.label)}
                  </span>
                  {TOP_BAR_ICONS[index] && (
                    <span className="w-2.5 sm:w-3.75 3xl:w-5 h-auto aspect-square overflow-hidden flex items-center justify-center">
                      <Image
                        src={TOP_BAR_ICONS[index].src}
                        alt={TOP_BAR_ICONS[index].alt}
                        width={20}
                        height={20}
                        className="w-full h-full object-contain"
                      />
                    </span>
                  )}
                </Link>
              </div>
            ))}
            <LoginButton
              button={data?.topBar?.loginButton}
              className={TopHeaderTextStyle}
              iconSrc="/images/header-login.svg"
              iconClassName="w-4 sm:w-3.75 3xl:w-5 h-auto aspect-square overflow-hidden flex items-center justify-center mx-1"
            />
            {showTranslator && (
              <div className="w-auto h-auto max-sm:hidden">
                <LanguageTranslator
                  className={cn(TopHeaderTextStyle, "transition-opacity duration-300 hover:opacity-70")}
                />
              </div>
            )}
            {/* <div className="w-auto h-auto px-1.25 sm:px-2.5 2xl:px-2.5 border-r border-white/20">
              <Select className="w-full h-auto">
                <SelectTrigger
                  className={cn(
                    TopHeaderTextStyle,
                    "w-full !h-auto !p-0 border-0 gap-1.25 [&>svg]:text-bold [&>svg]:text-white max-[1169px]:[&>svg]:translate-y-[-1px]",
                  )}
                >
                  <SelectValue
                    className={
                      "sm:text-xs 2xl:text-sm 3xl:text-base leading-[1.1] font-medium text-white"
                    }
                    placeholder="EN"
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="Tamil">Tamil</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Malayalam">Malayalam</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div> */}
            <div className="w-auto h-auto flex">
              <ThemeToggle />
            </div>
            {isScrolled && (
              <ApplyButtons
                buttons={data?.applyButtons}
                variant="desktop"
                className="max-[1169px]:hidden ml-2.5   [--nw:66px] [--nh:12px] 2xl:[--nw:76px] 2xl:[--nh:13px] 3xl:[--nw:86px] 3xl:[--nh:15px] pt-[calc(var(--nh)*0.75)] [&_a]:text-[11px] [&_a]:2xl:text-xs [&_a]:3xl:text-sm [&_a]:px-3 [&>div:last-child]:!top-0 [&>div:last-child]:text-[9px] [&>div:last-child]:2xl:text-[10.5px] [&>div:last-child]:3xl:text-xs shadow-[0_0_0_1px_rgba(255,255,255,0.25)] rounded-[3px] min-w-[170px]"
              />
            )}
          </div>
        </div>
      </div>
      {/* MIDDLE SECTION (logos / action links / apply buttons / mobile hamburger).
          Desktop: collapses smoothly when the header becomes sticky (isScrolled).
          Mobile: logos on the left, hamburger on the right. */}
      <div
        className={cn(
          "w-full h-auto max-[1169px]:py-[15px_20px] min-[1170px]:border-b border-white/10",
          // desktop only: animate the collapse with grid rows instead of display:none
          "min-[1170px]:grid min-[1170px]:transition-[grid-template-rows] min-[1170px]:duration-300 min-[1170px]:ease-out",
          isScrolled
            ? "min-[1170px]:grid-rows-[0fr] min-[1170px]:border-b-0"
            : "min-[1170px]:grid-rows-[1fr]",
        )}
      >
        <div
          className={cn(
            "min-[1170px]:min-h-0 min-[1170px]:overflow-hidden transition-opacity duration-300",
            isScrolled ? "min-[1170px]:opacity-0" : "min-[1170px]:opacity-100",
          )}
        >
          <div className="container">
            {/* CHANGED: no wrapping on mobile, so the hamburger stays on the same row as the logos */}
            <div className="w-full h-auto min-[1170px]:py-3.75 2xl:py-5 flex max-[1169px]:flex-nowrap min-[1170px]:flex-wrap items-center justify-between max-[1169px]:gap-2">
              {/* CHANGED: allowed to shrink on mobile */}
              <div className="w-auto min-[1170px]:w-[38%] max-[1169px]:flex-1 max-[1169px]:min-w-0">
                {/* CHANGED: tighter spacing on mobile, and no divider after the last visible logo (tagline is hidden on mobile) */}
                <div className="w-full h-auto gap-3 -mx-3.75 2xl:-mx-5 3xl:-mx-6.25 max-[1169px]:-mx-2 [&>div]:px-3.75 2xl:[&>div]:px-5 3xl:[&>div]:px-6.25 max-[1169px]:[&>div]:px-2 [&>div]:border-r [&>div]:border-white/10 [&>div:last-child]:border-0 max-[1169px]:[&>div]:border-r-0! flex items-center">
                  {data?.logo?.mainlogo?.url && (
                    <div className="w-auto h-auto">
                      <Link
                        href={data?.logo?.mainlogo?.link || "/"}
                        {...(data?.logo?.mainlogo?.isExternal && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        aria-label={data?.logo?.mainlogo?.alternativeTxt}
                        className="w-40 sm:w-45  2xl:w-47.5 3xl:w-60 h-auto aspect-240/80 overflow-hidden flex items-center justify-center transition-transform duration-300 hover:scale-105"
                      >
                        {data?.logo?.mainlogo?.url && (
                          <Image
                            src={data?.logo?.mainlogo?.url}
                            alt={
                              data?.logo?.mainlogo?.alternativeTxt ||
                              data?.logo?.mainlogo?.alt ||
                              "Logo"
                            }
                            width={240}
                            height={80}
                            className="w-full h-full object-contain"
                          />
                        )}
                      </Link>
                    </div>
                  )}

                  {data?.logo?.alternativelogo?.url && (
                    <div className="w-auto h-auto">
                      <div
                        href={data?.logo?.alternativelogo?.link || "/"}
                        {...(data?.logo?.alternativelogo?.isExternal && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        aria-label={data?.logo?.alternativelogo?.alternativeTxt}
                        className="w-18 sm:w-22 2xl:w-22.5 3xl:w-27.5 h-auto aspect-110/50 overflow-hidden flex items-center justify-center"
                      >
                        <Image
                          src={data?.logo?.alternativelogo?.url}
                          alt={
                            data?.logo?.alternativelogo?.alternativeTxt ||
                            "Logo"
                          }
                          width={110}
                          height={50}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  )}
                  {/* The tagline moves to the top bar on small screens. */}
                  <div className="w-auto h-auto min-[1170px]:m-auto max-sm:hidden">
                    <div
                      className="max-sm:text-[9px] text-[14px] 2xl:text-[15px] 3xl:text-lg leading-[1.3] font-normal text-center text-white min-w-[ 65px] md:min-w-[130px]"
                      dangerouslySetInnerHTML={{
                        __html: data?.logo?.logoText,
                      }}
                    />
                  </div>
                </div>
              </div>
              {/* CHANGED: w-auto + shrink-0 on mobile so the hamburger always stays visible on the right, opposite the logos */}
              <div className="w-auto min-[1170px]:w-[55%] max-[1169px]:shrink-0">
                <div className="w-full h-auto -mx-[2.5px] flex min-[1170px]:justify-end">
                  {data?.actionLinks?.map((item, index) => (
                    <div
                      key={index}
                      // Action pills are inside the hamburger menu below 1280px.
                      className="w-auto h-auto px-[2.5px] max-[1169px]:hidden"
                    >
                      <Link
                        href={item?.url || "#"}
                        aria-label={item?.label}
                        className="text-[9px] sm:text-[11px] 2xl:text-sm 3xl:text-lg leading-[1.1] font-bold text-center !text-white w-auto h-full min-[1170px]:h-10 3xl:h-12.5 p-1.25 sm:p-2.5 2xl:p-3.75 3xl:p-[15px] border border-[#D1D5DC80]/50 rounded-[3px] 2xl:rounded-[5px] overflow-hidden flex items-center justify-center transition-colors duration-500 hover:bg-linear-to-r hover:from-(--basecolor) hover:to-(--basecolor2) hover:border-(--basecolor2)"
                      >
                        {withLineBreaks(item?.label)}
                      </Link>
                    </div>
                  ))}
                  {/* Apply buttons are inside the hamburger menu below 1280px. */}
                  <ApplyButtons
                    buttons={data?.applyButtons}
                    variant="desktop"
                    className="max-[1169px]:hidden"
                  />
                  {/* CHANGED: hamburger is back here (mobile only), on the right side opposite the logos */}
                  <div className="w-auto h-auto pl-0.75 max-[1169px]:flex hidden">
                    <Sheet
                      open={isMobileMenuOpen}
                      onOpenChange={setIsMobileMenuOpen}
                    >
                      <SheetTrigger
                        aria-label="Open menu"
                        className="w-10 h-10 shrink-0 bg-linear-to-r from-(--basecolor) to-(--basecolor2) rounded-[5px] border border-[#D1D5DC80]/50 overflow-hidden flex items-center justify-center"
                      >
                        <div className="w-5 h-3.5 flex flex-col items-end justify-between">
                          <span className="w-full h-0.5 rounded-full bg-white block"></span>
                          <span className="w-3 h-0.5 rounded-full bg-white block"></span>
                          <span className="w-full h-0.5 rounded-full bg-white block"></span>
                        </div>
                      </SheetTrigger>
                      <SheetContent
                        onClick={(event) => {
                          if (
                            event.target instanceof Element &&
                            event.target.closest("a")
                          ) {
                            setIsMobileMenuOpen(false);
                          }
                        }}
                        className="!w-full !max-w-full h-full max-h-screen bg-[#fff7eb] dark:bg-[#18181b] p-0 border-0 flex flex-col overflow-hidden [&>button]:hidden z-[100]"
                      >
                        {/* STICKY TOP HEADER SECTION */}
                        <div className="w-full shrink-0 bg-[#fff7eb] dark:bg-[#18181b]">
                          {/* Top Red-Orange Banner Bar */}
                          <div className="w-full bg-linear-to-r from-(--basecolor) to-(--basecolor2) px-3 py-2.5 flex items-center justify-between text-white shrink-0">
                            <div className="flex items-center gap-2 min-w-0">
                              {data?.logo?.mainlogo?.url && (
                                <Link
                                  href={data?.logo?.mainlogo?.link || "/"}
                                  {...(data?.logo?.mainlogo?.isExternal && {
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                  })}
                                  aria-label={data?.logo?.mainlogo?.alternativeTxt}
                                  className="w-30 flex items-center gap-1.5 shrink-0"
                                >
                                  <Image
                                    src={data?.logo?.mainlogo?.url}
                                    alt={
                                      data?.logo?.mainlogo?.alternativeTxt ||
                                      data?.logo?.mainlogo?.alt ||
                                      "Logo"
                                    }
                                    width={120}
                                    height={40}
                                    className="size-full object-contain"
                                  />
                                </Link>
                              )}
                              {data?.logo?.alternativelogo?.url && (
                                <>
                                  <div className="h-6 w-[1px] bg-white/30 shrink-0" />
                                  <Link
                                    href={data?.logo?.alternativelogo?.link || "/"}
                                    {...(data?.logo?.alternativelogo
                                      ?.isExternal && {
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                    })}
                                    aria-label={
                                      data?.logo?.alternativelogo?.alternativeTxt
                                    }
                                    className="w-15 flex items-center shrink-0"
                                  >
                                    <Image
                                      src={data?.logo?.alternativelogo?.url}
                                      alt={
                                        data?.logo?.alternativelogo
                                          ?.alternativeTxt || "Logo"
                                      }
                                      width={60}
                                      height={27}
                                      className="size-full object-contain"
                                    />
                                  </Link>
                                </>
                              )}
                              {data?.logo?.logoText && (
                                <>
                                  <div className="h-6 w-[1px] bg-white/30 shrink-0" />
                                  <div
                                    className="text-[9.5px] leading-tight font-medium opacity-95 shrink-0"
                                    dangerouslySetInnerHTML={{
                                      __html: data?.logo?.logoText,
                                    }}
                                  />
                                </>
                              )}
                            </div>
                            <SheetClose className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors text-white shrink-0 ml-1">
                              <X size={18} />
                            </SheetClose>
                          </div>

                          {/* Utility Bar */}
                          {/* CHANGED: py-2 -> py-1.5, text-[11px] -> text-[10px] */}
                          <div className="w-full bg-[#FFF4E8] dark:bg-[#232427] border-b border-black/8 dark:border-white/0 px-3 py-1.5 flex items-center justify-between text-[10px] font-medium text-[#333] dark:text-white/90 overflow-x-auto">
                            {/* CHANGED: gap-x-1.5 -> gap-x-1, gap-y-1 -> gap-y-0.5 */}
                            <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 min-w-0 text-black dark:text-white">
                              {data?.topBar?.topBarLinkIcons?.map((item, index) => (
                                <Fragment key={item?.id ?? index}>
                                  {index > 0 && (
                                    <span className="text-black/20 dark:text-white/20">
                                      |
                                    </span>
                                  )}
                                  <Link
                                    href={item?.url || "#"}
                                    {...(item?.isExternal && {
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                    })}
                                    // CHANGED: gap-1 -> gap-0.5
                                    className="flex items-center gap-0.5 hover:text-(--basecolor) whitespace-nowrap"
                                  >
                                    <span className="dark:text-white">
                                      {withLineBreaks(item?.label)}
                                    </span>
                                    {MOBILE_TOP_BAR_ICONS[index] && (
                                      <Image
                                        src={MOBILE_TOP_BAR_ICONS[index]}
                                        alt=""
                                        width={13}
                                        height={13}
                                        className="w-3.5 h-3.5 dark:invert"
                                      />
                                    )}
                                  </Link>
                                </Fragment>
                              ))}
                              {isValidLoginButton(
                                data?.topBar?.loginButton,
                              ) && (
                                  <>
                                    {/* CHANGED: max-sm:hidden so the separator hides together with the login button */}
                                    <span className="text-black/20 dark:text-white/20 max-sm:hidden">
                                      |
                                    </span>
                                    <LoginButton
                                      button={data?.topBar?.loginButton}
                                      className="flex items-center gap-1 hover:text-(--basecolor) cursor-pointer max-sm:hidden"
                                      iconSrc="/images/header-login-black.svg"
                                      iconClassName="w-3.5 h-3.5 flex items-center justify-center dark:invert"
                                    />
                                  </>
                                )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0 ml-2">
                              {showTranslator && (
                                <LanguageTranslator
                                  className="flex items-center gap-1 px-1 text-black dark:text-white hover:text-(--basecolor)"
                                />
                              )}
                              <ThemeToggle iconClassName="max-[1169px]:invert" />
                            </div>
                          </div>

                          {/* Action Links Pills */}
                          {/* CHANGED: pt-2.5 pb-2 -> pt-2 pb-1.5 */}
                          <div className="w-full bg-[#FFFBF7] dark:bg-[#18181b] px-3 pt-2 pb-1.5 flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar">
                            {data?.actionLinks?.map((item, index) => (
                              <Link
                                key={index}
                                href={item?.url || "#"}
                                className="px-3 py-2 rounded-[3px] border text-center flex-grow-1  border-[#ea580c] dark:border-[#ea580c] text-xs font-bold text-black dark:text-white shrink-0 hover:bg-(--basecolor)/10 transition-colors"
                              >
                                {withLineBreaks(item?.label)}
                              </Link>
                            ))}
                          </div>

                          {/* Main Buttons (CDSIMER, DSU Online) */}
                          {/* CHANGED: row is full width (removed justify-end), padding reduced */}
                          <div className="w-full px-3 pb-2 pt-0 flex items-center gap-2">
                            {/* CHANGED: w-full and gap-1.5 so the two buttons share the row */}
                            <div className="w-full flex items-center gap-1.5">
                              {data?.topBar?.topBarButtons?.map((item, index) => (
                                <Link
                                  key={item?.id ?? index}
                                  href={item?.url || "#"}
                                  {...(item?.isExternal && {
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                  })}
                                  // CHANGED: flex-1 h-10 (was h-11.25 ... shrink-0)
                                  className="flex-1 h-10 px-3 bg-linear-to-r from-(--basecolor) to-(--basecolor2) text-white text-xs font-bold rounded-[2px] flex items-center justify-center shadow-xs hover:opacity-90"
                                >
                                  {withLineBreaks(item?.label)}
                                </Link>
                              ))}
                            </div>
                          </div>

                          {/* Search */}
                          {/* CHANGED: mx-2.5 mb-3 -> mx-3 mb-2 */}
                          <form
                            role="search"
                            action="/search"
                            onSubmit={submitMobileSearch}
                            className="relative mx-3 mb-2"
                          >
                            <input
                              ref={mobileSearchInputRef}
                              type="search"
                              name="q"
                              value={mobileSearchQuery}
                              onChange={(e) =>
                                setMobileSearchQuery(e.target.value)
                              }
                              placeholder="Search..."
                              aria-label="Search the site"
                              autoComplete="off"
                              enterKeyHint="search"
                              maxLength={100}
                              // CHANGED: h-11 -> h-10
                              className="w-full h-10 pl-4 pr-11 text-sm text-black dark:text-white bg-white dark:bg-white/5 border border-black/15 dark:border-white/15 rounded-[3px] outline-none placeholder:text-black/40 dark:placeholder:text-white/40 focus:border-(--basecolor2) transition-colors"
                            />
                            <button
                              type="submit"
                              aria-label="Submit search"
                              className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center"
                            >
                              <Image
                                src="/images/header-search-icon.svg"
                                alt=""
                                width={16}
                                height={16}
                                className="w-4 h-4 object-contain invert dark:invert-0"
                              />
                            </button>
                          </form>
                        </div>
                        {/* SCROLLABLE NAVIGATION MENU LIST */}
                        <div className="w-full flex-1 overflow-y-auto bg-[#fff7eb] dark:bg-[#18181b] border-t border-black/8 dark:border-white/0 pb-12">
                          {data?.navigationLinks?.map((item) => (
                            <NavigationMenu
                              key={item?.id}
                              item={item}
                              level={0}
                            />
                          ))}
                        </div>
                        {/* CHANGED (mobile apply button): Apply Here is pinned to the bottom of the menu sheet.
                            The sheet is a flex column, so this footer stays put while the list above scrolls.
                            empty:hidden = no bar at all when the CMS has no apply buttons. */}
                        <div className="w-full shrink-0 px-2.5 py-2.5 flex justify-center bg-[#fff7eb] dark:bg-[#18181b] border-t border-black/8 dark:border-white/10 empty:hidden">
                          <ApplyButtons
                            buttons={data?.applyButtons}
                            variant="mobile"
                            className="w-full ml-0 justify-center"
                          />
                        </div>
                      </SheetContent>
                    </Sheet>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {!isMobile && (
        <div className="container relative">
          <div className="w-full h-auto flex items-center justify-between relative z-0">
            <Link
              href="/"
              aria-label="Home"
              className={cn(
                "p-[15px_10px] xl:p-[15px_20px] 2xl:p-4 3xl:p-5 pl-0 text-white hover:opacity-80 transition-opacity duration-400 -z-1",
                isSearchOpen && "opacity-0",
              )}
            >
              <Home className="size-5" />
            </Link>
            {data?.navigationLinks?.map((item) => (
              <NavigationMenu
                key={item?.id}
                item={item}
                level={0}
                mobileOpenPath={mobileOpenPath}
                setMobileOpenPath={setMobileOpenPath}
                onActivate={() => openMenu(item?.id)}
                onDeactivate={scheduleCloseMenu}
                isMenuOpen={openMenuId === item?.id}
                items={data?.navigationLinks}
                activeChildId={activeChildId}
                setActiveChildId={setActiveChildId}
                keepMenuOpen={keepMenuOpen}
                scheduleCloseMenu={scheduleCloseMenu}
                className={cn(
                  "w-auto h-auto lg:p-[15px_10px] xl:p-[15px_20px] 2xl:p-4 3xl:p-5 first:pl-0 last:pr-0 transition-opacity duration-400 relative hover:before:lg:w-[calc(100%-40px)] hover:before:2xl:w-[calc(100%-50px)] hover:before:3xl:w-[calc(100%-70px)] before:content-[''] before:w-0 sm:before:h-0.5 2xl:before:h-0.75 before:mx-auto before:bg-linear-to-r before:from-(--basecolor) before:to-(--basecolor2) before:transition-all before:duration-400 before:absolute before:z-1 before:inset-[auto_0_0_0]",
                  openMenuId === item?.id
                    ? "z-50 before:lg:w-[calc(100%-40px)] before:2xl:w-[calc(100%-50px)] before:3xl:w-[calc(100%-70px)]"
                    : "z-0",
                  isSearchOpen && "opacity-0",
                )}
              />
            ))}
            <button
              type="button"
              aria-label="Open search"
              aria-expanded={isSearchOpen}
              onClick={() => {
                setOpenMenuId(null);
                setIsSearchOpen(true);
              }}
              className={cn(
                "w-auto h-auto inline shrink-0 p-1 -m-1 transition-opacity duration-400", // p/-m: 24px touch target, no layout change
                isSearchOpen && "opacity-0",
              )}
            >
              <span className="2xl:w-3.75 3xl:w-5 h-auto aspect-square flex items-center justify-center">
                <Image
                  src={"/images/header-search-icon.svg"}
                  alt={"Search"}
                  width={20}
                  height={20}
                  className="w-full h-full object-contain"
                />
              </span>
            </button>
            <div
              ref={searchRef}
              className={cn(
                "w-full h-auto gap-5 flex items-center transition-all duration-500 ease-out absolute z-10 inset-0",
                isSearchOpen
                  ? "opacity-100 visible translate-x-0"
                  : "opacity-0 invisible pointer-events-none translate-x-4 absolute",
              )}
            >
              <form
                role="search"
                action="/search"
                onSubmit={submitSearch}
                className="w-full h-auto relative z-20"
              >
                <input
                  ref={searchInputRef}
                  type="search"
                  name="q"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  aria-label="Search the site"
                  autoComplete="off"
                  maxLength={100}
                  className="w-full h-12.5 px-5 pr-12 text-base text-white bg-white/10 border border-white/20 rounded-[5px] outline-none placeholder:text-white/50 focus:border-(--basecolor2) transition-colors duration-300"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer"
                >
                  <Image
                    src="/images/header-search-icon.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="w-full h-full object-contain"
                  />
                </button>
              </form>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setIsSearchOpen(false)}
                className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors duration-300"
              >
                <span className="relative w-4 h-4">
                  <span className="absolute left-1/2 top-1/2 w-full h-px bg-white -translate-x-1/2 -translate-y-1/2 rotate-45" />
                  <span className="absolute left-1/2 top-1/2 w-full h-px bg-white -translate-x-1/2 -translate-y-1/2 -rotate-45" />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
      {showTranslator && (
        <GoogleTranslateLoader />
      )}
    </header>
    {/* Mobile fixed bottom Apply bar — compact match to hamburger menu footer */}
    <div className="fixed inset-x-0 bottom-0 z-40 min-[1170px]:hidden w-full px-2 py-1.5 flex justify-center bg-[#fff7eb] dark:bg-[#18181b] border-t border-black/8 dark:border-white/10 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] empty:hidden">
      <ApplyButtons
        buttons={data?.applyButtons}
        variant="mobile"
        className="w-full ml-0 justify-center pt-2.5 [&_a]:!h-8 [&_a]:!text-xs [&>div:last-child]:h-4 [&>div:last-child]:px-2.5 [&>div:last-child]:text-[10px]"
      />
    </div>
    </>
  );
}

// Valid = has a label and either a url (plain link) or at least one sub item (dropdown).
function isValidLoginButton(button) {
  if (!button?.label?.trim()) return false;
  if (button?.subItems?.length) return true;
  return Boolean(button?.url?.trim());
}

function LoginButton({ button, className, iconSrc, iconClassName }) {
  if (!isValidLoginButton(button)) return null;

  const content = (
    <>
      <span>{button.label}</span>
      <span className={iconClassName}>
        <Image
          src={iconSrc}
          alt=""
          width={20}
          height={20}
          className="w-full h-full object-contain"
        />
      </span>
    </>
  );

  // Sub buttons present -> dropdown only, the button itself is not a link
  if (button.subItems?.length) {
    return (
      <div className="w-auto h-auto">
        <DropdownMenu>
          <DropdownMenuTrigger
            nativeButton
            render={
              <button
                type="button"
                className={cn(className, "cursor-pointer")}
              />
            }
          >
            {content}
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {button.subItems.map((sub, index) => (
              <DropdownMenuItem
                key={sub?.id ?? index}
                render={
                  <Link
                    href={sub?.url || "#"}
                    {...(sub?.isExternal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  />
                }
              >
                {withLineBreaks(sub?.label)}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return (
    <div className="w-auto h-auto">
      <Link
        href={button.url}
        aria-label={button.label}
        {...(button.isExternal && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        className={cn(
          className,
          "transition-opacity duration-300 hover:opacity-70",
        )}
      >
        {content}
      </Link>
    </div>
  );
}

const isValidButton = (b) => Boolean(b?.label?.trim() && b?.url?.trim());

const externalProps = (b) =>
  b?.isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
// NRI/Foreigners + Others + "Apply Here" badge. Each one only shows with a label and url.
// The header hides desktop apply buttons below 1280px.
// CHANGED (two buttons): the mobile variant now draws NRI/Foreigners and Others as two separate
// gradient buttons with a gap, and "Apply Here" as a small tab centered over the gap.
// The desktop variant is unchanged (one notched gradient bar).
function ApplyButtons({ buttons, variant = "desktop", className }) {
  const { applyHere, nri, others } = buttons || {};
  const showApply = isValidButton(applyHere);
  const showNri = isValidButton(nri);
  const showOthers = isValidButton(others);
  if (!showApply && !showNri && !showOthers) return null;

  const isMobile = variant === "mobile";
  const textSize = isMobile
    ? "text-[15px] sm:text-[11px]"
    : "text-[10px] sm:text-[11px]";

  // CHANGED (two buttons): each mobile button has its own gradient, radius and equal width
  const mobileButtonStyle =
    "h-11.25 rounded-[3px] bg-linear-to-r from-(--basecolor) to-(--basecolor2) font-medium transition-colors duration-500 hover:from-(--basecolor2) hover:to-(--basecolor)";

  // --nw / --nh = width / height of the notch tab, --nf = size of the curved shoulders.
  // mobile variant = the menu sheet (one size). desktop variant = the header row, sized per breakpoint.
  const notchSize = isMobile
    ? "[--nw:76px] [--nh:15px] [--nf:5px]"
    : "[--nw:54px] [--nh:12px] [--nf:4px] sm:[--nw:65px] sm:[--nh:12px] sm:[--nf:5px] 2xl:[--nw:75px] 2xl:[--nh:14px] 3xl:[--nw:85px] 3xl:[--nh:19px] 3xl:[--nf:6px]";

  return (
    <div
      className={cn(
        "group w-auto ml-1.25 rounded-[3px] 2xl:rounded-[5px] flex items-center relative z-0",
        // the gradient lives on the notched layer below, so the notch can be see-through
        "bg-none",
        // CHANGED (two buttons): mobile = two buttons with a gap and room on top for the tab
        isMobile ? "h-auto gap-2 pt-3" : "pt-[calc(var(--nh)*0.6)]",
        notchSize,
        isMobile
          ? ""
          : "min-h-9 sm:min-h-10 min-[1170px]:min-h-0 min-[1170px]:h-10 3xl:h-12.5",
        className,
      )}
    >
      {/* Gradient layer with a transparent notch cut from the top centre.
          The notch has curved shoulders at the top and rounded bottom corners. */}
      <style>{`
        .apply-notch {
          -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 86 15' preserveAspectRatio='none'%3E%3Cpath d='M0 0H86Q81 0 81 5V10Q81 15 76 15H10Q5 15 5 10V5Q5 0 0 0Z'/%3E%3C/svg%3E"), linear-gradient(#000, #000);
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 86 15' preserveAspectRatio='none'%3E%3Cpath d='M0 0H86Q81 0 81 5V10Q81 15 76 15H10Q5 15 5 10V5Q5 0 0 0Z'/%3E%3C/svg%3E"), linear-gradient(#000, #000);
          -webkit-mask-size: calc(var(--nw) + var(--nf) * 2) var(--nh), 100% 100%;
          mask-size: calc(var(--nw) + var(--nf) * 2) var(--nh), 100% 100%;
          -webkit-mask-position: 50% 0, 0 0;
          mask-position: 50% 0, 0 0;
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
      `}</style>
      {/* CHANGED (two buttons): the single notched gradient bar is desktop only */}
      {!isMobile && (
        <span
          aria-hidden="true"
          className="apply-notch pointer-events-none absolute inset-0 -z-10 block rounded-[inherit] bg-linear-to-r from-(--basecolor) to-(--basecolor2) transition-colors duration-500 group-hover:from-(--basecolor2) group-hover:to-(--basecolor)"
        />
      )}

      {showNri && (
        <div className={cn("w-auto h-full", isMobile && "flex-1 h-auto")}>
          <Link
            href={nri.url}
            aria-label={nri.label}
            {...externalProps(nri)}
            className={cn(
              textSize,
              "2xl:text-sm 3xl:text-lg leading-[1.1] font-normal text-white w-full px-1.25 sm:px-2.5 xl:px-3.75 flex items-center justify-center relative z-0",
              isMobile ? mobileButtonStyle : "h-full",
              !isMobile &&
              showOthers &&
              "before:content-[''] before:w-px before:h-[25%] sm:before:h-1/2 before:my-auto before:bg-white sm:before:bg-black/10 before:absolute before:z-1 before:inset-[0_0_0_auto]",
            )}
          >
            <span>{nri.label}</span>
          </Link>
        </div>
      )}

      {showOthers && (
        <div className={cn("w-auto h-full", isMobile && "flex-1 h-auto")}>
          <Link
            href={others.url}
            aria-label={others.label}
            {...externalProps(others)}
            className={cn(
              textSize,
              "2xl:text-sm 3xl:text-lg leading-[1.1] font-normal text-white w-full px-1.25 sm:px-2.5 xl:px-3.75 flex items-center justify-center",
              isMobile ? mobileButtonStyle : "h-full",
            )}
          >
            <span>{others.label}</span>
          </Link>
        </div>
      )}

      {/* {showApply && ( */}
      <div
        // href={applyHere.url}
        // aria-label={applyHere.label}
        // {...externalProps(applyHere)}
        className={cn(
          isMobile
            ? // CHANGED (two buttons): small tab centered over the gap, same color as the footer behind it
            "absolute left-1/2 top-0 z-10 -translate-x-1/2 flex h-4.5 items-center justify-center whitespace-nowrap rounded-full bg-[#fff7eb] dark:bg-[#18181b] px-3 text-[11px] font-bold leading-none text-black dark:text-white"
            : // transparent tab sitting exactly over the cut-out, at every screen size
            "absolute text-black xl:text-white left-1/2 top-0 z-10 flex h-(--nh) w-(--nw) -translate-x-1/2 items-center justify-center whitespace-nowrap bg-transparent font-bold leading-none  -top-[3px] text-[9px] sm:text-[11px] 2xl:text-xs 3xl:text-sm",
        )}
      >
        Apply Here
      </div>
      {/* )} */}
    </div>
  );
}
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1169px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, []);
  return isMobile;
}

// True when a menu url points at the page being viewed. Placeholders ("#", "#!") never match.
function isActiveUrl(url, pathname) {
  if (!url || !pathname || url.startsWith("#")) return false;
  let path = url;
  try {
    path = new URL(url, "http://x").pathname;
  } catch { }
  const clean = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  return clean(path) === clean(pathname);
}

// Flyout items of a leaf: the static `subMenu` key, or the CMS's nested `children`.
function getFlyoutItems(leaf) {
  if (leaf?.subMenu?.length) return leaf.subMenu;
  if (leaf?.children?.length) return leaf.children;
  return [];
}

function MegaMenuPanel({
  itemId,
  items,
  activeChildId,
  setActiveChildId,
  onKeepOpen,
  onLeave,
}) {
  const pathname = usePathname();
  const panelRef = useRef(null); // ADDED: used to keep the panel inside the screen
  const item = items?.find((i) => i?.id === itemId);
  const children = item?.children || [];
  const hasChildMenu = children.length > 0;
  const itemIndex = items?.findIndex((i) => i?.id === itemId) ?? -1;
  const alignRight = itemIndex >= 0 && itemIndex >= (items?.length || 0) / 2;
  // Right-half menus open with the row reversed: the orange sidebar stays pinned to the
  // right edge (so it doesn't jump when the cream list appears/disappears), the list opens left
  const reverseRow = alignRight;

  useEffect(() => {
    if (!hasChildMenu) return;
    const preferred = children.find((c) => c?.children?.length) || children[0];
    setActiveChildId((prev) => {
      if (children.some((c) => c?.id === prev)) return prev;
      return preferred?.id ?? null;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  // ADDED: keep the whole panel inside the viewport. The panel is `w-max` and anchored to its nav item,
  // so wide menus (e.g. Research & Innovation with Innovation Labs + Incubation columns) could run past
  // the right edge. We measure the panel without any shift, then nudge it left/right just enough to fit.
  // Re-runs when the active sidebar item changes (the panel width changes with it) and on resize.
  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const fit = () => {
      el.style.transform = "";
      const viewportWidth = document.documentElement.clientWidth;
      const rect = el.getBoundingClientRect();
      let dx = 0;
      if (rect.right > viewportWidth - MEGA_MENU_EDGE_GAP) {
        dx = viewportWidth - MEGA_MENU_EDGE_GAP - rect.right;
      }
      if (rect.left + dx < MEGA_MENU_EDGE_GAP) {
        dx = MEGA_MENU_EDGE_GAP - rect.left;
      }
      if (dx) el.style.transform = `translateX(${dx}px)`;
    };

    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [itemId, activeChildId]);

  if (!item || !hasChildMenu) return null;

  const activeChild =
    children.find((c) => c?.id === activeChildId) || children[0] || {};
  const grandGroups = activeChild?.children || [];
  // Column layout only when several headings each hold their own list (Excellence & Quality
  // Assurance). A lone item with children, or one mixed with plain links, is a flyout leaf.
  const hasColumnGroups =
    grandGroups.length > 1 && grandGroups.every((g) => g?.children?.length > 0);

  // Group columns for multi-column layouts like Excellence & Quality Assurance:
  // each group (CMS order) goes into the currently shortest of up to 3 columns,
  // so IQAC + AQAR stack in column 1, Feedback and Quality Process fill the rest.
  let columns = [];
  if (hasColumnGroups) {
    const filled = grandGroups.filter((g) => g?.children?.length > 0);
    const colsCount = Math.min(filled.length, 3);
    columns = Array.from({ length: colsCount }, () => []);
    const heights = Array(colsCount).fill(0);
    filled.forEach((group) => {
      const target = heights.indexOf(Math.min(...heights));
      columns[target].push(group);
      heights[target] += 1 + group.children.length;
    });
  }

  const renderLeafItem = (leaf) => {
    // Leaf with a flyout submenu (e.g. Pro-Vice Chancellor)
    if (getFlyoutItems(leaf).length) {
      return (
        <SubMenuLeaf
          key={leaf?.id || leaf?.label}
          leaf={leaf}
          onKeepOpen={onKeepOpen}
          preferLeft={reverseRow}
        />
      );
    }

    const isHighlight = isActiveUrl(leaf?.url, pathname);

    return (
      <li key={leaf?.id || leaf?.label} className="w-full list-none">
        <Link
          href={leaf?.url || "#!"}
          aria-label={leaf?.label}
          {...externalProps(leaf)}
          className={cn(
            "w-full inline-flex items-start gap-2 text-[13px] 2xl:text-[14px] 3xl:text-[15px] leading-snug text-[#262626] rounded-[5px] px-2.5 py-[5px] transition-all duration-150 group",
            isHighlight
              ? "bg-[#FFE8D6] font-medium"
              : "hover:bg-[#FFE8D6] hover:font-medium",
          )}
        >
          {/* Delicate hollow circle bullet */}
          <span className="w-[8px] h-[8px] mt-[5px] shrink-0 rounded-full border-[1.5px] border-[#ea580c]" />
          <span className="min-w-0 flex-1 break-words">{leaf?.label}</span>
        </Link>
      </li>
    );
  };

  return (
    <div
      ref={panelRef}
      onMouseEnter={onKeepOpen}
      onMouseLeave={onLeave}
      className={cn(
        "w-max h-auto absolute top-full z-50 pt-1",
        alignRight ? "right-0" : "left-0",
      )}
      // ADDED: never wider than the screen; the cream panel scrolls if it still doesn't fit
      style={{ maxWidth: `calc(100vw - ${MEGA_MENU_EDGE_GAP * 2}px)` }}
    >
      {/* Smooth entrance animation */}
      <div
        className="w-auto h-auto max-w-full"
        style={{
          animation: "megaMenuIn 0.18s cubic-bezier(0.16,1,0.3,1) both",
        }}
      >
        <style>{`
          @keyframes megaMenuIn {
            from { opacity: 0; transform: translateY(-4px) scale(0.99); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>
        <div className="w-fit max-w-full overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.22)] rounded-b-[8px]">
          {/* ADDED: max height on the row; the sidebar and the right panel each scroll on their own */}
          <div
            className={cn(
              "w-fit max-w-full flex items-stretch",
              MEGA_MENU_MAX_HEIGHT,
              reverseRow && "flex-row-reverse",
            )}
          >
            {/* ─── Vibrant Orange/Red Gradient Sidebar ─── */}
            {/* CHANGED: data-lenis-prevent so Lenis smooth scroll doesn't hijack the wheel over this list */}
            <nav
              data-lenis-prevent
              className="w-[260px] 2xl:w-[280px] 3xl:w-[320px] shrink-0 bg-linear-to-r from-(--basecolor) to-(--basecolor2) py-5 flex flex-col justify-start overflow-y-auto overscroll-contain"
            >
              {children.map((child) => {
                const isActive = child?.id === activeChild?.id;
                if (!child?.children?.length) {
                  return (
                    <Link
                      key={child?.id}
                      href={child?.url || "#!"}
                      aria-label={child?.label}
                      {...externalProps(child)}
                      onMouseEnter={() => setActiveChildId(child?.id)}
                      className={cn(
                        "w-full text-left flex items-center px-6 2xl:px-7 py-3 2xl:py-3.5 transition-colors duration-150 select-none",
                        isActive ? "bg-white/20" : "hover:bg-white/10",
                      )}
                    >
                      <span
                        className={cn(
                          "text-[14px] 2xl:text-[15px] 3xl:text-[16px] leading-tight text-white",
                          isActive ? "font-semibold" : "font-normal opacity-95",
                        )}
                      >
                        {withLineBreaks(child?.label)}
                      </span>
                    </Link>
                  );
                }
                return (
                  <button
                    key={child?.id}
                    type="button"
                    onMouseEnter={() => setActiveChildId(child?.id)}
                    onClick={() => setActiveChildId(child?.id)}
                    className={cn(
                      "w-full text-left flex items-center px-6 2xl:px-7 py-3 2xl:py-3.5 transition-colors duration-150 cursor-pointer select-none",
                      isActive ? "bg-white/20" : "hover:bg-white/10",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[14px] 2xl:text-[15px] 3xl:text-[16px] leading-tight text-white",
                        isActive ? "font-semibold" : "font-normal opacity-95",
                      )}
                    >
                      {withLineBreaks(child?.label)}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* ─── Warm Cream / Ivory Right Panel ─── */}
            {activeChild?.children?.length > 0 && (
              // CHANGED: data-lenis-prevent so Lenis smooth scroll doesn't hijack the wheel over this panel
              // CHANGED: data-mega-submenu marks this cream list so the flyout anchors to it (see SubMenuLeaf.openSub)
              <div
                data-lenis-prevent
                data-mega-submenu
                className="bg-[#FFF8EE] py-7 px-8 2xl:px-10 flex-1 min-w-0 text-[#262626] overflow-y-auto overscroll-contain"
              >
                {hasColumnGroups ? (
                  <div className="flex items-start gap-x-8 2xl:gap-x-10 3xl:gap-x-12">
                    {columns.map((colGroups, colIdx) => (
                      <div
                        key={colIdx}
                        className="min-w-[190px] 2xl:min-w-[210px] 3xl:min-w-[240px] max-w-[300px] shrink-0 flex flex-col gap-5"
                      >
                        {colGroups.map((group) => (
                          <div
                            key={group?.id || group?.label}
                            className="w-full"
                          >
                            {group?.label && (
                              <span className="text-[12px] 2xl:text-[13px] 3xl:text-[14px] font-bold uppercase tracking-[0.06em] text-[#ea580c] inline-block mb-2.5">
                                {withLineBreaks(group?.label)}
                              </span>
                            )}
                            <ul className="flex flex-col gap-[3px] p-0 m-0">
                              {group?.children?.map((leaf) =>
                                renderLeafItem(leaf),
                              )}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : activeChild?.children?.length > 0 ? (
                  <div className="min-w-[220px] 2xl:min-w-[250px] 3xl:min-w-[280px] max-w-[360px] shrink-0">
                    <span className="text-[12px] 2xl:text-[13px] 3xl:text-[14px] font-bold uppercase tracking-[0.06em] text-[#ea580c] inline-block mb-2.5">
                      {withLineBreaks(activeChild?.label)}
                    </span>
                    <ul className="flex flex-col gap-[3px] p-0 m-0">
                      {activeChild.children.map((leaf) => renderLeafItem(leaf))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    href={activeChild?.url || "#!"}
                    aria-label={activeChild?.label}
                    {...externalProps(activeChild)}
                    className="inline-flex items-center gap-2 text-[13px] 2xl:text-[15px] font-bold text-[#ea580c] hover:underline"
                  >
                    {withLineBreaks(activeChild?.label)}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Flyout for items with a subMenu (Pro-Vice Chancellor). Rendered in a portal so the
// mega panel's overflow-hidden can't clip it. White card, thin orange border and a
// left-pointing notch aligned to the parent row, flush with the mega panel's right edge.
const FLYOUT_PAD_TOP = 14; // same as pt-3.5, so the first item lines up with the parent row
const FLYOUT_NOTCH = 12; // same as size-3
const FLYOUT_MAX_WIDTH = 360; // widest the flyout can grow, only used to decide whether to flip left
// ADDED: card chrome that sits around the list (border 2 + pt-3.5 14 + pb-5 20) plus a 16px gap to the screen bottom
const FLYOUT_VERTICAL_SPACE = 52;
// ADDED: narrowest the flyout may shrink to on the right before it flips to the left of the panel
const FLYOUT_MIN_FIT = 160;

// preferLeft: right-half menus keep the list on the left of the orange sidebar, so the flyout opens
// on the left (next to the list) instead of past the sidebar, far from the hovered row
function SubMenuLeaf({ leaf, onKeepOpen, preferLeft = false }) {
  const rowRef = useRef(null);
  const linkRef = useRef(null);
  const closeTimer = useRef(null);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  // CHANGED: added maxWidth
  const [pos, setPos] = useState({
    top: 0,
    x: 0,
    flip: false,
    notchTop: 0,
    bridge: 0,
    maxWidth: FLYOUT_MAX_WIDTH,
  });
  // The row is current if its own page or any flyout page is the one being viewed
  const isCurrent =
    isActiveUrl(leaf?.url, pathname) ||
    getFlyoutItems(leaf).some((sub) => isActiveUrl(sub?.url, pathname));

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const openSub = () => {
    clearTimeout(closeTimer.current);
    onKeepOpen?.();

    const link = linkRef.current;
    if (link) {
      const linkRect = link.getBoundingClientRect();
      // CHANGED: anchor to the cream submenu list this row belongs to (not the whole mega panel).
      // Falls back to the old behaviour if the marker is missing.
      const panel =
        link.closest("[data-mega-submenu]") || link.closest(".overflow-hidden");
      const panelRect = (panel || link).getBoundingClientRect();
      // ADDED: find the orange sidebar next to the list, to know which side is "away" from it
      const sidebar = panel?.parentElement?.querySelector("nav");
      const sidebarRect = sidebar?.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const rightSpace = viewportWidth - panelRect.right - 8;
      const leftSpace = panelRect.left - 8;
      const flip = preferLeft
        ? leftSpace >= FLYOUT_MIN_FIT || leftSpace > rightSpace
        : rightSpace < FLYOUT_MIN_FIT && leftSpace > rightSpace;
      const maxWidth = Math.min(
        FLYOUT_MAX_WIDTH,
        flip ? leftSpace : rightSpace,
      );

      // 1px border + padding puts the first item exactly level with the parent row
      const top = Math.max(8, linkRect.top - FLYOUT_PAD_TOP - 1);
      const rowCenter = linkRect.top + linkRect.height / 2;

      setPos({
        top,
        x: flip ? viewportWidth - panelRect.left : panelRect.right,
        flip,
        maxWidth, // ADDED
        // Notch is centred on the parent row
        notchTop: rowCenter - (top + 1) - FLYOUT_NOTCH / 2,
        // Invisible hover bridge across the gap between the row and the card
        bridge: Math.max(
          0,
          flip
            ? linkRect.left - panelRect.left
            : panelRect.right - linkRect.right,
        ),
      });
    }
    setIsOpen(true);
  };

  const closeSub = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsOpen(false), 150);
  };

  return (
    <li
      ref={rowRef}
      onMouseEnter={openSub}
      onMouseLeave={closeSub}
      className="w-full list-none"
    >
      <Link
        ref={linkRef}
        href={leaf?.url || "#!"}
        aria-label={leaf?.label}
        aria-haspopup="true"
        aria-expanded={isOpen}
        {...externalProps(leaf)}
        className={cn(
          "w-full inline-flex items-start gap-2 text-[13px] 2xl:text-[14px] 3xl:text-[15px] leading-snug rounded-[5px] px-2.5 py-[5px] transition-all duration-150",
          isOpen
            ? "bg-[#FFE8D6] font-semibold text-[#ea580c]"
            : isCurrent
              ? "bg-[#FFE8D6] font-medium text-[#262626]"
              : "text-[#262626] hover:bg-[#FFE8D6] hover:font-medium",
        )}
      >
        <span className="w-[8px] h-[8px] mt-[5px] shrink-0 rounded-full border-[1.5px] border-[#ea580c]" />
        <span className="min-w-0 flex-1 break-words">{leaf?.label}</span>
        <ChevronRight
          size={16}
          strokeWidth={2.5}
          className="mr-1.5 mt-0.5 shrink-0 text-[#ea580c]"
        />
      </Link>

      {isOpen &&
        createPortal(
          <div
            onMouseEnter={() => {
              clearTimeout(closeTimer.current);
              onKeepOpen?.();
            }}
            onMouseLeave={closeSub}
            className="fixed z-[10000] w-max min-w-[245px] 2xl:min-w-[264px] 3xl:min-w-[300px] max-w-[360px]"
            // CHANGED: maxWidth follows the free space; minWidth is released when that space is below the min-w class
            style={{
              top: pos.top,
              [pos.flip ? "right" : "left"]: pos.x,
              maxWidth: pos.maxWidth,
              ...(pos.maxWidth < 245 && { minWidth: 0 }),
            }}
          >
            {/* Invisible bridge so the menu stays open while the mouse crosses the gap */}
            <span
              aria-hidden="true"
              className="absolute inset-y-0"
              style={{
                width: pos.bridge + 2,
                [pos.flip ? "left" : "right"]: "100%",
              }}
            />

            <div
              className="relative rounded-[8px] border border-[#ea580c] bg-white px-2.5 pb-5 pt-3.5 shadow-[0_20px_45px_rgba(0,0,0,0.22)]"
              style={{
                animation: "megaMenuIn 0.18s cubic-bezier(0.16,1,0.3,1) both",
              }}
            >
              {/* Notch pointing at the parent row */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute size-3 rotate-45 bg-white",
                  pos.flip
                    ? "-right-[7px] border-r border-t border-[#ea580c]"
                    : "-left-[7px] border-b border-l border-[#ea580c]",
                )}
                style={{ top: pos.notchTop }}
              />

              {/* ADDED: the list scrolls (not the card) so the notch is never clipped. Height = space below the card top */}
              {/* CHANGED: data-lenis-prevent so Lenis smooth scroll doesn't hijack the wheel over the flyout */}
              <ul
                data-lenis-prevent
                className="flex flex-col gap-[3px] p-0 m-0 overflow-y-auto overscroll-contain"
                style={{
                  maxHeight: `calc(100vh - ${pos.top + FLYOUT_VERTICAL_SPACE}px)`,
                }}
              >
                {getFlyoutItems(leaf).map((sub) => (
                  <li key={sub?.id || sub?.label} className="w-full list-none">
                    <Link
                      href={sub?.url || "#!"}
                      aria-label={sub?.label}
                      {...externalProps(sub)}
                      className={cn(
                        "w-full inline-flex items-start gap-2 text-[13px] 2xl:text-[14px] 3xl:text-[15px] leading-snug text-[#262626] rounded-[5px] px-2.5 py-[5px] transition-all duration-150 hover:bg-[#FFE8D6] hover:font-medium",
                        isActiveUrl(sub?.url, pathname) &&
                        "bg-[#FFE8D6] font-medium",
                      )}
                    >
                      <span className="w-[8px] h-[8px] mt-[5px] shrink-0 rounded-full border-[1.5px] border-[#ea580c]" />
                      <span className="min-w-0 flex-1 break-words">
                        {withLineBreaks(sub?.label)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body,
        )}
    </li>
  );
}

function NavigationMenu({
  item,
  className,
  level = 0,
  onActivate,
  onDeactivate,
  isMenuOpen = false,
  items,
  activeChildId,
  setActiveChildId,
  keepMenuOpen,
  scheduleCloseMenu,
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();
  const hasSubmenu = item?.children?.length > 0;

  const toggleSubmenu = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (hasSubmenu) {
      setIsOpen((prev) => !prev);
    }
  };

  // ──────────────────────────────────────────
  // MOBILE NAVIGATION MENU RENDERER
  // ──────────────────────────────────────────
  if (isMobile) {
    // ADDED (mobile): leaf with flyout submenu -> accordion on mobile
    if (item?.subMenu?.length > 0 && !hasSubmenu) {
      return (
        <div className="w-full flex flex-col">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-label={`${isOpen ? "Close" : "Open"} ${item.label} submenu`}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setIsOpen((prev) => !prev);
            }}
            className={cn(
              "w-full flex items-start gap-2 py-1.5 px-3 text-[13px] text-left rounded-md transition-colors duration-200",
              isOpen
                ? "bg-[#FFE8D6] dark:bg-white/10 font-medium text-black dark:text-white"
                : "text-[#333] dark:text-white/90 hover:bg-[#FFE8D6]/60 dark:hover:bg-white/5",
            )}
          >
            <span className="w-[7px] h-[7px] mt-[6px] shrink-0 rounded-full border-[1.5px] border-(--basecolor) flex-none" />
            <span className="min-w-0 break-words flex-1">{item?.label}</span>
            {isOpen ? (
              <ChevronDown
                size={15}
                className="mt-0.5 shrink-0 text-(--basecolor)"
              />
            ) : (
              <ChevronRight
                size={15}
                className="mt-0.5 shrink-0 text-black/60 dark:text-white/60"
              />
            )}
          </button>

          <div
            className={cn(
              "grid transition-[grid-template-rows] duration-300 ease-out",
              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden">
              <div
                className={cn(
                  "ml-4 pl-2 border-l-2 border-(--basecolor)/30 py-1 my-1 flex flex-col gap-0.5 transition-opacity duration-300",
                  isOpen ? "opacity-100" : "opacity-0",
                )}
              >
                {item.subMenu.map((sub) => (
                  <Link
                    key={sub?.id || sub?.label}
                    href={sub?.url || "#!"}
                    aria-label={sub?.label}
                    {...externalProps(sub)}
                    className="w-full flex items-start gap-2 py-1.5 px-3 text-[13px] rounded-md text-[#333] dark:text-white/90 hover:bg-[#FFE8D6]/60 dark:hover:bg-white/5 transition-colors duration-200"
                  >
                    <span className="w-[7px] h-[7px] mt-[6px] shrink-0 rounded-full border-[1.5px] border-(--basecolor) flex-none" />
                    <span className="min-w-0 break-words">{sub?.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Leaf item (no submenus)
    if (!hasSubmenu) {
      if (level === 0) {
        return (
          <Link
            href={item?.url || "#!"}
            aria-label={item?.label}
            {...externalProps(item)}
            className={cn(
              "w-full flex items-center justify-between px-5 py-3.5 border-b border-black/8 dark:border-white/10",
              "text-sm font-medium text-[#212121] dark:text-white hover:text-(--basecolor) transition-colors duration-200",
              className,
            )}
          >
            <span>{item?.label}</span>
            <ChevronRight
              size={16}
              className="shrink-0 text-black/60 dark:text-white/60"
            />
          </Link>
        );
      }

      const isHighlight = isActiveUrl(item?.url, pathname);

      return (
        <Link
          href={item?.url || "#!"}
          aria-label={item?.label}
          {...externalProps(item)}
          className={cn(
            "w-full flex items-start gap-2 py-1.5 px-3 text-[13px] rounded-md transition-colors duration-200",
            isHighlight
              ? "bg-[#FFE8D6] dark:bg-white/10 font-medium text-black dark:text-white"
              : "text-[#333] dark:text-white/90 hover:bg-[#FFE8D6]/60 dark:hover:bg-white/5",
          )}
        >
          <span className="w-[7px] h-[7px] mt-[6px] shrink-0 rounded-full border-[1.5px] border-(--basecolor) flex-none" />
          <span className="min-w-0 break-words">{item?.label}</span>
        </Link>
      );
    }

    // Items WITH submenus (Accordion toggles)
    return (
      <div
        className={cn(
          "w-full flex flex-col",
          level === 0 && "border-b border-black/8 dark:border-white/10",
          className,
        )}
      >
        <div
          onClick={toggleSubmenu}
          className={cn(
            "w-full flex items-center justify-between cursor-pointer select-none transition-colors",
            level === 0
              ? "px-5 py-3.5"
              : level === 1
                ? "px-5 py-2.5 hover:bg-black/5 dark:hover:bg-white/5"
                : "py-2 px-3",
          )}
        >
          <span
            className={cn(
              level === 0
                ? cn(
                  "text-sm font-medium transition-colors",
                  isOpen
                    ? "bg-linear-to-r from-(--basecolor) to-(--basecolor2) bg-clip-text text-transparent font-bold"
                    : "text-[#212121] dark:text-white",
                )
                : level === 1
                  ? cn(
                    "text-[13.5px] font-semibold transition-colors",
                    isOpen
                      ? "text-(--basecolor)"
                      : "text-[#212121] dark:text-white",
                  )
                  : "text-xs font-bold uppercase tracking-wider text-[#ea580c]",
            )}
          >
            {withLineBreaks(item?.label)}
          </span>
          <button
            type="button"
            aria-label={`${isOpen ? "Close" : "Open"} ${item.label} submenu`}
            aria-expanded={isOpen}
            className="w-6 h-6 shrink-0 flex items-center justify-center text-black/60 dark:text-white/60"
          >
            {isOpen ? (
              <ChevronDown
                size={level === 0 ? 18 : 15}
                className="text-(--basecolor)"
              />
            ) : (
              <ChevronRight size={level === 0 ? 18 : 15} />
            )}
          </button>
        </div>

        {/* Collapsible Accordion Body */}
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out",
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div
              className={cn(
                "transition-opacity duration-300",
                isOpen ? "opacity-100" : "opacity-0",
                level === 0
                  ? "pb-3 pt-1 flex flex-col bg-black/[0.02] dark:bg-white/[0.02]"
                  : level === 1
                    ? "ml-4 pl-2 border-l-2 border-(--basecolor)/30 py-1 my-1 flex flex-col"
                    : "pl-2 py-1 flex flex-col gap-0.5",
              )}
            >
              {item.children.map((child) => (
                <NavigationMenu
                  key={child?.id}
                  item={child}
                  level={level + 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isMobile) {
    if (level > 0) return null;
    if (!hasSubmenu) {
      return (
        <Link
          href={item?.url || "#"}
          aria-label={item?.label}
          {...externalProps(item)}
          className={cn(
            "text-[14px] lg:text-xs xl:text-[13px] 2xl:text-[15px] 3xl:text-lg leading-[1.1] font-medium text-center text-white w-auto h-full gap-1.25 flex items-center transition-colors duration-400 hover:bg-linear-to-r hover:from-(--basecolor) hover:to-(--basecolor2) hover:bg-clip-text hover:text-transparent",
            className,
          )}
        >
          <span>{item?.label}</span>
        </Link>
      );
    }
    return (
      <div
        className={cn("relative", isMenuOpen ? "z-50" : "z-0", className)}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
      >
        <div className="w-full h-auto flex items-center justify-center gap-1.25">
          {item?.url ? (
            <Link
              href={item?.url || "#"}
              aria-label={item.label}
              {...externalProps(item)}
              className="text-sm lg:text-xs xl:text-[13px] 2xl:text-[15px] 3xl:text-lg leading-[1.2] font-bold lg:font-medium text-white transition-colors duration-400"
            >
              <span>{item.label}</span>
            </Link>
          ) : (
            <button
              type="button"
              aria-haspopup="true"
              className="text-sm lg:text-xs xl:text-[13px] 2xl:text-[15px] 3xl:text-lg leading-[1.2] font-medium text-white transition-colors duration-400"
            >
              <span>{item.label}</span>
            </button>
          )}
          <span
            className={cn(
              "w-[15px] h-[15px] lg:w-1.25 2xl:w-2 lg:h-1.25 2xl:h-2 lg:border-r-1 2xl:border-r-2 lg:border-b-1 2xl:border-b-2 border-white transition-transform duration-300 ease-out",
              isMenuOpen
                ? "lg:rotate-[225deg]"
                : "lg:rotate-45 -translate-y-0.5",
            )}
          />
        </div>
        {isMenuOpen && (
          <MegaMenuPanel
            itemId={item?.id}
            items={items}
            activeChildId={activeChildId}
            setActiveChildId={setActiveChildId}
            onKeepOpen={keepMenuOpen}
            onLeave={scheduleCloseMenu}
          />
        )}
      </div>
    );
  }
}