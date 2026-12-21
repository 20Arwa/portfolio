"use client"

import { motion, useReducedMotion } from "framer-motion";

export function AnimatedReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      data-motion-reveal
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function AnimatedSection({
    children,
    className = "",
    id = "",
    }: {
    children: React.ReactNode;
    className?: string;
    id?: string;
    }) {
    const shouldReduceMotion = useReducedMotion()

    return (
      <section id={id} className={className}>
        <motion.div
          data-motion-reveal
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </section>
    );
}
