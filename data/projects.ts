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

export interface ProjectDocument {
  /** Path under /public, e.g. "/case-studies/foo.pdf". */
  src: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export type RoadmapStatus = "done" | "active" | "next";

export interface RoadmapStep {
  title: string;
  detail: string;
  status: RoadmapStatus;
}

export interface Project {
  slug: string;
  /** Small eyebrow above the title on the detail page. Defaults to "Project". */
  kind?: string;
  /** Marks work that is still being built; shows a live badge on the card and page. */
  inProgress?: boolean;
  /** Extra primary links, e.g. a store or itch.io page. */
  links?: ProjectLink[];
  roadmap?: RoadmapStep[];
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
  /** Embedded PDF shown on the detail page (case studies, reports). */
  document?: ProjectDocument;
  /** Override section headings for non-engineering work, e.g. "Approach" instead of "Architecture". */
  sectionTitles?: {
    architecture?: string;
    technologies?: string;
  };
}

export const projects: Project[] = [
  {
    slug: "shards-of-the-realm",
    kind: "Game · In Development",
    inProgress: true,
    title: "Shards of the Realm",
    tagline: "Pixel-art action roguelite for Android and PC, instrumented for live KPI analysis",
    description:
      "A pixel-art action roguelite built solo in Unity 6. Each run goes 24 floors deep into a procedurally generated dungeon as a sword-and-shield Warrior or an elemental Mage. Bosses drop Crystal Shards that unlock permanent powers, while gold funds a camp upgrade tree between runs. Released on itch.io for Windows and Android (v0.2.0) and shipped in regular devlog updates, with gameplay telemetry built in from day one.",
    problem:
      "A roguelite lives or dies on its difficulty curve and its loop between runs. Hand-playing floors can't tell you whether one upgrade dominates, where players die, or why they stop coming back. I wanted every balance and design decision to be backed by numbers: simulated before release, measured after it.",
    architecture: [
      "Procedural dungeon generation: a new 24-floor layout each run, with Mad Soldier, Giant Minotaur, and Cursed Knight bosses",
      "Two classes with distinct combat: Warrior blocking builds Grit for counter-attacks; Mage combines four elements into spells",
      "8 damage types (Physical, Fire, Water, Lightning, Sound, Rot, Poison, Blood) with enemy weaknesses, resistances, and immunities",
      "Meta progression: Crystal Shards, a gold-funded camp upgrade tree, crafting, curses, scrolls that change floor rules, and a bestiary",
      "Mobile port with one-thumb portrait controls: attacks, blocks, and abilities fire automatically, so the touch version plays differently from PC",
      "Telemetry layer: a platform-agnostic event API with a Firebase sink on Android, consent-gated and off on PC",
      "Event taxonomy covering the run funnel, level deaths with killer and time, boss attempts, upgrade pick rates, crafting gold sinks, and run outcomes",
      "Monte Carlo balance simulator in Python: reads the game's Unity assets and C# constants and simulates hundreds of runs per scenario to flag over- and under-powered upgrades",
      "460+ C# scripts across gameplay, UI, world, and generation, backed by 200+ unit test files",
    ],
    technologies: [
      "Unity 6",
      "C#",
      "Firebase Analytics",
      "BigQuery",
      "Python",
      "Monte Carlo Simulation",
      "Android",
      "Procedural Generation",
    ],
    links: [
      { label: "Play on itch.io", href: "https://chuckmanorris99.itch.io/shards-of-the-realm" },
    ],
    roadmap: [
      {
        title: "Event taxonomy & telemetry",
        detail: "Defined events, parameters, and KPI formulas (D1/D7 retention, level funnel, death rate per floor, win rate, upgrade pick rate), then instrumented the game.",
        status: "done",
      },
      {
        title: "Firebase → BigQuery pipeline",
        detail: "Setting up the Firebase Analytics export to BigQuery so raw Android events land in a queryable warehouse.",
        status: "active",
      },
      {
        title: "KPI analysis & dashboards",
        detail: "Retention cohorts, floor-by-floor drop-off, death heatmaps by enemy, and boss difficulty, measured against the balance simulator's predictions.",
        status: "next",
      },
      {
        title: "Data-driven balance updates",
        detail: "Ship tuning changes based on what live players actually do, then measure their impact on the same KPIs.",
        status: "next",
      },
    ],
    featured: true,
    gradient: "from-purple-600/25 via-amber-600/10 to-transparent",
    gallery: [
      { src: "/projects/shards-of-the-realm/cover.png", width: 630, height: 500, alt: "Shards of the Realm key art: a knight on a cliff watching crystal shards fall over the realm" },
      { src: "/projects/shards-of-the-realm/dungeon.png", width: 1920, height: 1080, alt: "Pixel-art dungeon corridor lit by torches and purple crystals" },
    ],
  },
  {
    slug: "pixel-flow-vs-cube-land",
    kind: "Product Case Study",
    title: "Pixel Flow vs Cube Land",
    tagline: "Product diagnosis and experiment design for two hybrid-casual puzzle games",
    description:
      "A product management case study comparing two hybrid-casual color-matching puzzle games. I played both games, read player reviews, built a KPI framework with directional estimates, and turned my observations into testable hypotheses, each with expected impact, counter-effects, and success criteria. I then prioritized what to test first.",
    problem:
      "Both games share the same color-matching core but create pressure differently: Pixel Flow through conveyor and queue capacity, Cube Land through rotatable 3D structures and limited visibility. Without access to production data, the challenge was to find where players struggle, why they might churn, and which changes would move retention and monetization without hurting the core puzzle.",
    architecture: [
      "Observation: played both games firsthand to map core loops, progression, difficulty, and monetization",
      "Comparison: contrasted how each game builds difficulty (queue pressure vs. spatial complexity)",
      "Player feedback: reviewed Google Play reviews to validate observed friction points",
      "KPI framework: engagement, progression, failure & recovery, and monetization, with directional estimates (e.g. Level 1–20 completion ~50% vs ~70%)",
      "Hypotheses: four per game, each with an assumption, expected KPI impact, counter-effect, and success criteria",
      "Additional feature: a Special Blocks concept that adds secondary goals and Gold sinks to both games without changing their core loops",
      "Prioritization: fix the core experience, then improve the flow, then add new layers",
    ],
    technologies: [
      "Product Thinking",
      "KPI Design",
      "Hypothesis Testing",
      "A/B Test Design",
      "Player Research",
      "Retention",
      "Monetization",
      "Prioritization",
    ],
    featured: true,
    gradient: "from-fuchsia-600/20 via-purple-600/10 to-transparent",
    sectionTitles: {
      architecture: "Approach",
      technologies: "Skills",
    },
    document: {
      src: "/case-studies/pixel-flow-vs-cube-land.pdf",
      label: "Case Study",
    },
  },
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
