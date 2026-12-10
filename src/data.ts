// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Zaid Abdelqader",
  shortName: "Zaid",
  location: "Madrid, Spain",
  roles: [
    "Cybersecurity Engineer",
    "Cloud Security Enthusiast",
    "AI / ML Builder",
    "Business Technologist",
  ],
  tagline:
    "I build at the intersection of security, cloud, AI and business — turning technical depth into things that actually move the needle.",
  email: "zmqader214@gmail.com",
  github: "https://github.com/zaidsub",
  linkedin: "https://www.linkedin.com/in/zaid-abdelqader",
};

export const about = {
  text: "Cybersecurity graduate from Princess Sumaya University of Technology, now pursuing a Master's in Computer Science & Business Technology at IE University in Madrid. I've worked across security engineering, consulting and research — and on the side I broker cross-border deals and prototype startup ideas. I care about building technology that is secure by design and useful in the real world.",
  focus: [
    { title: "Security", desc: "Network analysis, SIEM, pentesting tooling and digital forensics." },
    { title: "Cloud", desc: "AWS-certified, hands-on with EC2, S3, IAM and VPC." },
    { title: "AI / ML", desc: "Computer vision, NLP and data pipelines with PySpark." },
    { title: "Business", desc: "Consulting, deal-making and turning ideas into ventures." },
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Security", items: ["Wireshark", "Burp Suite", "SIEM", "Kali Linux", "Autopsy", "FTK Imager"] },
  { group: "Cloud", items: ["AWS EC2", "S3", "IAM", "VPC"] },
  { group: "Data & AI", items: ["Python", "PySpark", "SQL", "Oracle", "Computer Vision", "NLP"] },
  { group: "Business & Web", items: ["Power BI", "Excel", "TypeScript", "React"] },
];

export const glance = [
  { label: "Currently", value: "MSc Computer Science & Business Technology, IE University" },
  { label: "Recently", value: "PwC Middle East · DC Technologies" },
  { label: "Focus", value: "Security · Cloud · AI" },
  { label: "Certified", value: "AWS Cloud Security · AWS Cloud Foundations" },
];

export type Experience = {
  company: string;
  role: string;
  period?: string;
  points: string[];
};

// Add a `period` (e.g. "2024 – 2025") to any entry to show dates.
export const experience: Experience[] = [
  {
    company: "PwC Middle East",
    role: "Intern — Clients & Markets (IFS)",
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
      "Worked hands-on with security tooling across monitoring, analysis and assessment.",
      "Applied network analysis, SIEM and forensics tools in real environments.",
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

export type ProjectCategory = "AI / ML" | "Product" | "Hardware" | "Data";

export type Project = {
  title: string;
  category: ProjectCategory;
  desc: string;
  tags: string[];
  highlight?: string;
  status?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Drone Navigation in GPS-Denied Environments",
    category: "AI / ML",
    desc: "Graduation project: a CNN-based segmentation model that lets drones navigate where GPS isn't available.",
    tags: ["Deep Learning", "Computer Vision", "Python"],
    highlight: "Dice 0.9155 · mIoU 0.8658",
  },
  {
    title: "Semantic Clinical-Trial Search",
    category: "AI / ML",
    desc: "PySpark Word2Vec pipeline that matches oncology clinical-trial text to a query and returns the top 50 results.",
    tags: ["PySpark", "Word2Vec", "NLP"],
    status: "In progress",
  },
  {
    title: "Fridge Friends",
    category: "Product",
    desc: "Computer-vision app that scans your fridge and suggests recipes — plus a B2B mode for cafés that detects low stock and drafts supplier orders.",
    tags: ["Computer Vision", "MVP", "Team of 5"],
    highlight: "Built in a 9-day bootcamp",
  },
  {
    title: "AquaSave",
    category: "Product",
    desc: "Water-efficiency CLI tool for farmers: simulated IoT sensor data, storage and a dashboard to cut water waste.",
    tags: ["Python", "IoT", "CLI"],
  },
  {
    title: "DEX — Companion Robot",
    category: "Hardware",
    desc: "A ~30cm self-balancing two-wheel robot on Raspberry Pi 5 with a camera, pan/tilt head, obstacle sensing and voice.",
    tags: ["Raspberry Pi 5", "Robotics", "Python"],
    status: "Planning",
  },
  {
    title: "Personal Focus Dashboard",
    category: "Product",
    desc: "A daily-focus dashboard — today view, projects, tasks and notes — originally designed as DEX's brain.",
    tags: ["Web", "Productivity"],
    status: "In progress",
  },
  {
    title: "Class Network Graph Analysis",
    category: "Data",
    desc: "Applied discrete-math study modelling a class as a graph to analyse connections and communities.",
    tags: ["Graph Theory", "Network Analysis"],
  },
  {
    title: "Housing Price Prediction",
    category: "Data",
    desc: "Machine-learning model predicting housing prices from property features.",
    tags: ["ML", "Regression", "Python"],
  },
];

export const ventures = [
  {
    title: "Cross-Border Deal Brokering",
    desc: "Independent business intermediary — brokered an EdTech content-rights acquisition between a Chinese company and a Jordanian publisher.",
    tag: "Active",
  },
  {
    title: "OTH — AI Governance Platform",
    desc: "Concept for an Odoo-style suite that centralises a company's AI agents, LLMs and automations to stop rogue agents and solve agent authentication.",
    tag: "Concept",
  },
  {
    title: "Productised AI Automations",
    desc: "Packaging Claude-based workflow automations as a service, starting with digital agencies.",
    tag: "Exploring",
  },
];

export const education = [
  {
    school: "IE University — Madrid",
    degree: "Master in Computer Science & Business Technology",
    period: "2026 – present",
  },
  {
    school: "Princess Sumaya University for Technology",
    degree: "Bachelor's in Cybersecurity",
    period: "Amman, Jordan",
  },
];

export const certifications = ["AWS Cloud Security", "AWS Cloud Foundations"];
