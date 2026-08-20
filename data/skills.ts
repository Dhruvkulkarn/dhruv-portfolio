export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",

    title: "Frontend",

    description:
      "Building responsive, typed and interactive user experiences.",

    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Bootstrap",
    ],
  },

  {
    id: "backend",

    title: "Backend & Systems",

    description:
      "Developing APIs, authentication flows and server-side application logic.",

    skills: [
      "FastAPI",
      "Python",
      "Node.js",
      "Express.js",
      "Java",
      "C++",
    ],
  },

  {
    id: "database",

    title: "Databases & ORM",

    description:
      "Building reliable persistence layers for modern applications.",

    skills: [
      "PostgreSQL",
      "MongoDB Atlas",
      "MySQL",
      "SQLAlchemy",
      "Alembic",
      "Mongoose",
    ],
  },

  {
    id: "ai",

    title: "AI & LLM",

    description:
      "Integrating generative AI and structured evaluation workflows into applications.",

    skills: [
      "Gemini API",
      "LLM-as-a-Judge",
      "Prompt Engineering",
      "AI Evaluation Workflows",
    ],
  },

  {
    id: "graphics",

    title: "3D & Interactive",

    description:
      "Creating interactive browser-based 3D experiences.",

    skills: [
      "Three.js",
      "React Three Fiber",
    ],
  },

  {
    id: "tools",

    title: "Tools & Deployment",

    description:
      "Development, design, source control and production deployment tools.",

    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "VS Code",
      "Figma",
    ],
  },
];