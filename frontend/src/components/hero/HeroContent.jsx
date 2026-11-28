import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

const copyItem = {
    hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.8, ease: [0.2, 0.75, 0.25, 1] },
    },
};

const headingContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.16 } },
};

const headingWord = {
    hidden: { opacity: 0, y: "0.7em", filter: "blur(12px)" },
    visible: {
        opacity: 1,
        y: "0em",
        filter: "blur(0px)",
        transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
};

const MotionLink = motion(Link);

function HeroContent({
    align = "left",
    showParagraph = true,
    showButtons = true,
}) {
    const shouldReduceMotion = useReducedMotion();
    const revealVariants = shouldReduceMotion ? undefined : copyItem;
    const isCenter = align === "center";

    const wrapperClass = isCenter
        ? "mx-auto text-center"
        : "text-left";

    const paragraphClass = isCenter
        ? "mx-auto"
        : "";

    const buttonWrapperClass = isCenter
        ? "justify-center"
        : "justify-start";

    return (
        <motion.div
            className={`hero-copy w-full max-w-[620px] ${wrapperClass}`}
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: {
                    transition: shouldReduceMotion ? {} : { staggerChildren: 0.13, delayChildren: 0.15 },
                },
            }}
        >

            {/* Eyebrow */}

            <motion.p
                variants={revealVariants}
                className="mb-6 text-xs font-semibold uppercase tracking-[0.38em] text-[#E2C47B] sm:text-sm"
            >
                Rare Craft. Timeless Legacy.
            </motion.p>

            {/* Heading */}

            <motion.h1
                variants={shouldReduceMotion ? undefined : headingContainer}
                className="font-serif text-4xl font-semibold uppercase leading-[0.96] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-7xl"
            >
                <motion.span variants={shouldReduceMotion ? undefined : headingWord} className="block">
                    Experience
                </motion.span>
                <motion.span variants={shouldReduceMotion ? undefined : headingWord} className="hero-title-gold block text-[#D6AD50]">
                    True Luxury
                </motion.span>
            </motion.h1>

            {/* Paragraph */}

            {showParagraph && (
                <motion.p
                    variants={revealVariants}
                    className={`mt-7 max-w-[480px] text-[15px] leading-7 text-white/75 sm:text-base sm:leading-8 ${paragraphClass}`}
                >
                    Discover the world's finest luxury spirits,
                    curated for those who appreciate perfection.
                </motion.p>
            )}

            {/* CTA */}

            {showButtons && (
                <motion.div
                    variants={revealVariants}
                    className={`mt-9 flex flex-col gap-4 sm:flex-row ${buttonWrapperClass}`}
                >
                    <MotionLink
                        to="/shop"
                        className="group inline-flex items-center justify-center rounded-full border border-[#E2C47B]/80 bg-gradient-to-b from-[#E2C47B] to-[#B8862B] px-9 py-4 text-sm font-semibold tracking-wide text-[#171109] shadow-[0_8px_28px_rgba(184,134,43,.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_38px_rgba(200,155,60,.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C47B]"
                        whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    >
                        <span>Explore Collection</span>
                        <ArrowRight aria-hidden="true" size={16} className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </MotionLink>

                    <MotionLink
                        to="/#about"
                        className="inline-flex items-center justify-center rounded-full border border-white/20 bg-black/20 px-8 py-4 text-sm font-medium text-white/90 backdrop-blur-sm transition-all duration-300 hover:border-[#D6AD50]/70 hover:bg-[#D6AD50]/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C47B]"
                        whileHover={shouldReduceMotion ? undefined : { y: -3, borderColor: "rgba(214,173,80,.7)" }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    >
                        Our Story
                    </MotionLink>
                </motion.div>
            )}
        </motion.div>
    );
}

export default HeroContent;
