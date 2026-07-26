"use client";

import { motion } from "framer-motion";

type AnimatedItemProps = {
  children: React.ReactNode;
  className?: string;
  index?: number;
  delay?: number;
};

export default function StaggerAnimation({
  children,
  className = "",
  index = 0,
  delay = 0.15,
}: AnimatedItemProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{duration: 0.4, delay: index * delay,}}
      >
      {children}
    </motion.div>
  );
}