"use client"

import { motion } from "framer-motion";

export default function AnimatedButton({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
        className="inline-block rounded-lg"
        whileHover={{boxShadow: "0px 0px 25px rgba(147, 51, 234, 0.35)", scale: 1.03}}
        whileTap={{scale: 0.98,}}
        transition={{duration: 0.25, ease: "easeOut",}}
        >
        {children}
        </motion.div>
    );
}