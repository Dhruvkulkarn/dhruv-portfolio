export interface ExperienceItem {
  id: string;
  year: string;
  title: string;
  organization?: string;
  description: string;
  type: "education" | "project";
}

export const experience: ExperienceItem[] = [
  {
    id: "mca",

    year: "2025 — 2027",

    title: "Master of Computer Applications",

    organization: "KGISL Institute of Technology",

    description:
      "Pursuing MCA with a focus on full-stack engineering, applied artificial intelligence and production-oriented software development.",

    type: "education",
  },

  {
    id: "modelarena",

    year: "2026",

    title: "ModelArena AI",

    description:
      "Built and deployed a multi-model AI comparison platform using Next.js, FastAPI, PostgreSQL and LLM evaluation workflows.",

    type: "project",
  },

  {
    id: "tacticforge",

    year: "2026",

    title: "TacticForge-3D",

    description:
      "Built and deployed an interactive football tactics simulator combining full-stack development with browser-based 3D technology.",

    type: "project",
  },

  {
    id: "legallens",

    year: "2026",

    title: "LegalLens AI",

    description:
      "Developed a privacy-focused AI legal document analysis platform using Next.js, FastAPI and PostgreSQL.",

    type: "project",
  },

  {
    id: "ai-interview",

    year: "2026",

    title: "AI Interview Platform",

    description:
      "Created a full-stack AI interview application featuring Gemini-powered answer evaluation and performance tracking.",

    type: "project",
  },

  {
    id: "bvoc",

    year: "2021 — 2024",

    title: "B.Voc in Networking & Mobile Applications",

    organization: "PSG College",

    description:
      "Completed undergraduate studies focused on networking, mobile applications and software development foundations.",

    type: "education",
  },
];