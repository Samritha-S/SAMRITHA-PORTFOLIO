"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { supabase } from "@/lib/supabase";

export interface JourneyMilestone {
  id: string;
  year?: string;
  title: string;
  story: string;
}

const defaultUnfilteredMilestones: JourneyMilestone[] = [
  {
    id: "u1",
    title: "A Little Too Particular About Aesthetics",
    story:
      "I care about the little details, visual harmony, and making things feel just right. I love experimenting with design and finding beauty in the way things come together.",
  },
  {
    id: "u2",
    title: "Never Taking Things at Face Value",
    story:
      "I'm naturally curious and tend to question things rather than simply accept them. I love understanding the why behind things, challenging assumptions, and looking at ideas from different perspectives.",
  },
  {
    id: "u3",
    title: "Never Quite Just One Thing",
    story:
      "I have a hard time sticking to just one interest. I enjoy exploring different fields, picking up unfamiliar skills, and finding connections between things that don't necessarily seem related.",
  },
  {
    id: "u4",
    title: "Still Figuring Things Out",
    story:
      "I have big ambitions, plenty of questions, and a lot left to discover. I'm learning to embrace the uncertainty, enjoy the process, and let myself grow along the way.",
  },
];

import { useView } from "@/context/view-context";

export function UnfilteredJourneyTimeline({
  milestones: propMilestones = defaultUnfilteredMilestones,
}: {
  milestones?: JourneyMilestone[];
}) {
  const { liveContent } = useView();
  const [milestones, setMilestones] = useState<JourneyMilestone[]>(propMilestones);

  useEffect(() => {
    if (liveContent.milestones.length > 0) {
      const unfiltered = liveContent.milestones.filter((m) => m.view === "unfiltered");
      if (unfiltered.length > 0) setMilestones(unfiltered);
    }
  }, [liveContent.milestones]);

  useEffect(() => {
    supabase
      .from("milestones")
      .select("*")
      .eq("view", "unfiltered")
      .order("display_order", { ascending: true })
      .then(({ data }) => {
        if (data && data.length > 0) setMilestones(data);
      });
  }, []);

  return (
    <section id="journey" className="py-24 px-4 sm:px-6 lg:px-8 section-base relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-medium">
            Personal Milestones
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] mt-3">
            The Journey
          </h2>
          <div className="gold-hairline w-24 mx-auto mt-4" />
          <p className="text-sm text-[var(--text-primary)]/80 max-w-lg mx-auto mt-4 leading-relaxed">
            Not a checklist of accolades, but the chapters that shaped how I see the world.
          </p>
        </div>

        {/* Timeline Container with Glowing Gold Spine */}
        <div className="relative pl-8 sm:pl-12">
          {/* Continuous Glowing Gold Spine */}
          <div className="absolute left-2 sm:left-4 top-3 bottom-6 w-[2px] gold-spine rounded-full pointer-events-none" />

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
                {/* Glowing Gold Timeline Node */}
                <div className="absolute -left-[30px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[var(--bg-base)] border-2 border-[var(--accent-gold)] shadow-[0_0_10px_var(--gold-glow)] group-hover:bg-[var(--accent-gold)] group-hover:shadow-[0_0_16px_var(--accent-gold)] transition-all duration-300 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] group-hover:bg-[var(--bg-base)]" />
                </div>

                {/* Narrative Entry: Retained Deep Plum & Deep Forest with occasional Light Lavender */}
                {(() => {
                  const isLavender = index % 3 === 2;
                  const cardBg = isLavender
                    ? "bg-[var(--surface-lavender)] text-[var(--text-primary)] border-[var(--accent-primary)]/25"
                    : index % 2 === 0
                      ? "bg-[var(--surface-plum)] text-[var(--text-on-dark)] border-[var(--accent-secondary)]/35"
                      : "bg-[var(--surface-forest)] text-[var(--text-on-dark)] border-[var(--accent-secondary)]/35";
                  return (
                    <div
                      className={`p-6 sm:p-7 rounded-xl border hover:border-[var(--accent-gold)] transition-all duration-300 shadow-md relative ${cardBg}`}
                    >
                      <h3 className={`font-serif text-xl font-medium mb-2.5 flex items-center justify-between ${isLavender ? "text-[var(--text-primary)]" : "text-[var(--text-on-dark)]"}`}>
                        <span>{item.title}</span>
                        <Sparkles className="w-4 h-4 text-[var(--accent-gold)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <p className={`text-sm leading-relaxed font-sans ${isLavender ? "text-[var(--text-primary)]/85" : "text-[var(--text-on-dark)]/85"}`}>
                        {item.story}
                      </p>
                    </div>
                  );
                })()}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
