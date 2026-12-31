// Default site content and its types.
// The live site reads content saved from the admin page (zaidmaq.com/admin).
// These defaults are used until something has been saved there, and as a
// fallback if the saved content can't be loaded.

export type Profile = {
  name: string;
  shortName: string;
  location: string;
  intro: string;
  email: string;
  github: string;
  linkedin: string;
};

export type Hero = {
  line1: string;
  line2: string;
  /** Word or phrase inside line2 shown in blue italics. */
  emphasis: string;
};

export type SkillGroup = { group: string; items: string[] };
export type GlanceRow = { label: string; value: string };
export type FocusItem = { title: string; desc: string };

export type Experience = {
  company: string;
  role: string;
  period?: string;
  points: string[];
};

export type Project = {
  title: string;
  short: string; // short label for the hero ribbon and project cards
  category: string;
  context?: string;
  desc: string;
  role?: string[];
  tags: string[];
  highlight?: string;
  status?: string;
  link?: string;
  /** Gallery images, in order. The first one is the cover. */
  images?: string[];
  /** Older single-image field, still read for saved content. */
  image?: string;
  tile: { bg: string; fg: string; icon: string };
};

export type Venture = { title: string; desc: string; tag: string };
export type EducationItem = { school: string; degree: string; period: string };

export type Content = {
  profile: Profile;
  hero: Hero;
  about: { text: string; focus: FocusItem[] };
  glance: GlanceRow[];
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  ventures: Venture[];
  education: EducationItem[];
  certifications: string[];
};

/** All images for a project, supporting the older single `image` field. */
export function projectImages(p: Project): string[] {
  const list = (p.images ?? []).filter(Boolean);
  if (list.length > 0) return list;
  return p.image ? [p.image] : [];
}

export const PROJECT_CATEGORIES = ["AI & Agents", "IoT & Hardware", "Data & Strategy", "Product"];
export const TILE_ICONS = ["cpu", "globe", "zap", "droplet", "camera", "navigation", "search", "share", "code", "database", "radio", "layers"];

const hero: Hero = {
  line1: "From securing systems",
  line2: "to building smart ones.",
  emphasis: "building",
};

const profile: Profile = {
  name: "Zaid Abdelqader",
  shortName: "Zaid",
  location: "Madrid, Spain",
  intro:
    "I started in cybersecurity and moved into AI, IoT and data. I now build agents, data pipelines and connected devices, and I design them to be secure from the start.",
  email: "zmqader214@gmail.com",
  github: "https://github.com/zaidsub",
  linkedin: "https://www.linkedin.com/in/zaid-abdelqader",
};

const about: Content["about"] = {
  text: "I studied cybersecurity at Princess Sumaya University for Technology and worked as a security engineer. That taught me how systems break. Since then my interest has moved to how systems think and sense: AI agents, language models and IoT devices. I'm now doing a Master's in Computer Science & Business Technology at IE University in Madrid, where I work on both the technical build and the business case.",
  focus: [
    { title: "AI & Agents", desc: "LLM agents, RAG, NLP and computer vision, from prototype to working tool." },
    { title: "IoT & Hardware", desc: "Connected devices and sensor data, from Raspberry Pi builds to farm IoT." },
    { title: "Data & Strategy", desc: "Large-scale data pipelines, modelling and analysis that support decisions." },
    { title: "Security foundation", desc: "A cybersecurity and AWS cloud background, applied to everything I build." },
  ],
};

const skills: SkillGroup[] = [
  { group: "AI & ML", items: ["Python", "PySpark", "pandas", "LLM agents", "RAG", "LDA topic modelling", "Word2Vec", "Computer vision", "MLX"] },
  { group: "IoT & Hardware", items: ["Raspberry Pi", "Sensors", "IoT data simulation"] },
  { group: "Data & Analytics", items: ["SQL", "Oracle", "GTFS", "Geospatial analysis", "Scenario modelling", "Power BI", "Excel"] },
  { group: "Engineering", items: ["Git / GitHub", "FastAPI", "SQLite", "React", "TypeScript", "Jupyter / Colab"] },
  { group: "Security & Cloud", items: ["AWS (EC2, S3, IAM, VPC)", "Wireshark", "Burp Suite", "SIEM"] },
];

