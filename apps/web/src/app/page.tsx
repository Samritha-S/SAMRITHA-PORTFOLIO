"use client";

import React from "react";
import { useView } from "@/context/view-context";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
// Temporarily taken down from the site UI — uncomment to restore:
// import { BlogSection } from "@/components/shared/blog-section";
// import { PhotoGallery } from "@/components/shared/photo-gallery";
import { ContactSection } from "@/components/shared/contact-section";
// import { SHOW_WRITTEN_WORD, SHOW_PHOTO_GALLERY } from "@/lib/feature-flags";

// Unfiltered Components
import { UnfilteredHero, UnfilteredAbout } from "@/components/unfiltered/hero-about";
import { SparkleCursor } from "@/components/unfiltered/sparkle-cursor";
import { UnfilteredScrollStringWrapper } from "@/components/unfiltered/unfiltered-scroll-string";
import { UnfilteredJourneyTimeline } from "@/components/unfiltered/journey-timeline";
import { InterestsSection } from "@/components/unfiltered/interests-section";
import { WallSection } from "@/components/unfiltered/wall-section";

// Filtered Components
import { FilteredHeroAbout } from "@/components/filtered/hero-about";
import GlowCursor from "@/components/filtered/glow-cursor";
import { FilteredJourneyTimeline } from "@/components/filtered/journey-timeline";
import { ExperienceProjects } from "@/components/filtered/experience-projects";
import { SkillsSection } from "@/components/filtered/skills-section";
import { CompetitiveProgrammingSection } from "@/components/filtered/competitive-programming";
import { GitHubSection } from "@/components/filtered/github-section";
import { ResumeSection } from "@/components/filtered/resume-section";

export default function Home() {
  const { isFiltered } = useView();

  return (
    <div className="relative min-h-screen selection:bg-[var(--accent-gold)] selection:text-[var(--text-dark)] bg-[var(--bg-base)]">
      {/* Top Fixed Header with Filter Toggle */}
      <Navbar />

      {/* Main Content Region with Signature Morph Transition */}
      <main className="relative">
        <AnimatePresence mode="wait">
          {!isFiltered ? (
            <motion.div
              key="unfiltered-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            >
              {/* Custom Pixel-Art Sparkle Cursor (Unfiltered only) */}
              <SparkleCursor />

              {/* 1. Hero (section-base) */}
              <UnfilteredHero />

              {/* Continuous String: starts from About and concludes at the end of the Journey */}
              <UnfilteredScrollStringWrapper>
                {/* 2. About Samritha */}
                <UnfilteredAbout />

                {/* 3. Journey (section-base with luminous gold spine) */}
                <UnfilteredJourneyTimeline />
              </UnfilteredScrollStringWrapper>

              {/* 4. Interests & Hobbies (section-elevated with bespoke module containers) */}
              <InterestsSection />

              {/* 5. Wall / Post a Note (section-base with organic staggered pinboard) */}
              <WallSection />

              {/* Temporarily taken down from the site UI — uncomment to restore: */}
              {/* 6. Photo Gallery (section-elevated with Skiper 49 Coverflow) */}
              {/* {SHOW_PHOTO_GALLERY && <PhotoGallery />} */}

              {/* 7. Personal Stories / Blog (section-base) */}
              {/* {SHOW_WRITTEN_WORD && <BlogSection />} */}

              {/* 8. Get in Touch (section-base) */}
              <ContactSection />
            </motion.div>
          ) : (
            <motion.div
              key="filtered-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            >
              {/* WebGL2 Glow Cursor (Tech view only) */}
              <GlowCursor
                color="#B49A68"
                intensity={1.3}
                trailWidth={3}
                linger={1.4}
                glow={1.2}
                clickBurst
                theme="dark"
                style={{
                  position: "fixed",
                  inset: 0,
                  width: "100vw",
                  height: "100vh",
                  pointerEvents: "none",
                  zIndex: 40,
                }}
              />

              {/* 1. Hero (section-base) & 2. About Samritha (section-elevated) */}
              <FilteredHeroAbout />

              {/* 3. Technical Milestones Journey (section-base with gold spine) */}
              <FilteredJourneyTimeline />

              {/* 4. Experience, Projects & Hackathons (section-elevated) */}
              <ExperienceProjects />

              {/* 5. Knowledge Inventory / Skills (section-base) */}
              <SkillsSection />

              {/* 6. Competitive Programming (section-elevated) */}
              <CompetitiveProgrammingSection />

              {/* 7. GitHub & Data Visualizations (section-base with Bklit UI) */}
              <GitHubSection />

              {/* 8. Resume / CV (section-elevated) */}
              <ResumeSection />

              {/* 9. Get in Touch (section-base) */}
              <ContactSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Shared Footer (section-base with hairline gold rule) */}
      <Footer />
    </div>
  );
}
