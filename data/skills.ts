import {
  BarChart3,
  Box,
  Code2,
  Container,
  Database,
  Gamepad2,
  GitBranch,
  GitCommit,
  HardDrive,
  Layers,
  LineChart,
  PieChart,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface Skill {
  id: string;
  name: string;
  category: "data" | "product" | "game" | "tools";
  description: string;
  icon: LucideIcon;
  level: number;
}

export const skills: Skill[] = [
  {
    id: "python",
    name: "Python",
    category: "data",
    description: "Data pipelines, automation, LLM integrations, and backend services.",
    icon: Code2,
    level: 95,
  },
  {
    id: "sql",
    name: "SQL",
    category: "data",
    description: "Complex queries, data modeling, and analytics workflows.",
    icon: Database,
    level: 92,
  },
  {
    id: "bigquery",
    name: "BigQuery",
    category: "data",
    description: "Large-scale warehousing and cost-efficient analytics at Bruin.",
    icon: Layers,
    level: 90,
  },
  {
    id: "dbt",
    name: "dbt",
    category: "data",
    description: "Medallion Architecture modeling with 26+ data quality tests.",
    icon: GitBranch,
    level: 88,
  },
  {
    id: "airflow",
    name: "Apache Airflow",
    category: "data",
    description: "Pipeline orchestration for production-grade data platforms.",
    icon: Workflow,
    level: 85,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "data",
    description: "Relational data modeling for analytics marts and pipelines.",
    icon: HardDrive,
    level: 85,
  },
  {
    id: "looker-studio",
    name: "Looker Studio",
    category: "data",
    description: "Stakeholder dashboards and daily KPI reporting at Bruin.",
    icon: PieChart,
    level: 88,
  },
  {
    id: "unity",
    name: "Unity",
    category: "game",
    description: "Mobile game development across multiple studios.",
    icon: Gamepad2,
    level: 92,
  },
  {
    id: "csharp",
    name: "C#",
    category: "game",
    description: "Game logic, ECS patterns, and editor tooling.",
    icon: Box,
    level: 90,
  },
  {
    id: "ecs",
    name: "Entitas ECS",
    category: "game",
    description: "Entity Component System for bullet hell mechanics at Ruby Games.",
    icon: Gamepad2,
    level: 85,
  },
  {
    id: "product-analytics",
    name: "Product Analytics",
    category: "product",
    description: "A/B testing, KPI tracking, funnel & retention analysis.",
    icon: BarChart3,
    level: 90,
  },
  {
    id: "llms",
    name: "LLMs",
    category: "data",
    description: "LLM-powered data validation and insight generation at Bruin.",
    icon: Sparkles,
    level: 87,
  },
  {
    id: "streamlit",
    name: "Streamlit",
    category: "tools",
    description: "Internal data review tools and analytics dashboards.",
    icon: LineChart,
    level: 88,
  },
  {
    id: "docker",
    name: "Docker",
    category: "tools",
    description: "Containerized deployments with Docker Compose.",
    icon: Container,
    level: 85,
  },
  {
    id: "git",
    name: "Git",
    category: "tools",
    description: "Version control across every studio and project.",
    icon: GitCommit,
    level: 90,
  },
];

export const skillCategories = {
  data: "Data Engineering",
  product: "Product Analytics",
  game: "Game Development",
  tools: "Tools & Platforms",
} as const;
