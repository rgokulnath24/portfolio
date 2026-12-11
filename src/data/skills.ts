import {
  ClipboardCheck,
  Code2,
  Database,
  Layers,
  Plug,
  Wrench,
} from "lucide-react";

export const skillsData = [
  {
    category: "Frontend",
    description: "Modern, responsive interfaces",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  {
    category: "React & Next.js",
    description: "Component and app architecture",
    icon: Layers,
    skills: [
      "React Hooks",
      "Next.js App Router",
      "Server & Client Components",
      "Redux",
      "Context API",
      "React Hook Form",
      "Recharts",
    ],
  },
  {
    category: "API Integration",
    description: "Connecting UI to backend services",
    icon: Plug,
    skills: ["REST APIs", "Axios", "Fetch API", "JWT Authentication", "Swagger"],
  },
  {
    category: "Backend & Database",
    description: "Working knowledge for full-stack apps",
    icon: Database,
    skills: ["PHP", "MySQL", "Supabase"],
  },
  {
    category: "Tools & Workflow",
    description: "Development workflow",
    icon: Wrench,
    skills: ["Git", "GitHub", "Bitbucket", "ESLint", "Figma", "Vercel"],
  },
  {
    category: "Engineering Practices",
    description: "Quality and performance",
    icon: ClipboardCheck,
    skills: [
      "Role-Based Access Control",
      "Pull Request Reviews",
      "Test Case Writing",
      "Lazy Loading & Code Splitting",
      "Debugging & Bug Fixing",
      "Issue Tracking",
    ],
  },
];
