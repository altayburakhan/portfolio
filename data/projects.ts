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

export interface StackGroup {
  label: string;
  items: string[];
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
  /** First-person takeaways, shown as "What I learned". */
  learnings?: string[];
  /** Grouped tools, libraries and asset sources; replaces the flat technology list on the detail page. */
  stack?: StackGroup[];
  /** Show the gallery right after the overview (for visual work like games). */
  galleryFirst?: boolean;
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
    problem?: string;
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
    tagline: "A roguelite I'm building solo, now connected to real player data",
    description: `Shards of the Realm is a pixel art action roguelite for PC and Android. Each run takes you 24 floors down a dungeon as a Warrior or a Mage.

I'm making it alone, from code to balance. It's on itch.io (v0.2.0) and close to 700 commits in.`,
    problem:
      "I want every design decision backed by data. So I built a balance simulator for before release and telemetry for after it.",
    architecture: [
      "Seeded dungeon generation, so any run can be replayed.",
      "Enemy pathfinding with flow fields.",
      "Two classes: a Warrior who blocks and counters, and a Mage who mixes elements.",
      "Eight damage types, each enemy with its own weaknesses and resistances.",
      "A camp upgrade tree, a smithy for crafting, curses, mimics and a bestiary.",
      "Mobile controls of its own: you move with one thumb and combat runs automatically.",
      "A Python balance simulator that plays hundreds of runs from the game's own data.",
      "Telemetry for runs, deaths and upgrade picks, sent through Firebase on Android into BigQuery.",
      "About 1,200 automated tests in 230 files, written with the Unity Test Framework (NUnit).",
      "EditMode unit tests for the game logic: map generation, flow fields, damage types, loot, equipment sets, balance and localization.",
      "PlayMode tests that run real scenes: player movement and combat, enemy AI and navigation, bosses, traps, chests and UI screens.",
      "A generation stress test: hundreds of seeds per preset, every map must be valid on the first attempt and fast to build.",
    ],
    learnings: [
      "Small, tested phases keep a big project under control.",
      "Mobile needs its own design, not just bigger buttons.",
      "Analytics can fail silently: my first Android build sent zero events.",
      "A simulator catches balance problems that playtesting misses.",
      "Tests are what let me refactor a 460-script project without being afraid of it.",
    ],
    technologies: [
      "Unity 6",
      "C#",
      "Firebase",
      "BigQuery",
      "Python",
      "Unity Test Framework",
    ],
    stack: [
      {
        label: "Engine & libraries",
        items: [
          "Unity 6",
          "C#",
          "URP",
          "2D Pixel Perfect",
          "Cinemachine",
          "Input System",
          "TextMesh Pro",
          "Unity Test Framework",
          "HLSL shaders",
        ],
      },
      {
        label: "Data & analytics",
        items: [
          "Firebase Analytics SDK",
          "External Dependency Manager",
          "BigQuery",
          "Python",
        ],
      },
      {
        label: "Art, audio & fonts",
        items: [
          "PixelLab",
          "Kenney (Tiny Dungeon, sound packs)",
          "OpenGameArt (music & SFX)",
          "Google Fonts (Pixelify Sans, Jacquard 12, Press Start 2P)",
        ],
      },
      {
        label: "Workflow",
        items: ["Git", "Git LFS", "Linear", "itch.io"],
      },
    ],
    links: [
      { label: "Play on itch.io", href: "https://chuckmanorris99.itch.io/shards-of-the-realm" },
    ],
    roadmap: [
      {
        title: "Event dictionary & telemetry",
        detail: "Every event and KPI is defined and in the game.",
        status: "done",
      },
      {
        title: "Firebase → BigQuery",
        detail: "Raw Android events land in BigQuery every day.",
        status: "done",
      },
      {
        title: "KPI layer in SQL",
        detail: "Retention, sessions, floor drop off, deaths by enemy and upgrade pick rates.",
        status: "done",
      },
      {
        title: "KPIs at scale",
        detail: "Running the same queries on Firebase's public Flood-It dataset (15,000 players) while my own player base grows.",
        status: "active",
      },
      {
        title: "Balance from real data",
        detail: "Tune the game from player data, then measure the change.",
        status: "next",
      },
    ],
    featured: true,
    gradient: "from-purple-600/25 via-amber-600/10 to-transparent",
    galleryFirst: true,
    sectionTitles: {
      architecture: "What I built",
      problem: "Why",
      technologies: "Tools & resources",
    },
    gallery: [
      { src: "/projects/shards-of-the-realm/main-menu.png", width: 1080, height: 1920, alt: "Mobile main menu with the Warrior crest and Start button" },
      { src: "/projects/shards-of-the-realm/warrior-combat.png", width: 1080, height: 1920, alt: "Warrior surrounded by goblin raiders on floor 1" },
      { src: "/projects/shards-of-the-realm/mage-combat.png", width: 1080, height: 1920, alt: "Mage hitting goblins with lightning" },
      { src: "/projects/shards-of-the-realm/upgrade-choice.png", width: 1080, height: 1920, alt: "Choosing a power from a chest: Whirlwind, Mirror Shield, Spirit Swords" },
      { src: "/projects/shards-of-the-realm/bestiary.png", width: 1080, height: 1920, alt: "Bestiary card for the Goblin Raider with weaknesses and resistances" },
      { src: "/projects/shards-of-the-realm/character-creation.png", width: 1892, height: 1049, alt: "Character creation screen with hair, eye color and skin tone options" },
      { src: "/projects/shards-of-the-realm/intro.png", width: 1896, height: 1063, alt: "Story intro: the Realm Crystal shining above the land" },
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
