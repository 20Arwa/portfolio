"use client"

import { motion, useReducedMotion } from "framer-motion";

export default function HoverFloat({
    children,
    className,
    }: {
    children: React.ReactNode;
    className: string;
    }) {
    const shouldReduceMotion = useReducedMotion()

    return (
        <motion.div
        className={className}
        whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    );
}
