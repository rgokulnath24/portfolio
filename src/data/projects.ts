export type ProjectLink = { label: string; href: string };

export type Project = {
  title: string;
  category: string;
  year?: string;
  description: string;
  highlights: string[];
  problem?: string;
  solution?: string;
  technologies: string[];
  links: ProjectLink[];
};

export const projectsData: Project[] = [
  {
    title: "Office Expense Tracker",
    category: "Full Stack",
    year: "2026",

    description:
      "A full-stack expense manager with a KPI dashboard and analytics, built to make shared office spending easy to track and understand.",

    problem:
      "Tracking shared office expenses manually made it hard to see spending patterns or who paid what.",

    solution:
      "A secure dashboard with expense CRUD, date-range filters, search and charts that show trends, categories, sessions and per-payer totals.",

    highlights: [
      "Validated email/password login with a KPI dashboard (today, week, month, session-wise spend, per-payer totals).",
      "Expense CRUD with date-range filtering, search, pagination and delete confirmation.",
      "Recharts analytics page with trends, an expense-by-type pie chart and payer breakdowns.",
    ],

    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Recharts"],

    links: [
      {
        label: "Live Demo",
        href: "https://office-expense-manager-jade.vercel.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/rgokulnath24/office-expense-manager",
      },
    ],
  },

  {
    title: "Real Estate Platform",
    category: "Product / Frontend",
    year: "2025 – Present",

    description:
      "A production real-estate platform at White Whiz. I independently built the Seller module and contributed to the Buyer and Admin modules.",

    highlights: [
      "Onboarding, dashboards, property listings, image uploads, profile management and multi-step forms.",
      "Role-based UI for Owner, Builder and Support roles with API-driven menus.",
      "REST API integration with JWT auth, debounced search, server-side pagination and code splitting.",
    ],

    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],

    // Company project: no public link
    links: [],
  },

  {
    title: "Rajamathi Foods Website",
    category: "Full Stack",

    description:
      "A responsive restaurant website with an admin panel, so the owner can update the menu without touching code.",

    highlights: [
      "Authenticated admin panel for menu CRUD, categories and availability.",
      "Image uploads and a fully responsive public menu.",
      "Deployed and live on shared hosting.",
    ],

    technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],

    links: [
      { label: "Live Site", href: "https://rajamathi-foods.42web.io/" },
      {
        label: "GitHub",
        href: "https://github.com/rgokulnath24/rmf-hotel-website",
      },
    ],
  },
];