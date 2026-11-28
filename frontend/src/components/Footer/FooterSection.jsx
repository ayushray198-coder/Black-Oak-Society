import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterBottom from "./FooterBottom";
import { footerData } from "./footerData";
import ScrollReveal from "../animation/ScrollReveal";

function FooterSection() {
    const { navigation, collections, support } = footerData;

    return (
        <footer
        id="contact"
            className="
                relative
                overflow-hidden
                border-t
                border-[#C89B3C]/15
                bg-[#050505]
            "
        >
            {/* Ambient Glow */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    top-0
                    left-1/2
                    h-80
                    w-80
                    -translate-x-1/2
                    rounded-full
                    bg-[#C89B3C]/5
                    blur-[160px]
                "
            />

            {/* Top Luxury Line */}

            <div
                aria-hidden="true"
                className="
                    absolute
                    top-0
                    left-1/2
                    h-px
                    w-[75%]
                    -translate-x-1/2
                    bg-gradient-to-r
                    from-transparent
                    via-[#C89B3C]/60
                    to-transparent
                "
            />

            <div
                className="
                    relative
                    z-10
                    mx-auto
                    max-w-[1360px]
                    px-6
                    py-20
                "
            >
                {/* Main Footer */}

                <div
                    className="
                        grid
                        gap-x-12
                        gap-y-14
                        md:grid-cols-2
                        lg:grid-cols-[minmax(300px,1.45fr)_repeat(3,minmax(170px,1fr))]
                    "
                >
                    <ScrollReveal>
                        <FooterBrand />
                    </ScrollReveal>

                    <ScrollReveal delay={0.08} distance={18}>
                        <FooterLinks title={navigation.title} links={navigation.links} />
                    </ScrollReveal>

                    <ScrollReveal delay={0.16} distance={18}>
                        <FooterLinks title={collections.title} links={collections.links} />
                    </ScrollReveal>

                    <ScrollReveal delay={0.24} distance={18}>
                        <FooterLinks title={support.title} links={support.links} />
                    </ScrollReveal>
                </div>

                {/* Bottom */}

                <ScrollReveal delay={0.12} distance={14}>
                    <FooterBottom />
                </ScrollReveal>

            </div>
        </footer>
    );
}

export default FooterSection;
