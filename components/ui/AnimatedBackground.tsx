"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const orb1X = useTransform(springX, [0, 1], [-100, 100]);
  const orb1Y = useTransform(springY, [0, 1], [-80, 80]);
  const orb2X = useTransform(springX, [0, 1], [80, -80]);
  const orb2Y = useTransform(springY, [0, 1], [60, -60]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[#09090B]" />

      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full"
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent blur-3xl animate-pulse-slow" />
      </motion.div>

      <motion.div
        style={{ x: orb2X, y: orb2Y }}
        className="absolute -bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full"
      >
        <div className="w-full h-full rounded-full bg-gradient-to-tl from-violet-600/15 via-indigo-600/10 to-transparent blur-3xl animate-pulse-slow animation-delay-2000" />
      </motion.div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#09090B]" />

      <div className="absolute inset-0 scanlines opacity-60" />
    </div>
  );
}
