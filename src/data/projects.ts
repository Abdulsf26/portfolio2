/* ─────────────────────────────────────────────────────────────────────────────
 *  projects.ts — Projects registry (Abdul Rahuman M)
 *  Sources: abdulhks.devs.dev/work, github.com/Abdulsf26 and
 *  Abdul's résumé (Dec 2026). Add future projects here once, with matching
 *  screenshots in src/features/projects/screens.ts (keep IDs in sync).
 * ───────────────────────────────────────────────────────────────────────────── */

export type ProjectCategory = "web" | "data" | "ai" | "security" | "iot";

export interface ProjectCategoryConfig {
  slug: ProjectCategory;
  label: string;
  icon: string;
}

export interface ProjectItem {
  id: string;
  repository: string;
  website?: string;
  reportUrl?: string;
  title: string;
  summary: string;
  description: string;
  techStack: string[];
  category: ProjectCategory;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategoryConfig[] = [
  { slug: "web", label: "Web Development", icon: "globe" },
  { slug: "data", label: "Data Science", icon: "chart" },
  { slug: "ai", label: "AI / ML", icon: "brain" },
  { slug: "security", label: "Cybersecurity", icon: "shield" },
  { slug: "iot", label: "IoT & Embedded", icon: "cpu" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "hks-health",
    repository: "HEALTH_CARE_APP",
    website: "https://health-care-system-teal.vercel.app/",
    title: "HKS – Health Knowledge System",
    summary: "A SaaS healthcare platform where every patient gets a unique HUID.",
    description:
      "HKS connects patients, doctors, nurses and medical staff in one place. It includes secure OTP-based login, role-based access, real-time health records, drug–allergy conflict alerts and a digital health card (HUID) for every patient. A demo mode with mock data lets anyone explore a role portal without signing up.",
    techStack: ["React", "TypeScript", "SaaS", "Healthcare"],
    category: "web",
    featured: true,
  },
  {
    id: "ramadan-food-app",
    repository: "RAMADAN-FOOD-APP",
    website: "https://ssnsnumuslim.onrender.com/",
    title: "SSN/SNU Muslims – Ramadan Food App",
    summary: "Ramadan food scheduling for a community — Sahar & Iftar, organised.",
    description:
      "A SaaS product with a simple but feature-rich Ramadan food scheduling app, tailored specifically to the needs of a community organisation. Students sign in with a Digital ID to manage their Sahar and Iftar food orders during Ramadan.",
    techStack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    category: "web",
    featured: true,
  },
  {
    id: "portfolio-showcase",
    repository: "PORTFOLIO",
    website: "https://abdulhks.devs.dev/",
    title: "Portfolio – Personal Showcase",
    summary: "A responsive portfolio showcasing skills, projects and achievements.",
    description:
      "A responsive, clean and attractive web application to showcase skills, achievements, projects and a passion for technology — spanning data science, full-stack development and cybersecurity.",
    techStack: ["React", "Vite", "Styled-Components", "Framer Motion"],
    category: "web",
    featured: true,
  },
  {
    id: "data-dashboards",
    repository: "DATA_DASHBOARDS",
    title: "Data Visualization Dashboards",
    summary: "Power BI & Tableau dashboards over 33k bookings, 6,234 titles and 516 matches.",
    description:
      "Three quantified dashboards: a three-page Power BI dashboard exploring 33,000 Uber bookings by date, vehicle type and booking status, with filters and drill-through views; a Tableau dashboard built on 6,234 cleaned Netflix records (57 apparent duplicates verified as distinct releases, 476 titles with no country data handled); and DAX measures comparing Virat Kohli's performance by opponent and year across 516 international cricket matches.",
    techStack: ["Power BI", "Tableau", "DAX", "Python"],
    category: "data",
    featured: true,
  },
  {
    id: "agricultural-automation",
    repository: "AGRI_AUTOMATION",
    reportUrl: "/agricultural-automation/agri-report.pdf",
    title: "Agricultural Automation — Automated Irrigation",
    summary: "ESP32 irrigation controller — pump on when the soil gets thirsty.",
    description:
      "An ESP32 controller that starts a pump when soil moisture falls below a set threshold, with Wi-Fi monitoring for remote soil-moisture, temperature and humidity checks. Easy to use and power-efficient, designed to simplify farming operations. Gallery shots are from the project report in the repo: the HKSEco dashboard, the bench setup and the ESP32 data log.",
    techStack: ["ESP32", "Soil Moisture Sensor", "Relay", "Wi-Fi", "IoT"],
    category: "iot",
  },
  {
    id: "django-ecommerce",
    repository: "DJANGO_PROJECT",
    title: "Django E-Commerce Website",
    summary: "A complete e-commerce platform with authentication, cart & checkout.",
    description:
      "A complete e-commerce platform built with Django — authentication, cart and a full checkout flow, with a Python backend and HTML/CSS templates powering the storefront.",
    techStack: ["Django", "Python", "HTML", "CSS"],
    category: "web",
  },
  {
    id: "intentpay",
    repository: "INTENTPAY",
    title: "IntentPay — Payment Fraud Detection",
    summary: "Offline payment fraud detection for older adults — alerts in Tamil & English.",
    description:
      "An offline payment simulator for older adults, with voice input, spending summaries and fraud warnings in Tamil and English. An Isolation Forest trained on each simulated user's spending history flags payments by unusual spending, recipient risk and the user's stated reason for paying — F1 score 0.89 (0.94 precision, 0.83 recall) on 385 synthetic payments. Built at the Drunix hackathon.",
    techStack: ["Python", "Streamlit", "Isolation Forest", "Machine Learning"],
    category: "ai",
    featured: true,
  },
  {
    id: "hks-vault",
    repository: "HKS-VALUT",
    title: "HKS Vault — Steganography Workbench",
    summary: "Local-only steganography: hide & reveal secrets in PNG, WAV or text.",
    description:
      "A local-first steganography workbench in Abdul's security toolkit. It hides private text or files inside supported carriers (PNG images, WAV audio or text), reveals them back with an optional passphrase, and can split a carrier into verified parts for safe transfer — all in a browser interface served locally, with nothing uploaded to a cloud service.",
    techStack: ["FastAPI", "Python", "Pillow", "Cryptography"],
    category: "security",
  },
  {
    id: "notary",
    repository: "NOTARY",
    title: "Notary — AI Agent Verification",
    summary: "Verifies an AI agent actually saved its work — signed, SHA-256-linked receipts.",
    description:
      "A prototype that checks whether an AI agent's changes were saved, even when an API reports success. A knapsack algorithm selects the most relevant tools from a catalog of 86 simulated tools while limiting tokens spent on tool descriptions, and every outcome is recorded in a signed receipt linked using SHA-256 hashes.",
    techStack: ["React", "Node.js", "MCP", "AI Agents"],
    category: "ai",
    featured: true,
  },
  {
    id: "hks-program",
    repository: "HKS_PROGRAM",
    title: "HKS Program — Windows Device Monitoring",
    summary: "Self-hosted Windows monitoring — live status & logs in the browser.",
    description:
      "A self-hosted dashboard displaying live system status, hardware information and logs in a browser on the local network — a Python tool for keeping an eye on a Windows machine from anywhere on the LAN.",
    techStack: ["Python", "Windows", "Dashboard"],
    category: "security",
  },
  {
    id: "insta-scraper",
    repository: "INSTA_COMMENTS_SCRAPER",
    title: "HKS_67 — Instagram Comments Collector",
    summary: "Chrome extension that collects Instagram comments and exports clean data.",
    description:
      "HKS_67 is a Chrome (Manifest V3) extension that collects the comments on an Instagram post — including reply threads — and exports them as clean data you can actually analyse. It runs locally in your browser: your session, your export, no telemetry.",
    techStack: ["JavaScript", "Chrome MV3", "HTML", "CSS"],
    category: "data",
  },
];

export function getProjectsByCategory(cat: ProjectCategory): ProjectItem[] {
  return PROJECTS.filter((p) => p.category === cat);
}

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((p) => p.featured);
}
