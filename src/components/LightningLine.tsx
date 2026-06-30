"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

export default function LightningLine({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  // Spring animation for smooth, liquid-like lightning growth
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });

  const height = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]); // Fade in when it starts

  return (
    <div ref={containerRef} className="relative w-full" style={{ position: "relative" }}>
      {children}
      
      {/* Background Track (Faint line) */}
      <div className="absolute left-4 md:left-[3.5rem] top-0 bottom-0 w-[1px] bg-white/5 z-50 pointer-events-none hidden sm:block" />
      
      {/* Glowing Lightning Line */}
      <motion.div 
        style={{ height, opacity }}
        className="absolute left-[15.5px] md:left-[55.5px] top-0 w-[2px] bg-gradient-to-b from-white via-neutral-200 to-transparent shadow-[0_0_20px_4px_rgba(255,255,255,0.4)] z-50 pointer-events-none hidden sm:block rounded-full origin-top"
      />
    </div>
  );
}
