export interface GalleryImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface FlowStep {
  title: string;
  subtitle: string;
  /** Label on the arrow leading into this step, e.g. "dbt staging". Omit for an unlabeled step. */
  edgeLabel?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  architecture: string[];
  technologies: string[];
  github?: string;
  featured: boolean;
  gradient: string;
  gallery?: GalleryImage[];
  flow?: FlowStep[];
}

export const projects: Project[] = [
  {
    slug: "game-data",
    title: "Game Data",
    tagline: "20,000+ daily mobile game events — end to end",
    description:
      "Designed an end-to-end data pipeline processing 20,000+ daily mobile game events using Medallion Architecture (Bronze, Silver, Gold layers). Built to turn raw player telemetry into actionable product and growth insights.",
    problem:
      "Mobile game teams generate massive event volumes but struggle to transform raw telemetry into reliable, queryable analytics that product teams can act on daily.",
    architecture: [
      "Bronze layer for raw event ingestion and storage",
      "Silver layer for cleaned, validated, and deduplicated events",
      "Gold layer with analytics-ready models for retention and funnels",
      "Looker Studio dashboards for stakeholder reporting",
    ],
    technologies: [
      "Python",
      "SQL",
      "BigQuery",
      "Bruin",
      "Google Cloud",
      "Looker Studio",
    ],
    github: "https://github.com/altayburakhan",
    featured: true,
    gradient: "from-blue-600/20 via-purple-600/10 to-transparent",
    gallery: [
      { src: "/projects/game-data/1.png", width: 1196, height: 553, alt: "Game Data pipeline screenshot 1" },
      { src: "/projects/game-data/2.png", width: 1384, height: 578, alt: "Game Data pipeline screenshot 2" },
      { src: "/projects/game-data/3.png", width: 1379, height: 322, alt: "Game Data pipeline screenshot 3" },
      { src: "/projects/game-data/4.png", width: 1136, height: 142, alt: "Game Data pipeline screenshot 4" },
    ],
  },
  {
    slug: "datafaction",
    title: "DataFaction",
    tagline: "Production-grade data platform with AI insights",
    description:
      "Built a production-like end-to-end data platform orchestrated with Apache Airflow and dbt Medallion Architecture. Includes data quality tests, analytical models, and AI-powered insight generation simulating modern data engineering workflows.",
    problem:
      "Learning data engineering requires more than tutorials — teams need a realistic platform with orchestration, modeling, testing, and visualization working together as a cohesive system.",
    architecture: [
      "Synthetic e-commerce data generation with Faker",
      "Apache Airflow orchestration for pipeline scheduling",
      "dbt Medallion Architecture: staging → intermediate → marts",
      "AI Insight Agent for automated analytical insight generation",
      "79 automated tests (pytest + dbt) covering generation, transforms, and the AI agent",
      "RFM segmentation and product performance analytics marts",
      "Streamlit dashboard with Plotly visualizations",
    ],
    technologies: [
      "Python",
      "Apache Airflow",
      "dbt",
      "PostgreSQL",
      "DuckDB",
      "Docker Compose",
      "Streamlit",
      "Plotly",
      "Faker",
      "SQLAlchemy",
      "Pytest",
    ],
    github: "https://github.com/altayburakhan",
    featured: true,
    gradient: "from-violet-600/20 via-indigo-600/10 to-transparent",
    flow: [
      { title: "Faker", subtitle: "data generator" },
      { title: "PostgreSQL", subtitle: "Bronze" },
      { title: "DuckDB", subtitle: "Bronze", edgeLabel: "Airflow daily sync" },
      { title: "Silver", subtitle: "cleaned + typed", edgeLabel: "dbt staging" },
      { title: "Silver", subtitle: "orders enriched", edgeLabel: "dbt intermediate" },
      { title: "Gold", subtitle: "sales / products / RFM", edgeLabel: "dbt marts" },
      { title: "Streamlit", subtitle: "dashboard" },
    ],
    gallery: [
      { src: "/projects/datafaction/sales-overview-revenue-trend.jpg", width: 1560, height: 793, alt: "Sales overview — revenue trend" },
      { src: "/projects/datafaction/sales-overview-monthly-cancellation.jpg", width: 1558, height: 452, alt: "Sales overview — monthly cancellation" },
      { src: "/projects/datafaction/customer-segments-rfm.jpg", width: 1536, height: 734, alt: "Customer segments — RFM" },
      { src: "/projects/datafaction/customer-segments-distribution.jpg", width: 1530, height: 488, alt: "Customer segments — distribution" },
      { src: "/projects/datafaction/product-analysis.jpg", width: 1539, height: 757, alt: "Product analysis" },
      { src: "/projects/datafaction/product-revenue-vs-refund.jpg", width: 1552, height: 465, alt: "Product revenue vs refund" },
      { src: "/projects/datafaction/ai-insights.jpg", width: 1499, height: 515, alt: "AI insights" },
    ],
  },
  {
    slug: "king-run",
    title: "King Run",
    tagline: "Hybrid runner + merge mobile game",
    description:
      "Developed a hybrid mobile game combining runner and merge mechanics in Unity. Players collect units, strategically position and merge them before battle in a two-phase game loop.",
    problem:
      "Mobile games need distinctive core loops that blend familiar mechanics in fresh ways — merging the instant gratification of runners with the strategic depth of unit composition.",
    architecture: [
      "Runner phase: collection and positioning mechanics",
      "Merge phase: strategic unit combination before combat",
      "Two-phase game loop design and balancing",
      "Mobile-optimized Unity architecture",
    ],
    technologies: ["Unity", "C#", "Git"],
    github: "https://github.com/altayburakhan",
    featured: true,
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
