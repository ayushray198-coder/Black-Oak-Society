function MemberCard({ benefit }) {
    const { id, icon: Icon, title, description } = benefit;

    return (
        <article
            className="
                group relative
                flex min-h-[258px] w-full
                flex-col items-center
                overflow-hidden rounded-[26px]
                border border-[#C89B3C]/15
                bg-[linear-gradient(155deg,#12110e_0%,#0a0a09_55%,#0d0c0a_100%)]
                px-5
                py-6
                shadow-[0_12px_35px_rgba(0,0,0,.16)]
                transition-all duration-500
                hover:-translate-y-1.5
                hover:border-[#C89B3C]/45
                hover:shadow-[0_20px_50px_rgba(200,155,60,.12)]
            "
        >

            {/* Premium Glow */}

            <div
                className="
                    pointer-events-none
                    absolute
                    inset-0
                    rounded-[26px]
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                    bg-[radial-gradient(ellipse_at_50%_0%,rgba(200,155,60,.13),transparent_66%)]
                "
            />

            <span className="absolute right-5 top-4 z-10 font-serif text-[10px] tracking-[0.18em] text-[#D4AF37]/45">
                0{id}
            </span>

            {/* Icon */}

            <div
                className="
                    relative z-10
                    flex
                    h-[68px]
                    w-[68px]
                    items-center
                    justify-center
                    rounded-full
                    border border-[#C89B3C]/25
                    bg-[radial-gradient(circle_at_35%_25%,rgba(200,155,60,.12),#090909_72%)]
                    shadow-[0_0_0_7px_rgba(200,155,60,.025),0_10px_30px_rgba(0,0,0,.3)]
                    transition-all duration-500
                    group-hover:-translate-y-1
                    group-hover:rotate-3
                    group-hover:border-[#D4AF37]/75
                    group-hover:shadow-[0_0_0_9px_rgba(200,155,60,.045),0_12px_35px_rgba(200,155,60,.1)]
                "
            >

                <Icon
                    size={29}
                    strokeWidth={1.45}
                    className="text-[#D4AF37] transition-transform duration-500 group-hover:scale-110"
                />

            </div>

            {/* Title */}

            <h4
                className="
                    relative z-10
                    mt-5
                    px-1
                    text-center
                    font-serif
                    text-[15px]
                    font-medium
                    leading-5
                    text-[#F4EFE4]
                "
            >
                {title}
            </h4>

            <p className="relative z-10 mt-2 max-w-[15rem] text-center text-[11px] leading-[1.65] text-white/48">
                {description}
            </p>

            {/* Bottom Accent */}

            <div
                className="
                    mt-auto
                    h-px
                    w-9
                    rounded-full
                    bg-[#C89B3C]/70
                    transition-all
                    duration-500
                    group-hover:w-14
                "
            />

        </article>
    );
}

export default MemberCard;