const glance: GlanceRow[] = [
  { label: "Now", value: "MSc Computer Science & Business Technology, IE University" },
  { label: "Building", value: "DEX, a local multi-agent AI assistant" },
  { label: "Focus", value: "AI · IoT · Data" },
  { label: "Foundation", value: "Cybersecurity (PSUT) · AWS certified" },
];

// Add a `period` (e.g. "2024 – 2025") to any entry to show dates.
const experience: Experience[] = [
  {
    company: "PwC Middle East",
    role: "Intern, Clients & Markets (IFS)",
    period: "2026",
    points: [
      "Supported client & markets work within the IFS team.",
      "Contributed to client-facing material and digital-strategy research.",
    ],
  },
  {
    company: "DC Technologies",
    role: "Cybersecurity Engineer",
    points: [
      "Worked hands-on with security monitoring and assessment tooling.",
      "Built the security-first mindset I now bring to AI and IoT work.",
    ],
  },
  {
    company: "Pharma Consultancy",
    role: "Machinery & AI Implementation Research",
    points: [
      "Researched AI adoption for pharma automation, compliance and R&D.",
      "Evaluated manufacturing machinery and implementation opportunities.",
    ],
  },
];

const projects: Project[] = [
  {
    title: "DEX: Personal AI Agent System",
    short: "DEX",
    category: "AI & Agents",
    context: "Personal project · Solo · Nov 2026 – present",
    desc: "A Jarvis-style, local-first AI assistant. A Python orchestrator I wrote myself, with no agent framework, hands tasks to specialist tool-calling agents. It runs on-device and will later power a self-balancing Raspberry Pi 5 robot.",
    role: [
      "Wrote the orchestrator in plain Python. It delegates to specialist tool-calling agents, starting with Notes and Planner.",
      "Runs locally on a MacBook Air with MLX and Qwen, with the Claude API as an optional fallback.",
      "FastAPI and SQLite backend with a React dashboard. Next on the roadmap: LoRA fine-tuning and sub-orchestrators for each department.",
      "Planned robot body: a ~30cm two-wheel self-balancing robot with a camera, pan/tilt head and voice.",
    ],
    tags: ["Multi-agent", "MLX", "FastAPI", "Raspberry Pi 5"],
    status: "In progress",
    tile: { bg: "#141414", fg: "#f2f1ec", icon: "cpu" },
  },
  {
    title: "US Trade-Policy Radar",
    short: "Trade Radar",
    category: "AI & Agents",
    context: "IE University · Text AI course · Team of 3 · Nov 2026",
    desc: "A news-based tool that tracks US tariffs, sanctions and export controls, so companies can spot regulatory changes that affect their markets early. Users can ask questions and get answers that cite the source articles.",
    role: [
      "Processes more than 10,000 news articles, grouped into policy topics with a custom taxonomy and scored for relevance.",
      "Built the PySpark preprocessing pipeline for large-scale text cleaning.",
      "Worked on the LDA topic modelling and designed the taxonomy.",
      "The team added RAG question answering with source citations and an evaluation of answer quality.",
    ],
    tags: ["PySpark", "LDA", "RAG", "NLP"],
    highlight: "10,000+ articles processed",
    tile: { bg: "#2f4bff", fg: "#ffffff", icon: "globe" },
  },
  {
    title: "Madrid Bus Fleet Electrification",
    short: "Kearney Datathon",
    category: "Data & Strategy",
    context: "IE Sustainability Datathon · Kearney challenge · Team VEZA (4) · Oct – Nov 2026",
    desc: "A data-driven roadmap to electrify Madrid's EMT bus fleet (~2,000 buses, 5 depots) for 2026 – 2035. The team modelled each line and depot: GTFS schedules, daily km, energy per bus, charging strategy, depot power demand and grid readiness.",
    role: [
      "Led the European benchmarking workstream, comparing Madrid with Helsinki, London, Paris, Berlin, Brussels and Copenhagen.",
      "Built the Helsinki (HSL) benchmark end to end. I processed the raw GTFS feed, filtered the bus-only network, and derived daily bus-km, line counts and full-BEV energy demand.",
      "Kept my work on its own branch in the team's Git repo, in a reproducible Python notebook.",
      "Presented the benchmark and the second half of the team's pitch to the Kearney jury.",
    ],
    tags: ["Python", "pandas", "GTFS", "Scenario analysis", "BI dashboard"],
    highlight: "~2,000 buses · 2 scenarios to 2030",
    tile: { bg: "#d8f36b", fg: "#141414", icon: "zap" },
  },
  {
    title: "AquaSave",
    short: "AquaSave",
    category: "IoT & Hardware",
    context: "IE University · Python I · Team project",
    desc: "A water-efficiency tool for farmers. It simulates IoT sensor data, stores readings and shows them in a dashboard, to help farmers cut water waste.",
    role: ["Built the setup, storage layer, CLI, sensor simulator and sample data."],
    tags: ["Python", "IoT", "CLI"],
    tile: { bg: "#bfe3ff", fg: "#0d2a44", icon: "droplet" },
  },
  {
    title: "Fridge Friends",
    short: "Fridge Friends",
    category: "Product",
    context: "Tech Venture Bootcamp · Team of 5 · 9 days",
    desc: "A computer-vision app that scans your fridge and suggests recipes. It also has a B2B mode for cafés that detects low stock and drafts supplier orders.",
    tags: ["Computer vision", "MVP", "Product"],
    highlight: "Working MVP in 9 days",
    tile: { bg: "#ffb38a", fg: "#3a1606", icon: "camera" },
  },
  {
    title: "Drone Navigation without GPS",
    short: "Drone CNN",
    category: "AI & Agents",
    context: "Graduation project · PSUT",
    desc: "A CNN segmentation model that lets drones navigate in places where GPS isn't available.",
    tags: ["Deep learning", "Computer vision", "Python"],
    highlight: "Dice 0.9155 · mIoU 0.8658",
    tile: { bg: "#e9e4ff", fg: "#2a1d6b", icon: "navigation" },
  },
  {
    title: "Semantic Clinical-Trial Search",
    short: "Trial Search",
    category: "AI & Agents",
    context: "IE University · Machine Learning",
    desc: "A PySpark Word2Vec pipeline that matches oncology clinical-trial text to a search query and returns the top 50 results.",
    tags: ["PySpark", "Word2Vec", "NLP"],
    tile: { bg: "#ffffff", fg: "#141414", icon: "search" },
  },
  {
    title: "Class Network Graph Analysis",
    short: "Network Graph",
    category: "Data & Strategy",
    context: "IE University · Discrete Mathematics",
    desc: "An applied graph-theory study that models a class as a network to analyse connections and communities.",
    tags: ["Graph theory", "Network analysis"],
    tile: { bg: "#c9f0dc", fg: "#0d3a24", icon: "share" },
  },
];

const ventures: Venture[] = [
  {
    title: "OTH: AI Governance Platform",
    desc: "A concept for one company-wide app, in the style of Odoo, that centralises a company's AI agents, LLMs and automations. The aim is to stop rogue agents and solve agent authentication.",
    tag: "Concept",
  },
  {
    title: "Productised AI Automations",
    desc: "Packaging Claude-based workflow automations as a service, starting with digital agencies.",
    tag: "Exploring",
  },
  {
    title: "Cross-Border Deal Brokering",
    desc: "Independent intermediary work. I brokered an EdTech content-rights acquisition between a Chinese company and a Jordanian publisher.",
    tag: "Active",
  },
];

const education: EducationItem[] = [
  {
    school: "IE University, Madrid",
    degree: "Master in Computer Science & Business Technology",
    period: "2026 – present",
  },
  {
    school: "Princess Sumaya University for Technology",
    degree: "Bachelor's in Cybersecurity",
    period: "Amman, Jordan",
  },
];

const certifications: string[] = ["AWS Cloud Security", "AWS Cloud Foundations"];

export const defaultContent: Content = {
  profile,
  hero,
  about,
  glance,
  skills,
  experience,
  projects,
  ventures,
  education,
  certifications,
};
