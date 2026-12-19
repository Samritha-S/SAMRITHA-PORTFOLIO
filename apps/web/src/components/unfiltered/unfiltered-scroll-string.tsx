"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function UnfilteredScrollStringWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hardware-optimized scroll tracking directly from Motion without layout thrashing
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end end"],
  });

  // Buttery-smooth spring momentum that glides effortlessly with Lenis smooth scroll
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.2,
    restDelta: 0.0005,
  });

  // Ribbon frames the left margin beside About, stays clear of the quote card, sweeps smoothly to center, and concludes at Journey
  const ribbonPath = `
    M 58 40
    C 48 100, 82 150, 82 210
    C 82 265, 38 275, 38 220
    C 38 170, 72 180, 62 290
    C 52 400, 72 510, 80 580
    C 86 636, 38 660, 38 600
    C 38 550, 72 565, 62 690
    C 52 800, 72 930, 80 1000
    C 86 1056, 38 1080, 38 1020
    C 38 970, 72 985, 62 1140
    C 54 1320, 220 1500, 500 1620
    C 575 1710, 575 1840, 500 1950
    C 425 2060, 425 2170, 500 2265
    C 548 2312, 548 2370, 500 2370
    C 462 2370, 472 2332, 500 2332
  `;

  return (
    <div ref={containerRef} className="relative w-full unfiltered-scroll-container">
      {/* Sleek satin calligraphy ribbon: frames About on the side, sweeps to middle, and concludes at Journey end */}
      <div
        className="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1000 2400"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Satin gold gradient with realistic fabric luster */}
            <linearGradient id="satinGoldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E5C38D" />
              <stop offset="30%" stopColor="#D4AF7A" />
              <stop offset="55%" stopColor="#FFF4DE" />
              <stop offset="80%" stopColor="#C59B63" />
              <stop offset="100%" stopColor="#D4AF7A" />
            </linearGradient>

            {/* Lightweight GPU-accelerated ribbon drop shadow */}
            <filter id="satinRibbonGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#1a0f24" floodOpacity="0.4" />
            </filter>
          </defs>

          {/* Layer 1: Soft ambient gold aura */}
          <motion.path
            d={ribbonPath}
            stroke="#D4AF7A"
            strokeWidth={7}
            strokeOpacity={0.22}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength }}
          />

          {/* Layer 2: Main Satin Ribbon Band (tactile width & luster) */}
          <motion.path
            d={ribbonPath}
            stroke="url(#satinGoldRibbon)"
            strokeWidth={4}
            filter="url(#satinRibbonGlow)"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength }}
          />

          {/* Layer 3: Silk shimmer highlight along the ribbon crest */}
          <motion.path
            d={ribbonPath}
            stroke="#FFFDF7"
            strokeWidth={1.2}
            strokeOpacity={0.85}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength }}
          />
        </svg>
      </div>

      {/* Page sections with transparent backgrounds so ribbon at z-0 is visible underneath */}
      <div className="relative z-10 [&_section]:!bg-transparent">{children}</div>
    </div>
  );
}
