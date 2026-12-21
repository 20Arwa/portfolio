"use client";

import { motion, useReducedMotion } from "framer-motion";

type AnimatedItemProps = {
  children: React.ReactNode;
  className?: string;
  index?: number;
  delay?: number;
  maxDelay?: number;
};

export default function StaggerAnimation({
  children,
  className = "",
  index = 0,
  delay = 0.035,
  maxDelay = 0.24,
}: AnimatedItemProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      data-motion-reveal
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: Math.min(index * delay, maxDelay), ease: "easeOut" }}
      >
      {children}
    </motion.div>
  );
}
