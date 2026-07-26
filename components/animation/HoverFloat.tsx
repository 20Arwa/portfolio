"use client"

import { motion } from "framer-motion";

export default function HoverFloat({
    children,
    className,
    }: {
    children: React.ReactNode;
    className: string;
    }) {
    return (
        <motion.div
        className={className}
        whileHover={{y: -4, scale: 1.08,}}
        transition={{type: "spring", stiffness: 300, damping: 15,}}
      >
        {children}
      </motion.div>
    );
}