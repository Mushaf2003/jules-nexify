"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

const Card = ({ children, className, animate = true }: CardProps) => {
  const content = (
    <div
      className={cn(
        "glass-dark p-6 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-colors duration-300",
        className
      )}
    >
      {children}
    </div>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -5 }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
};

export { Card };
