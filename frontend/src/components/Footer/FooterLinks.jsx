import { Link } from "react-router-dom";

const linkClassName = "group inline-flex items-center text-[15px] font-light text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-[#F6E6A8]";
const markerClassName = "mr-3 h-[4px] w-[4px] rounded-full bg-[#C89B3C]/50 transition-all duration-300 group-hover:h-[6px] group-hover:w-[6px] group-hover:bg-[#D4AF37]";

function FooterLinks({ title, links }) {
    return (
        <div className="min-w-0 lg:pt-2">
            <h3
                style={{ fontSize: "1.25rem", lineHeight: 1.25 }}
                className="inline-block whitespace-nowrap bg-gradient-to-b from-[#FFF4D0] via-[#E6C76A] to-[#B8860B] bg-clip-text font-serif font-semibold uppercase tracking-[0.14em] text-transparent"
            >
                {title}
            </h3>

            <div className="mt-4 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-8 bg-[#D4AF37]/30" />
                <span className="h-[5px] w-[5px] rounded-full bg-[#D4AF37]" />
                <span className="h-px w-14 bg-gradient-to-r from-[#D4AF37]/70 to-transparent" />
            </div>

            <ul className="mt-6 space-y-4">
                {links.map((link) => (
                    <li key={link.label}>
                        {link.href.startsWith("/#") ? (
                            <a href={link.href} className={linkClassName}>
                                <span className={markerClassName} aria-hidden="true" />
                                {link.label}
                            </a>
                        ) : (
                            <Link to={link.href} className={linkClassName}>
                                <span className={markerClassName} aria-hidden="true" />
                                {link.label}
                            </Link>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default FooterLinks;
