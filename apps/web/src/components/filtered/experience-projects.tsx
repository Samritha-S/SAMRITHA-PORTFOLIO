"use client";

import React, { useState, useEffect } from "react";
import { Briefcase, Building2, ExternalLink, Trophy, Compass } from "lucide-react";
import { GithubIcon } from "@/components/shared/icons";
import { KokonutCard } from "@/components/kokonutui/card";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  award?: string;
  badge?: string;
  featured?: boolean;
}

const FEATURED_TITLES = new Set([
  "KHATA",
  "Saans",
  "RippleGuard",
  "FlawScope",
  "Utsav Planner",
  "StadiumPulse",
]);

const projects: ProjectItem[] = [
  {
    id: "khata",
    title: "KHATA",
    category: "GenAI & Web",
    description:
      "Voice-first operational memory and Bahi-Khata business ledger for neighbourhood Indian kirana retailers. Turns everyday speech across English, Hindi, and regional code-mixing into structured credit, commitment, missed-demand, delivery, and stock records gated behind explicit Parchi confirmation slips.",
    tags: ["Python", "JavaScript", "Voice AI", "Docker", "Vercel"],
    repoUrl: "https://github.com/Samritha-S/build-for-bharat-voice",
    demoUrl: "https://voice-khata-one.vercel.app",
    featured: true,
  },
  {
    id: "saans",
    title: "Saans",
    category: "GenAI & Web",
    description:
      "Full-stack GenAI PWA helping families plan their day around severe winter smog and urban air pollution — combining local air quality, low-emission routines, indoor air hacks, and privacy-first neighbourhood totals in a modular React + FastAPI monorepo with versioned prompts.",
    tags: ["React", "Vite", "TypeScript", "FastAPI", "Docker"],
    repoUrl: "https://github.com/Samritha-S/saans",
    demoUrl: "https://saans-murex.vercel.app",
    featured: true,
  },
  {
    id: "rippleguard",
    title: "RippleGuard",
    category: "Data & ML",
    description:
      "Explainable open-source dependency-risk intelligence and blast-radius simulator (UN SDG 9). Maps, scores, and simulates compromise propagation across npm and PyPI dependency graphs to highlight high-impact supply-chain risk.",
    tags: ["Python", "Graph Intelligence", "Supply Chain", "Risk Scoring"],
    repoUrl: "https://github.com/Samritha-S/RIPPLEGUARD",
    demoUrl: "https://rippleguard.streamlit.app/",
    award: "UN SDG 9",
    featured: true,
  },
  {
    id: "flawscope",
    title: "FlawScope",
    category: "Data & ML",
    description:
      "Speech analytics and temporal flaw grounding prototype that compares spoken deliveries against reference deliveries for objective, acoustically grounded oral performance feedback in an interactive Streamlit app.",
    tags: ["Python", "Streamlit", "Speech Analytics", "Audio"],
    repoUrl: "https://github.com/Samritha-S/FLAWSCOPE",
    demoUrl: "https://flawscope.streamlit.app/",
    featured: true,
  },
  {
    id: "utsav-planner",
    title: "Utsav Planner",
    category: "GenAI & Web",
    description:
      "AI-powered event planning assistant for Indian celebrations and community gatherings, built for Hack2skill PromptWars with FastAPI, Google Gemini 2.5 Flash, and an automated GitHub Actions CI pipeline.",
    tags: ["Python", "FastAPI", "Gemini 2.5 Flash", "JavaScript", "CI/CD"],
    repoUrl: "https://github.com/Samritha-S/UTSAV",
    demoUrl: "https://utsav-phi-self.vercel.app",
    award: "PromptWars Hackathon",
    featured: true,
  },
  {
    id: "stadiumpulse",
    title: "StadiumPulse",
    category: "GenAI & Web",
    description:
      "AI-assisted crowd safety intelligence system for FIFA World Cup 2026 stadium operations, modeling concourse, gate, and access-route capacities to support crowd-crush prevention and live operational awareness.",
    tags: ["Python", "JavaScript", "Crowd Safety", "Vercel"],
    repoUrl: "https://github.com/Samritha-S/STADIUMPULSE",
    demoUrl: "https://stadiumpulse-eight.vercel.app",
    award: "PromptWars Virtual",
    featured: true,
  },
  {
    id: "votewise-ai",
    title: "VoteWise AI",
    category: "GenAI & Web",
    description:
      "Intelligent civic engagement platform powered by Google Gemini across 6 Indian languages — fact-checking electoral myths and providing transparent access to candidate financial and criminal records.",
    tags: ["TypeScript", "JavaScript", "Gemini", "Docker", "Cloud Run"],
    repoUrl: "https://github.com/Samritha-S/VoteWise-AI",
  },
  {
    id: "stadianav",
    title: "StadiaNav",
    category: "GenAI & Web",
    description:
      "Smart stadium digital twin integrating real-time SOS synchronization, AI-driven crowd intelligence, FanZone interactions, and a centralized admin platform for live event decision-making.",
    tags: ["TypeScript", "Python", "Docker", "Vercel"],
    repoUrl: "https://github.com/Samritha-S/STADIANAVI-APPLICATION",
    demoUrl: "https://stadianav-digital-twin.vercel.app",
  },
  {
    id: "imprint",
    title: "Imprint",
    category: "GenAI & Web",
    description:
      "Carbon footprint tracker for India featuring bill and receipt scanning, habit tracking, localized community comparisons, and an interactive agentic AI companion named Pip.",
    tags: ["JavaScript", "TypeScript", "Docker", "Agentic AI"],
    repoUrl: "https://github.com/Samritha-S/IMPRINT",
  },
  {
    id: "roadsos",
    title: "RoadSOS",
    category: "GenAI & Web",
    description:
      "Offline-first emergency road-safety SOS mobile application built with Flutter, Dart, SQLite, and Google Gemini.",
    tags: ["Flutter", "Dart", "SQLite", "Kotlin", "Gemini"],
    repoUrl: "https://github.com/Samritha-S/ROADSOS",
  },
  {
    id: "codeimpact-4096mb",
    title: "CodeImpact (4096mb)",
    category: "Data & ML",
    description:
      "Backend and AI reasoning engine slice of CodeImpact (HB-26 Hack Battle) — focused on codebase ingestion and chunking for semantic code search and drift-aware auditing.",
    tags: ["Python", "Ingestion & Chunking", "Developer Tooling"],
    repoUrl: "https://github.com/Samritha-S/4096mb",
    award: "HB-26 Hack Battle",
  },
  {
    id: "abtalks",
    title: "ABTalks",
    category: "GenAI & Web",
    description:
      "Redesign of the ABTalks 60-day coding challenge platform for Indian college students, built with Next.js 15 and deployed on Vercel.",
    tags: ["Next.js 15", "JavaScript", "CSS", "Vercel"],
    repoUrl: "https://github.com/Samritha-S/ABTalks",
    demoUrl: "https://ab-talks-ruddy.vercel.app",
  },
  {
    id: "smart-library-portal",
    title: "Smart Library Portal",
    category: "GenAI & Web",
    description:
      "Library book availability portal built with TypeScript and PL/pgSQL and deployed on Vercel.",
    tags: ["TypeScript", "PL/pgSQL", "JavaScript", "Vercel"],
    repoUrl: "https://github.com/Samritha-S/Smart-Library-Book-Availability-Portal",
    demoUrl: "https://libre-nine-rose.vercel.app",
  },
  {
    id: "anti-procrastination-room",
    title: "Anti-Procrastination Room",
    category: "Data & ML",
    description:
      "First Python project — a lightweight gamified study companion built with Tkinter to help stay focused while studying.",
    tags: ["Python", "Tkinter"],
    repoUrl: "https://github.com/Samritha-S/Anti-Procrastination-Room",
  },
  {
    id: "samritha-portfolio",
    title: "Samritha Portfolio",
    category: "GenAI & Web",
    description:
      "This dual-mode interactive personal archive and technical portfolio monorepo built with Next.js, React, TypeScript, Tailwind CSS, and Supabase.",
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "Supabase"],
    repoUrl: "https://github.com/Samritha-S/SAMRITHA-PORTFOLIO",
    demoUrl: "https://samritha-s.vercel.app",
  },
];

