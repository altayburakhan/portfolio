export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "easy-clap",
    company: "Easy Clap Games",
    role: "Game Developer (Intern)",
    location: "Ankara",
    period: "Dec 2021 – Feb 2022",
    description:
      "Built a Sudoku game using backtracking algorithms and adapted to Git-based version control and team software development workflows.",
    highlights: [
      "Sudoku with backtracking algorithm",
      "Git version control",
      "Team development workflows",
    ],
    technologies: ["Unity", "C#", "Git"],
  },
  {
    id: "pixelized",
    company: "Pixelized Studio",
    role: "Game Designer (Intern)",
    location: "Ankara",
    period: "Jun 2022 – Jul 2022",
    description:
      "Analyzed CPI, retention, and user behavior metrics to evaluate mobile game performance and prepared Game Design Documents based on data-driven insights.",
    highlights: [
      "CPI & retention analysis",
      "Game Design Documents",
      "Competitor game analysis",
    ],
    technologies: ["Sensor Tower", "Microsoft Office"],
  },
  {
    id: "udo",
    company: "UDO Games",
    role: "Game Developer (Intern)",
    location: "Ankara",
    period: "Jul 2023 – Aug 2023",
    description:
      "Completed intensive training covering Unity, game design, UX, game economy, and marketing. Developed a hypercasual game prototype and performed competitor analysis with Sensor Tower.",
    highlights: [
      "Hypercasual prototype development",
      "Competitor & market analysis",
      "Product-oriented decision making",
    ],
    technologies: ["Unity", "C#", "Jira", "Git", "Figma", "Sensor Tower"],
  },
  {
    id: "ruby",
    company: "Ruby Games",
    role: "Game Developer",
    location: "Istanbul",
    period: "Sep 2023 – Dec 2023",
    description:
      "Worked on Wizard Hero, developing bullet hell game mechanics using ECS. Collaborated with marketing and product teams on user acquisition and retention tooling.",
    highlights: [
      "ECS-based bullet hell mechanics",
      "User acquisition & retention tools",
      "Cross-team product collaboration",
    ],
    technologies: ["Unity", "ECS", "C#", "Jira", "Git"],
  },
  {
    id: "bruin",
    company: "Bruin",
    role: "Data Engineer (Growth Analytics)",
    location: "London, UK",
    period: "Jun 2025 – Jan 2026",
    description:
      "Developed data-driven solutions analyzing user and operational data to support product and growth team decision-making at a UK-based company.",
    highlights: [
      "Reduced daily reporting from 10 min to 1 min with Looker Studio",
      "LLM-powered data validation system",
      "Streamlit tool cut data review from 6h to 2h",
    ],
    technologies: [
      "BigQuery",
      "Python",
      "Looker Studio",
      "Google Sheets",
      "Phantombuster",
      "LLM",
      "Streamlit",
      "CRM",
      "Attio",
      "Bruin",
    ],
  },
];
