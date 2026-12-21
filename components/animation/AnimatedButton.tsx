"use client"

import { motion, useReducedMotion } from "framer-motion";

export default function AnimatedButton({ children }: { children: React.ReactNode }) {
    const shouldReduceMotion = useReducedMotion()

    return (
        <motion.div
        className="inline-block rounded-lg transition-[filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:brightness-105 active:brightness-95 focus-within:brightness-105 motion-reduce:transition-none"
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 26, mass: 0.7 }}
        >
        {children}
        </motion.div>
    );
}