import { useView } from "@/context/view-context";
import ConstellationField from "@/components/kokonutui/constellation-field";

interface RawProject {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string | string[];
  demo_url?: string | null;
  repo_url?: string | null;
  award?: string | null;
  badge?: string | null;
}

export function ExperienceProjects() {
  const { liveContent } = useView();
  const [filter, setFilter] = useState("Featured");
  const [projectList, setProjectList] = useState<ProjectItem[]>(projects);

  useEffect(() => {
    if (liveContent.projects.length > 0) {
      setProjectList(
        liveContent.projects.map((p: RawProject) => ({
          id: p.id,
          title: p.title,
          category: p.category,
          description: p.description,
          tags: typeof p.tags === "string" ? p.tags.split(",").map((t: string) => t.trim()) : p.tags,
          demoUrl: p.demo_url || undefined,
          repoUrl: p.repo_url || undefined,
          award: p.award || undefined,
          badge: p.badge || undefined,
          featured: FEATURED_TITLES.has(p.title),
        }))
      );
    }
  }, [liveContent.projects]);

  const categories = ["Featured", "GenAI & Web", "Data & ML", "All Projects"];

  const filteredProjects =
    filter === "Featured"
      ? projectList.filter((p) => p.featured)
      : filter === "All Projects"
        ? projectList
        : projectList.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 section-elevated relative overflow-hidden">
      <ConstellationField
        className="absolute inset-0 pointer-events-none"
        backgroundColor="transparent"
        density={12000}
        connectionDistance={135}
        speed={0.10}
      />
      <div className="max-w-6xl mx-auto space-y-20 relative z-10">
        {/* ================= EXPERIENCE SECTION ================= */}
        <div>
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-mono flex items-center justify-center gap-2">
              <Briefcase className="w-3.5 h-3.5" />
              Professional Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] mt-3">
              Experience
            </h2>
            <div className="gold-hairline w-24 mx-auto mt-4" />
          </div>

          <div className="rounded-2xl p-6 sm:p-8 bg-[#011627] border border-[var(--accent-gold)]/40 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)] font-semibold">
                  June to August 2026
                </span>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mt-1">
                  Founder&apos;s Office Intern
                </h3>
                <div className="flex items-center gap-2 text-sm text-[var(--text-primary)]/80 mt-1">
                  <Building2 className="w-4 h-4 text-[var(--accent-gold)]" />
                  <span>Imagivite Technology Pvt. Ltd.</span>
                </div>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-[var(--bg-base)] border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] self-start sm:self-auto">
                Tamil Nadu, India
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Ride-Hailing Venture */}
              <div className="p-5 rounded-xl bg-[#0B2034] border border-[var(--border-subtle)] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)] font-semibold">
                  <Compass className="w-3.5 h-3.5" />
                  Ride-Hailing Venture (Tamil Nadu)
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-primary)]/85 leading-relaxed list-disc list-inside">
                  <li>Authored Business Requirements Documents (BRDs) and Product Requirements Documents (PRDs).</li>
                  <li>Validated Tiruppur as the lead launch city.</li>
                  <li>Produced comprehensive strategy work: Tiruppur/Erode launch plan, a Rapido-modeled subscription structure, and seven formal strategy documents in total.</li>
                </ul>
              </div>

              {/* Bookymet Platform */}
              <div className="p-5 rounded-xl bg-[#0B2034] border border-[var(--border-subtle)] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)] font-semibold">
                  <Briefcase className="w-3.5 h-3.5" />
                  Bookymet (Turf-Booking Platform)
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-primary)]/85 leading-relaxed list-disc list-inside">
                  <li>QA testing: identified GPS override errors, mid-checkout state mutation bugs, and paywall blockers.</li>
                  <li>Provided structured QA and UX feedback, including a loyalty tier redesign.</li>
                </ul>
              </div>
            </div>

            {/* Across Both Initiatives */}
            <div className="p-5 rounded-xl bg-[#0B2034] border border-[var(--accent-gold)]/20">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-gold)] font-semibold block mb-2">
                Across Both Ventures
              </span>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-primary)]/90 leading-relaxed list-disc list-inside">
                <li>Led user research that surfaced four structural gaps.</li>
                <li>Participated in core business strategy discussions.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ================= PROJECTS SECTION ================= */}
        <div>
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-mono">
              Engineering & Prototypes
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] mt-3">
              Projects
            </h2>
            <div className="gold-hairline w-24 mx-auto mt-4" />
            <p className="text-sm text-[var(--text-primary)]/80 max-w-xl mx-auto mt-4 leading-relaxed">
              Technical projects, hackathon prototypes, system architectures, and engineering builds.
            </p>

            {/* Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    filter === c
                      ? "bg-[var(--accent-gold)] text-[#011627] font-semibold shadow-[0_0_12px_var(--gold-glow)]"
                      : "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]/70 hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)]/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <KokonutCard
                key={project.id}
                glow
                className="flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-gold)]">
                      {project.category}
                    </span>
                    {project.award && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--accent-gold)] px-2 py-0.5 rounded-full bg-[var(--bg-base)] border border-[var(--accent-gold)]/30">
                        <Trophy className="w-3 h-3" />
                        {project.award}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-primary)]/80 leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-base)]/80 text-[var(--text-primary)]/80 border border-[var(--border-subtle)] font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  {(project.demoUrl || project.repoUrl) && (
                    <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[var(--accent-gold)] hover:underline font-medium"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live System
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[var(--text-primary)]/70 hover:text-[var(--accent-gold)] font-medium transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          Source Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </KokonutCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}