export type ProjectStatus = "Live" | "In Development";

export interface Project {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  stack: string[];
  features: string[];
  status: ProjectStatus;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: "modelarena-ai",
    number: "01",
    name: "ModelArena AI",
    tagline: "Multi-Model AI Comparison Platform",

    description:
      "A full-stack platform for comparing responses from multiple AI models through a unified interface with automated evaluation workflows.",

    problem:
      "Comparing AI models usually requires testing the same prompt across multiple platforms manually, making evaluation slow and inconsistent.",

    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Gemini API",
      "LLM-as-a-Judge",
    ],

    features: [
      "Multi-model response comparison",
      "LLM-as-a-Judge evaluation",
      "AI response arbitration",
      "Provider timeout handling",
      "Authentication",
      "Comparison history",
      "Production deployment",
    ],

    status: "Live",
    featured: true,

    liveUrl: "https://modelarena-ai.vercel.app/",
  },

  {
    id: "tacticforge-3d",
    number: "02",
    name: "TacticForge-3D",
    tagline: "Interactive Football Tactics Simulator",

    description:
      "An interactive football tactics environment for creating formations, positioning players and visualising tactical movements through 3D technology.",

    problem:
      "Traditional tactical boards are mostly static and cannot effectively demonstrate dynamic player movement and tactical sequences.",

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Vercel",
    ],

    features: [
      "Interactive tactical editor",
      "Multiple football formations",
      "Player movement simulation",
      "Passing visualisation",
      "Tactical drawing tools",
      "3D football environment",
      "Match simulation systems",
    ],

    status: "Live",
    featured: true,

    liveUrl:
      "https://tactic-forge-3-d-jj8s-moc2p7r4h-dhruv-n-k.vercel.app/",
  },

  {
    id: "legallens-ai",
    number: "03",
    name: "LegalLens AI",
    tagline: "Privacy-First AI Legal Document Analyzer",

    description:
      "An AI-powered legal document analysis platform designed to simplify complex documents and identify important clauses and potential risks.",

    problem:
      "Legal documents can contain complex terminology and lengthy clauses that are difficult for non-specialists to understand.",

    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "Gemini API",
    ],

    features: [
      "Legal document simplification",
      "Important clause identification",
      "Potential risk detection",
      "Document Q&A",
      "Document comparison architecture",
      "JWT authentication",
      "PostgreSQL persistence",
      "Privacy-focused architecture",
    ],

    status: "In Development",
    featured: true,
  },

  {
    id: "ai-interview-platform",
    number: "04",
    name: "AI Interview Platform",
    tagline: "AI-Powered Interview Practice & Evaluation",

    description:
      "A full-stack interview preparation application providing role-specific questions and Gemini-powered evaluation of candidate answers.",

    problem:
      "Candidates practising interviews often lack immediate and structured feedback about the quality of their answers.",

    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Gemini API",
      "JWT",
      "Recharts",
    ],

    features: [
      "Role-based interview questions",
      "AI answer evaluation",
      "Automated scores and feedback",
      "JWT authentication",
      "Interview history",
      "Performance visualisation",
      "MongoDB persistence",
    ],

    status: "In Development",
    featured: false,
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured
);