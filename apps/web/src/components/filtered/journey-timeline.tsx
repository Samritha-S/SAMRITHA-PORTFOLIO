"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Code2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export interface TechMilestone {
  id: string;
  year: string;
  title: string;
  story: string;
}

const defaultFilteredMilestones: TechMilestone[] = [
  {
    id: "f1",
    year: "2025",
    title: "The First Build",
    story:
      "Where curiosity turned into code. My journey started with Python and a small project called Anti-Procrastination Room, a gamified study companion built with Tkinter. It was my first attempt at turning an everyday problem into something functional. What started as learning to code gradually became an interest in experimenting, building and figuring things out independently.",
  },
  {
    id: "f2",
    year: "2025–2026",
    title: "Beyond the Basics",
    story:
      "One interest was never going to be enough. I started exploring different corners of technology, from cricket analytics and speech processing to AI, sustainability and digital twins. Built projects like FlawScope, IPL Powerplay Score Prediction and CarbonTrace, experimenting with Python, data analysis, machine learning and application development. I also began exploring research, eventually publishing a sole-authored abstract on Digital Twins in Healthcare at AICTE-sponsored ICSHI 2026.",
  },
  {
    id: "f3",
    year: "2026",
    title: "Learning by Building, Competing by Creating",
    story:
      "Ideas, deadlines and a lot of building. Hackathons became an opportunity to take ideas beyond prototypes. Built DonorDash for Zayathon, earning a Consolation Prize, and secured first place at the Grand Finale of Titan's Odyssey. Became a Grand Finalist at CodeWars v3.0 and participated in design and innovation challenges, including Pixel Era, where I secured second place.",
  },
  {
    id: "f4",
    year: "2026",
    title: "A Bigger Playground",
    story:
      "From experimenting with tools to building complete products. Explored full-stack development and AI-assisted engineering through PromptWars Virtual. Completed six challenges, with five rankings released, including a best rank of #114. Built projects such as StadiumPulse, a generative-AI-powered stadium crowd-safety system, and StadiaNav, a solo-built interactive 3D stadium digital twin developed in a week using Google Antigravity.",
  },
  {
    id: "f5",
    year: "2026",
    title: "Building for the Real World",
    story:
      "Technology should solve problems beyond the screen. Built KHATA, a voice-first business management tool designed around the realities of small shopkeepers. Selected as a Grand Finalist at Scaler × Wispr Flow's India Runs on Voice 2026, among the top 500 teams from over 1 lakh registrations. Also gained industry exposure through a Founder's Office internship at Imagivite Technology, working on product QA, user research and business documentation.",
  },
  {
    id: "f6",
    year: "PRESENT",
    title: "Still Exploring",
    story:
      "Never quite done learning. Currently strengthening my foundations in Java, data structures and algorithms while exploring competitive programming, Cloud Computing and DevOps. Still building, questioning assumptions, exploring unfamiliar fields and looking for the next interesting problem to work on.",
  },
];

import { useView } from "@/context/view-context";
import ConstellationField from "@/components/kokonutui/constellation-field";

export function FilteredJourneyTimeline({
  milestones: propMilestones = defaultFilteredMilestones,
}: {
  milestones?: TechMilestone[];
}) {
  const { liveContent } = useView();
  const [milestones, setMilestones] = useState<TechMilestone[]>(propMilestones);

  useEffect(() => {
    if (liveContent.milestones.length > 0) {
      const filtered = liveContent.milestones.filter((m) => m.view === "filtered");
      if (filtered.length > 0) setMilestones(filtered);
    }
  }, [liveContent.milestones]);

  useEffect(() => {
    supabase
      .from("milestones")
      .select("*")
      .eq("view", "filtered")
      .order("display_order", { ascending: true })
      .then(
        ({ data }) => {
          if (data && data.length > 0) setMilestones(data);
        },
        () => {}
      );
  }, []);

  return (
    <section id="journey-tech" className="py-24 px-4 sm:px-6 lg:px-8 section-base relative overflow-hidden">
      <ConstellationField
        className="absolute inset-0 pointer-events-none"
        backgroundColor="transparent"
        density={11000}
        connectionDistance={135}
        speed={0.10}
      />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-mono">
            Engineering Evolution
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] mt-3">
            Technical Milestones
          </h2>
          <div className="gold-hairline w-24 mx-auto mt-4" />
          <p className="text-sm text-[var(--text-primary)]/80 max-w-lg mx-auto mt-4 leading-relaxed">
            The continuous evolution of technical craft, systems architecture, and engineering discipline.
          </p>
        </div>

        {/* Timeline Container with Glowing Gold Spine */}
        <div className="relative pl-8 sm:pl-36">
          {/* Continuous Glowing Gold Spine */}
          <div className="absolute left-2 sm:left-28 top-3 bottom-6 w-[2px] gold-spine rounded-full pointer-events-none" />

          <div className="space-y-12">
            {milestones.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                {/* Year Badge on the Left (for desktop) */}
                <div className="hidden sm:block absolute -left-36 top-1 text-right w-20">
                  <span className="font-mono text-sm font-semibold text-[var(--accent-primary)] tracking-wide group-hover:text-[var(--accent-gold)] transition-colors">
                    {item.year}
                  </span>
                </div>

                {/* Marker */}
                <div className="absolute -left-[30px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-sm bg-[var(--bg-base)] border-2 border-[var(--accent-gold)] shadow-[0_0_10px_var(--gold-glow)] group-hover:bg-[var(--accent-gold)] group-hover:shadow-[0_0_16px_var(--accent-gold)] transition-all duration-300 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-sm bg-[var(--accent-gold)] group-hover:bg-[var(--bg-base)]" />
                </div>

                {/* Content Card on Alternating Slate / Rosewood Surface */}
                <div
                  className={`p-6 sm:p-7 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60 transition-all duration-300 shadow-sm ${
                    index % 2 === 0
                      ? "bg-[var(--surface-dusk)]"
                      : "bg-[#1F2F32]"
                  }`}
                >
                  <div className="sm:hidden text-xs font-mono font-bold text-[var(--accent-primary)] mb-1.5">
                    {item.year}
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-2.5 flex items-center justify-between">
                    <span>{item.title}</span>
                    <Code2 className="w-4 h-4 text-[var(--accent-gold)]/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm text-[var(--text-primary)]/85 leading-relaxed font-sans">
                    {item.story}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
