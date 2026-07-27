"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: string;
}

export function Card({
  children,
  className,
  hover = true,
  gradient,
}: CardProps) {
  return (
    <motion.div
      className={cn(
        "relative rounded-2xl border border-white/[0.06] bg-[#18181B]/80 backdrop-blur-xl overflow-hidden",
        hover && "cursor-pointer",
        className
      )}
      whileHover={
        hover
          ? {
              y: -6,
              borderColor: "rgba(255,255,255,0.12)",
              boxShadow: "0 20px 40px -12px rgba(0,0,0,0.5)",
            }
          : undefined
      }
      transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {gradient && (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-60 pointer-events-none",
            gradient
          )}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
