import { motion, useReducedMotion } from "framer-motion";

function ScrollReveal({
    children,
    className = "",
    delay = 0,
    distance = 28,
    scale = 0.99,
    amount = 0.18,
}) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            initial={shouldReduceMotion ? false : { opacity: 0, y: distance, scale }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount }}
            transition={shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.8, delay, ease: [0.2, 0.75, 0.25, 1] }}
        >
            {children}
        </motion.div>
    );
}

export default ScrollReveal;
