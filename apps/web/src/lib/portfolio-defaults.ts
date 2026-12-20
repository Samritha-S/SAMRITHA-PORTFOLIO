export interface PaletteTheme {
  bgBase: string;
  bgElevated: string;
  accentPrimary: string;
  accentSecondary: string;
  textPrimary: string;
  accentGold: string;
}

export interface ThemeConfig {
  unfiltered: PaletteTheme;
  filtered: PaletteTheme;
}

export interface AboutConfig {
  unfiltered: {
    pill: string;
    tagline: string;
    paragraphs: string[];
    quote: string;
  };
  filtered: {
    pill: string;
    badge: string;
    paragraphs: string[];
  };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CourseItem {
  code: string;
  title: string;
}

export interface SkillsConfig {
  currentlyLearning: string[];
  groups: SkillGroup[];
  courseworkTitle: string;
  coursework: CourseItem[];
}

export interface CompetitionItem {
  title: string;
  organization: string;
  status: string;
  participants?: string;
  ranks?: string[];
  note?: string;
}

export interface PublicationConfig {
  label: string;
  title: string;
  year: string;
  conference: string;
  authorship: string;
  topic: string;
}

export interface CompetitionsConfig {
  items: CompetitionItem[];
  publication: PublicationConfig;
}

export interface GitHubCard {
  eyebrow: string;
  badge: string;
  title: string;
  description: string;
}

export interface GitHubConfig {
  username: string;
  leetcodeUsername: string;
  handle: string;
  url: string;
  cards: GitHubCard[];
}

export interface ContactConfig {
  email: string;
  unfilteredEmail?: string;
  linkedin: string;
  github: string;
  instagram: string;
  twitter: string;
  filteredNote: string;
  unfilteredNote: string;
}

export interface PortfolioSections {
  theme: ThemeConfig;
  about: AboutConfig;
  skills: SkillsConfig;
  competitions: CompetitionsConfig;
  github: GitHubConfig;
  contact: ContactConfig;
}

export const DEFAULT_THEME: ThemeConfig = {
  unfiltered: {
    bgBase: "#F3F1E8",
    bgElevated: "#E1E7DC",
    accentPrimary: "#263B32",
    accentSecondary: "#E5D9C5",
    textPrimary: "#29372F",
    accentGold: "#B49A68",
  },
  filtered: {
    bgBase: "#011627",
    bgElevated: "#1F2F32",
    accentPrimary: "#496B59",
    accentSecondary: "#A58DB5",
    textPrimary: "#EAE9DF",
    accentGold: "#B49A68",
  },
};

export const DEFAULT_SECTIONS: PortfolioSections = {
  theme: DEFAULT_THEME,
  about: {
    unfiltered: {
      pill: "Unfiltered Personal Space",
      tagline: "I'm Samritha — but Sam works just fine.",
      paragraphs: [
        "I'm someone who's constantly observing, thinking, questioning, and imagining. I tend to notice little details that other people might overlook, and I have a habit of turning random thoughts into entire stories in my head.",
        "I'm drawn to things that have character — people with interesting stories, places that feel different, ideas that make me stop and think, and moments that somehow become memories.",
        "I'm still figuring out who I'm becoming, and I don't think I need to have the whole answer yet. There are plenty of things I want to experience, places I want to see, and versions of myself I haven't met yet.",
        "So this page is a small snapshot of me right now — not a finished version, just a work in progress.",
      ],
      quote: "And honestly, I think that's more interesting.",
    },
    filtered: {
      pill: "Computer Science Engineering • Sona College of Technology (2029)",
      badge: "GSSoC Campus Ambassador • Google Student Ambassador",
      paragraphs: [
        "Samritha S is a Computer Science Engineering student at Sona College of Technology in Salem, Tamil Nadu, with an expected graduation in 2029.",
        "She builds GenAI, web, and data projects—primarily developed during hackathons—working with Antigravity, Next.js/React, FastAPI, and Gemini.",
        "She is actively interested in entrepreneurship around MSME-scale problems and serves as both a GSSoC Campus Ambassador and a Google Student Ambassador.",
      ],
    },
  },
  skills: {
    currentlyLearning: [
      "Data Structures & Algorithms (DSA)",
      "Open Source Contributions",
      "Machine Learning (ML)",
    ],
    groups: [
      {
        category: "Languages",
        items: ["Python", "TypeScript", "JavaScript", "Java", "C", "Dart", "SQL / PL/pgSQL", "HTML / CSS"],
      },
      {
        category: "Frontend & Mobile",
        items: ["Next.js", "React", "Tailwind CSS", "Vite", "Flutter", "Streamlit", "Motion", "Tkinter"],
      },
      {
        category: "Backend & APIs",
        items: ["FastAPI", "Node.js", "Next.js API Routes", "REST APIs"],
      },
      {
        category: "AI & Data",
        items: ["Google Gemini API", "pandas", "NumPy", "Voice AI", "Speech Analytics", "OCR"],
      },
      {
        category: "Databases & Cloud",
        items: ["Supabase", "PostgreSQL", "SQLite", "Docker", "Vercel", "Google Cloud Run", "Cloudinary"],
      },
      {
        category: "Tools & Workflow",
        items: ["Git", "GitHub", "GitHub Actions", "Google Antigravity", "pnpm", "VS Code"],
      },
    ],
    courseworkTitle: "Current Coursework (Semester 4)",
    coursework: [
      { code: "U23CS401", title: "Design and Analysis of Algorithms" },
      { code: "U23CS402", title: "Software Engineering" },
      { code: "U23CS403", title: "Database Management Systems" },
      { code: "U23EC407", title: "Embedded System Design" },
      { code: "U23MAT401B", title: "Numerical Methods" },
    ],
  },
  competitions: {
    items: [
      {
        title: "Zayathon",
        organization: "Hackathon",
        status: "Consolation Prize",
        note: "Built DonorDash.",
      },
      {
        title: "CodeWars v3.0",
        organization: "Competitive Coding",
        status: "Grand Finalist",
      },
      {
        title: "Pixel Era UI/UX Challenge",
        organization: "UI/UX Design Challenge",
        status: "2nd Place",
      },
      {
        title: "PromptWars Virtual",
        organization: "Google for Developers x H2S",
        status: "6 Challenges Completed",
        ranks: ["#114", "#164", "#604", "#832", "#1265"],
        note: "Invited to PromptWars Exclusive Edition (Top 400).",
      },
      {
        title: "ABTalks Redesign",
        organization: "Design Challenge",
        status: "Participant",
      },
      {
        title: "IIT Madras Road Safety Hackathon",
        organization: "IIT Madras",
        status: "Participant",
      },
      {
        title: "India Runs on Voice 2026",
        organization: "Scaler × Wispr Flow",
        status: "Grand Finalist",
        participants: "Top 500 teams from 1 lakh+ registrations",
        note: "Solo Builder",
      },
    ],
    publication: {
      label: "Accepted & Published Research",
      title: "Research Abstract: Digital Twins in Healthcare",
      year: "2026",
      conference: "ICSHI 2026 (AICTE-sponsored).",
      authorship: "Sole author of research abstract accepted and published at the conference.",
      topic: "Digital Twins in Healthcare.",
    },
  },
  github: {
    username: "Samritha-S",
    leetcodeUsername: "sam0mega404",
    handle: "github.com/Samritha-S",
    url: "https://github.com/Samritha-S",
    cards: [
      {
        eyebrow: "Open Source Program",
        badge: "Campus Ambassador",
        title: "GSSoC Campus Ambassador",
        description:
          "GirlScript Summer of Code (GSSoC) Campus Ambassador. Contributions are focused on issue identification, quality triage, and detailed bug reporting.",
      },
      {
        eyebrow: "Developer Community",
        badge: "Student Ambassador",
        title: "Google Student Ambassador",
        description:
          "Google Student Ambassador representing developer programs, AI initiatives, and student technology community engagement on campus.",
      },
    ],
  },
  contact: {
    email: "samritha.25cse@sonatech.ac.in",
    unfilteredEmail: "samritha.s1106@gmail.com",
    linkedin: "https://linkedin.com/in/samritha-s/",
    github: "https://github.com/Samritha-S",
    instagram: "https://www.instagram.com/s4mszn.zip/",
    twitter: "https://x.com/samritha_s1106",
    filteredNote: "Available for software engineering internships, hackathon collaborations, and tech discussions.",
    unfilteredNote: "You can reach out through socials or send a direct note right here.",
  },
};

export function mergeWithDefaults(store: Record<string, unknown> | null | undefined): PortfolioSections {
  const s = store ?? {};
  const theme = (s.theme as Partial<ThemeConfig> | undefined) ?? {};
  const about = (s.about as Partial<AboutConfig> | undefined) ?? {};
  const skills = (s.skills as Partial<SkillsConfig> | undefined) ?? {};
  const competitions = (s.competitions as Partial<CompetitionsConfig> | undefined) ?? {};
  const github = (s.github as Partial<GitHubConfig> | undefined) ?? {};
  const contact = (s.contact as Partial<ContactConfig> | undefined) ?? {};

  return {
    theme: {
      unfiltered: { ...DEFAULT_THEME.unfiltered, ...(theme.unfiltered ?? {}) },
      filtered: { ...DEFAULT_THEME.filtered, ...(theme.filtered ?? {}) },
    },
    about: {
      unfiltered: { ...DEFAULT_SECTIONS.about.unfiltered, ...(about.unfiltered ?? {}) },
      filtered: { ...DEFAULT_SECTIONS.about.filtered, ...(about.filtered ?? {}) },
    },
    skills: {
      ...DEFAULT_SECTIONS.skills,
      ...skills,
    },
    competitions: {
      items: competitions.items ?? DEFAULT_SECTIONS.competitions.items,
      publication: { ...DEFAULT_SECTIONS.competitions.publication, ...(competitions.publication ?? {}) },
    },
    github: {
      ...DEFAULT_SECTIONS.github,
      ...github,
    },
    contact: {
      ...DEFAULT_SECTIONS.contact,
      ...contact,
    },
  };
}
