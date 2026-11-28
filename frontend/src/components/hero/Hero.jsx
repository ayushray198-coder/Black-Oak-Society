import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import heroBg from "../../assets/images/hero-bg.png";

import HeroDesktop from "./HeroDesktop";
import HeroTablet from "./HeroTablet";
import HeroMobile from "./HeroMobile";

const heroParticles = [
    { x: "8%", y: "24%", size: 3 }, { x: "18%", y: "71%", size: 2 },
    { x: "29%", y: "18%", size: 2 }, { x: "38%", y: "58%", size: 3 },
    { x: "49%", y: "30%", size: 2 }, { x: "57%", y: "78%", size: 3 },
    { x: "66%", y: "16%", size: 2 }, { x: "75%", y: "68%", size: 2 },
    { x: "84%", y: "31%", size: 3 }, { x: "92%", y: "57%", size: 2 },
    { x: "13%", y: "46%", size: 2 }, { x: "43%", y: "84%", size: 2 },
    { x: "71%", y: "44%", size: 2 }, { x: "88%", y: "82%", size: 3 },
];

const Hero = forwardRef((props, ref) => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
        id="home"
            ref={ref}
            className="relative isolate min-h-screen overflow-hidden bg-[#050403] text-white"
        >
            <motion.div
                aria-hidden="true"
                className="hero-atmosphere absolute inset-[-3%] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${heroBg})` }}
                animate={shouldReduceMotion ? undefined : { scale: [1.02, 1.075], x: [0, -8], y: [0, -5] }}
                transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            />

            {/* Dark Overlay */}
            <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

            {/* Left Gradient */}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent lg:from-black/80 lg:via-black/30 lg:to-transparent" />

            <motion.div
                aria-hidden="true"
                className="hero-gold-haze pointer-events-none absolute inset-0"
                animate={shouldReduceMotion ? undefined : { opacity: [0.45, 0.88, 0.45] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.12)_0%,transparent_35%,rgba(0,0,0,.15)_72%,#050505_100%)]" />

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
                {!shouldReduceMotion && heroParticles.map((particle, index) => (
                    <motion.span
                        key={`${particle.x}-${particle.y}`}
                        className="absolute rounded-full bg-[#E8C879] shadow-[0_0_12px_rgba(232,200,121,.8)]"
                        style={{ left: particle.x, top: particle.y, width: particle.size, height: particle.size }}
                        animate={{ y: [-8, 10, -8], opacity: [0.12, 0.72, 0.12], scale: [0.7, 1.15, 0.7] }}
                        transition={{ duration: 3.8 + (index % 4) * 0.7, delay: (index % 6) * 0.35, repeat: Infinity, ease: "easeInOut" }}
                    />
                ))}
            </div>

            {!shouldReduceMotion && (
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-1/2 left-0 z-[3] w-[18vw] rotate-[18deg] bg-gradient-to-r from-transparent via-[#FFE7A3]/20 to-transparent blur-md"
                    initial={{ x: "-25vw", opacity: 0 }}
                    animate={{ x: "125vw", opacity: [0, 0.8, 0] }}
                    transition={{ duration: 2.6, delay: 0.35, ease: [0.2, 0.7, 0.25, 1] }}
                />
            )}

            {/* Desktop */}
            <div className="relative z-10 hidden lg:block">
                <HeroDesktop />
            </div>

            {/* Tablet */}
            <div className="relative z-10 hidden sm:block lg:hidden">
                <HeroTablet />
            </div>

            {/* Mobile */}
            <div className="relative z-10 block sm:hidden">
                <HeroMobile />
            </div>

            {/* Bottom Dark Fade */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-56 w-full bg-gradient-to-b from-transparent via-black/30 to-[#050505]" />

            {/* Golden Ambient */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-36 w-[650px] -translate-x-1/2 rounded-full bg-[#C89B3C]/8 blur-[130px]" />

            {/* Premium Shadow */}
            <div
                className="pointer-events-none absolute bottom-0 left-0 z-10 h-40 w-full"
                style={{
                    background:
                        "linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.55) 40%, transparent 100%)",
                }}
            />

            {/* Golden Highlight */}
            <div
                className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-20 w-[900px] -translate-x-1/2"
                style={{
                    background:
                        "radial-gradient(ellipse at center, rgba(200,155,60,0.08) 0%, rgba(200,155,60,0.03) 40%, transparent 75%)",
                    filter: "blur(40px)",
                }}
            />

            <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-medium uppercase tracking-[0.32em] text-white/45 md:flex">
                <span>Scroll to discover</span>
                <motion.span
                    className="h-7 w-px bg-gradient-to-b from-[#D6AD50] to-transparent"
                    animate={shouldReduceMotion ? undefined : { scaleY: [0.55, 1, 0.55], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>
        </section>
    );
});

Hero.displayName = "Hero";

export default Hero;
