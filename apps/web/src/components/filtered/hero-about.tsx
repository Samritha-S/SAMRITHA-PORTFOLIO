"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Terminal, Code2, ArrowDown } from "lucide-react";
import { ParticleButton } from "@/components/kokonutui/particle-button";
import ConstellationField from "@/components/kokonutui/constellation-field";
import { useView } from "@/context/view-context";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function FilteredHeroAbout() {
  const { settings, sections } = useView();
  const shouldReduceMotion = useReducedMotion();

  const title = settings?.filtered_hero_title || "Samritha S";
  const subtitle =
    settings?.filtered_hero_subtitle ||
    "Computer Science Engineering student at Sona College of Technology, Salem, Tamil Nadu. Expected graduation 2029.";
  const bio =
    settings?.filtered_hero_bio ||
    "Builds GenAI, web and data projects, mostly at hackathons, using Antigravity, Next.js/React, FastAPI and Gemini. Interested in entrepreneurship around MSME-scale problems.";
  const about = sections.about.filtered;

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0.2 : 0.6,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  return (
    <>
      {/* 1. Hero Section */}
      <section
        className="min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-28 lg:pb-12 px-6 sm:px-10 lg:pl-24 lg:pr-8 section-base flex items-center justify-center relative overflow-hidden"
      >
        <ConstellationField
          className="absolute inset-0 pointer-events-none opacity-80"
          backgroundColor="transparent"
          density={11500}
          connectionDistance={135}
          speed={0.09}
        />
        <div className="max-w-[1200px] mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,464px)_minmax(0,1fr)] items-center gap-10 sm:gap-12 lg:gap-8 xl:gap-10">
            {/* Left: Existing Tech Hero Introduction */}
            <div className="max-w-[464px] mx-auto lg:mx-0 text-center lg:text-left">
              {/* Engineering Pill */}
              <motion.div
                {...fadeUp(0.05)}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-elevated)]/80 border border-[var(--accent-gold)]/40 text-xs text-[var(--accent-gold)] mb-6 font-mono shadow-sm backdrop-blur-sm"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>{about.pill}</span>
              </motion.div>

              {/* Dynamic Copy */}
              <motion.h1
                {...fadeUp(0.16)}
                className="font-serif text-4xl sm:text-5xl xl:text-6xl font-normal text-[var(--text-primary)] tracking-tight leading-[1.12] mb-5"
              >
                {title}
              </motion.h1>

              <motion.div
                {...fadeUp(0.21)}
                className="gold-hairline w-32 mx-auto lg:mx-0 mb-5"
              />

              <motion.p
                {...fadeUp(0.27)}
                className="font-serif text-lg sm:text-2xl text-[var(--accent-gold)] mb-5"
              >
                {subtitle}
              </motion.p>

              <motion.p
                {...fadeUp(0.38)}
                className="text-sm sm:text-base text-[var(--text-primary)]/80 leading-relaxed mb-6"
              >
                {bio}
              </motion.p>

              {/* Community Roles Badge */}
              <motion.div
                {...fadeUp(0.47)}
                className="inline-block font-mono text-xs text-[var(--accent-gold)] tracking-wider uppercase border-y border-[var(--accent-gold)]/30 py-2 px-5 mb-8"
              >
                {about.badge}
              </motion.div>

              <motion.div
                {...fadeUp(0.56)}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <motion.a
                  href="#projects"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="inline-block"
                >
                  <ParticleButton variant="gold" className="shadow-md hover:shadow-lg transition-all duration-300">
                    <Code2 className="w-4 h-4" />
                    View Engineering Projects
                  </ParticleButton>
                </motion.a>
                <motion.a
                  href="#about"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="px-6 py-2.5 rounded-full border border-[var(--accent-secondary)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-base)]/60 hover:bg-[var(--bg-elevated)] transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow-md"
                >
                  Background
                  <ArrowDown className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                </motion.a>
              </motion.div>
            </div>

            {/* Right: Complete Tech Scrapbook Collage */}
            <motion.div
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.96,
                y: shouldReduceMotion ? 0 : 10,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.75,
                delay: shouldReduceMotion ? 0 : 0.2,
                ease: EASE_EDITORIAL,
              }}
              className="flex items-center justify-center"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -4.5, 0, 4.5, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 7,
                        delay: 0.95,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                className="w-full flex items-center justify-center"
              >
                <Image
                  src="/collage/tech-collage-v4.png"
                  alt="Samritha's tech scrapbook collage"
                  width={1024}
                  height={768}
                  priority
                  className="w-full max-w-md sm:max-w-lg lg:max-w-[700px] h-auto object-contain select-none"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. About Section: On Blue Noir (section-base) */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 section-base relative border-t border-[var(--border-subtle)]/40 overflow-hidden">
        <ConstellationField
          className="absolute inset-0 pointer-events-none"
          backgroundColor="transparent"
          density={10000}
          connectionDistance={130}
          speed={0.12}
        />
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-mono">
              Technical Background
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] mt-3">
              About Samritha
            </h2>
            <div className="gold-hairline w-24 mx-auto mt-4" />
          </div>

          <div className="space-y-6">
            {about.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-[var(--text-primary)]/90 leading-relaxed">
                {p}
              </p>
            ))}

            <div className="rounded-xl p-6 sm:p-8 font-mono text-xs sm:text-sm bg-[#1F2F32] border border-[var(--accent-gold)]/40 relative overflow-hidden shadow-md">
              <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-mono block mb-2 font-semibold">
                Community Leadership
              </span>
              <p className="text-[var(--text-primary)]">
                • GSSoC Campus Ambassador
              </p>
              <p className="mt-1 text-[var(--text-primary)]">
                • Google Student Ambassador
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
