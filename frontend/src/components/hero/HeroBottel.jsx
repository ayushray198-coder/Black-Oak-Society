import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import bottle from "../../assets/images/bottle.png";

function HeroBottle() {
    const bottleRef = useRef(null);
    const isInView = useInView(bottleRef, { once: true, amount: 0.2 });
    const shouldReduceMotion = useReducedMotion();
    const pointerX = useSpring(useMotionValue(0), { stiffness: 90, damping: 18, mass: 0.7 });
    const pointerY = useSpring(useMotionValue(0), { stiffness: 90, damping: 18, mass: 0.7 });
    const rotateY = useTransform(pointerX, [-1, 1], [-6, 6]);
    const rotateX = useTransform(pointerY, [-1, 1], [4, -4]);

    const handlePointerMove = (event) => {
        if (shouldReduceMotion || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
        pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
    };

    const resetPointer = () => {
        pointerX.set(0);
        pointerY.set(0);
    };

    return (
        <motion.div
            ref={bottleRef}
            className="hero-bottle-reveal relative flex w-full items-center justify-center"
            style={{ perspective: 1100 }}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 52, scale: 0.88, filter: "blur(12px)" }}
            animate={isInView || shouldReduceMotion ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : { opacity: 0, y: 52, scale: 0.88, filter: "blur(12px)" }}
            transition={{ duration: 1.35, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >

            {/* Background Golden Glow */}

            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-[#C89B3C]/20 blur-[120px] sm:h-[340px] sm:w-[340px] md:h-[420px] md:w-[420px] lg:h-[520px] lg:w-[520px] xl:h-[620px] xl:w-[620px]"
                animate={shouldReduceMotion || !isInView ? undefined : { scale: [0.92, 1.08, 0.92], opacity: [0.55, 0.9, 0.55] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
                aria-hidden="true"
                className="hero-bottle-orbit absolute h-[250px] w-[250px] rounded-full border border-[#D6AD50]/25 sm:h-[330px] sm:w-[330px] md:h-[410px] md:w-[410px] lg:h-[500px] lg:w-[500px] xl:h-[570px] xl:w-[570px]"
                animate={shouldReduceMotion || !isInView ? undefined : { rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                aria-hidden="true"
                className="hero-bottle-orbit-inner absolute h-[220px] w-[220px] rounded-full border border-[#D6AD50]/15 sm:h-[290px] sm:w-[290px] md:h-[360px] md:w-[360px] lg:h-[440px] lg:w-[440px] xl:h-[500px] xl:w-[500px]"
                animate={shouldReduceMotion || !isInView ? undefined : { rotate: -360 }}
                transition={{ duration: 58, repeat: Infinity, ease: "linear" }}
            />

            {/* Bottle */}

            <motion.img
                src={bottle}
                alt="Black Oak Society Premium Whisky Bottle"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className="hero-bottle-image relative z-10 w-[160px] select-none object-contain drop-shadow-[0_45px_80px_rgba(0,0,0,.65)] will-change-transform sm:w-[210px] md:w-[265px] lg:w-[365px] xl:w-[440px] 2xl:w-[510px]"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                animate={shouldReduceMotion || !isInView ? undefined : { y: [0, -13, 0], rotateZ: [0, 0.8, 0] }}
                transition={{ y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" }, rotateZ: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
            />

            {/* Ground Glow */}

            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 h-8 w-40 rounded-full bg-[#C89B3C]/18 blur-3xl sm:w-52 md:w-64 lg:w-72 xl:w-80"
                animate={shouldReduceMotion || !isInView ? undefined : { scaleX: [0.9, 1.12, 0.9], opacity: [0.35, 0.7, 0.35] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />

        </motion.div>
    );
}

export default HeroBottle;
