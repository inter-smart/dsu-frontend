const digits = (value) => value.replace(/\D/g, "");

const MailIcon = <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm0 1.5 8 5.5 8-5.5" />;
const PhoneIcon = <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />;
const ChatIcon = <path d="M3 21l1.65-4.8A8.5 8.5 0 1 1 7.8 19.35zM9 9.5c0 3 2.500 5.5 5.5 5.5l1-1.500-2-1-1 1c-1-.4-2.100-1.500-2.500-2.500l1-1-1-2z" />;

// One clickable way to get in touch: icon, label and value
function ContactTile({ href, icon, label, value, external }) {
    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-w-0 items-center gap-[14px] rounded-[12px] border border-black/5 bg-white p-[14px] shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-[3px] hover:border-[#F97316]/50 hover:shadow-[0_12px_28px_rgba(249,115,22,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--basecolor) motion-reduce:transform-none dark:border-white/10 dark:bg-white/5 xl:p-[18px]"
        >
            <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full bg-[#FFF1E0] text-[#DC2626] transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-[#DC2626] group-hover:to-[#F97316] group-hover:text-white dark:bg-white/10 dark:text-[#FBBF24] xl:size-[50px]">
                <svg className="size-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
            </span>
            <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-black/50 dark:text-white/50 xl:text-[12px]">{label}</span>
                <span className="block text-[14px] font-semibold [overflow-wrap:anywhere] xl:text-[15px] 3xl:text-[18px]">{value}</span>
            </span>
        </a>
    );
}

// International flexible section: "Get in Touch" with one contact person, their email, phone and WhatsApp number.
export default function IntlContactPersonSection({ data }) {
    const initials = data.name
        .replace(/^(mr|mrs|ms|dr|prof)\b\.?\s*/i, "")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("");

    return (
        <section className="py-[15px] xl:py-[22px] 3xl:py-[40px]">
            <div className="container">
                <div className="relative overflow-hidden rounded-[16px] border border-[#F97316]/20 bg-gradient-to-br from-[#FFF8EE] to-[#FFF1E0] p-[20px] dark:border-white/10 dark:from-[#18191B] dark:to-[#18191B] xl:rounded-[20px] xl:p-[36px] 3xl:p-[50px]">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[5px] bg-gradient-to-r from-[#DC2626] to-[#F97316]" />
                    <span aria-hidden="true" className="pointer-events-none absolute -right-[60px] -top-[60px] size-[200px] rounded-full bg-[#F97316]/10" />
                    <div className="relative">
                        {data.title && <h2 className="cmn_Title">{data.title}</h2>}
                        {data.name && (
                            <div className="mt-[14px] flex items-center gap-[14px]">
                                {initials && (
                                    <span aria-hidden="true" className="flex size-[56px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DC2626] to-[#F97316] text-[18px] font-bold text-white shadow-[0_6px_16px_rgba(220,38,38,0.3)] xl:size-[64px] xl:text-[20px]">{initials}</span>
                                )}
                                <p className="text-[17px] font-bold xl:text-[20px] 3xl:text-[26px]">{data.name}</p>
                            </div>
                        )}
                        <div className="mt-[18px] grid gap-[12px] md:grid-cols-[repeat(auto-fit,minmax(230px,1fr))] xl:mt-[24px] xl:gap-[16px]">
                            {data.email && <ContactTile href={`mailto:${data.email}`} icon={MailIcon} label="Email" value={data.email} />}
                            {data.phone && <ContactTile href={`tel:+${digits(data.phone)}`} icon={PhoneIcon} label="Phone" value={data.phone} />}
                            {data.whatsapp && <ContactTile href={`https://wa.me/${digits(data.whatsapp)}`} icon={ChatIcon} label="WhatsApp" value={data.whatsapp} external />}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
