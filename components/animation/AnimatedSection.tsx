"use client"

import { motion } from "framer-motion";

export default function AnimatedSection({
    children,
    className = "",
    id = "",
    }: {
    children: React.ReactNode;
    className?: string;
    id?: string;
    }) {
    return (
      <section id={id} className={className}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </section>
    );
}