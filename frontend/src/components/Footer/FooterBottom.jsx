import { footerData } from "./footerData";

function FooterBottom() {
    const { socials, copyright, disclaimer } = footerData;

    return (
        <div
            className="
                mt-16
                border-t
                border-[#C89B3C]/10
                pt-6
            "
        >
            <div
                className="
                    flex
                    flex-col
                    items-center
                    justify-between
                    gap-4
                    sm:flex-row
                    sm:gap-8
                "
            >
                {/* Social Icons */}

                <div className={socials.length ? "flex items-center gap-4" : "hidden"}>

                    {socials.map((social) => {
                        const Icon = social.icon;

                        return (
                            <a
                                key={social.name}
                                href={social.href}
                                aria-label={social.name}
                                className="
                                    group
                                    flex
                                    h-11
                                    w-11
                                    items-center
                                    justify-center
                                    rounded-full
                                    border
                                    border-[#C89B3C]/20
                                    bg-white/[0.02]
                                    text-white/55
                                    transition-all
                                    duration-300
                                    hover:border-[#C89B3C]/60
                                    hover:bg-[#C89B3C]/10
                                    hover:text-[#D4AF37]
                                "
                            >
                                <Icon
                                    size={18}
                                    className="
                                        transition-transform
                                        duration-300
                                        group-hover:scale-110
                                    "
                                />
                            </a>
                        );
                    })}

                </div>

                {/* Copyright */}

                <div className={`flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left ${socials.length ? "sm:ml-auto" : "w-full"}`}>
                    <p className="text-xs text-white/55">
                        {copyright}
                    </p>

                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#C89B3C]/75">
                        {disclaimer}
                    </p>

                </div>

            </div>
        </div>
    );
}

export default FooterBottom;
