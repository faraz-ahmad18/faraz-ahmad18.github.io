import type { IconType } from "react-icons";
import {
  SiPython, SiJavascript, SiTypescript, SiHtml5, SiCss, SiSpring, SiReact,
  SiNodedotjs, SiExpress, SiTensorflow, SiNextdotjs, SiGooglecloud, SiDocker,
  SiKubernetes, SiJenkins, SiGit, SiMysql, SiPostgresql, SiMongodb, SiSnowflake,
  SiRedis, SiGooglebigquery, SiLeetcode, SiCodechef, SiX, SiInstagram, SiGithub,
  SiLangchain, SiPytorch, SiKeras, SiGo, SiVuedotjs, SiApachespark,
  SiApacheairflow, SiGithubactions,
} from "react-icons/si";
import { FaJava, FaAws, FaLinkedinIn } from "react-icons/fa6";
import {
  Boxes, BrainCircuit, Database, DatabaseZap, Gauge, Layers, Mail, MessageSquareText,
  Network, Server, Sparkles, Workflow, Bot,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* All site content lives here. Edit this file to update the site.     */
/* ------------------------------------------------------------------ */

/** lucide icons share the react-icons call signature closely enough for our use */
const lu = (i: unknown) => i as IconType;

export const profile = {
  firstName: "Faraz",
  lastName: "Ahmad",
  role: "Senior Software Engineer",
  company: "Samsung",
  location: "Bengaluru, Karnataka",
  education: "B.Tech Computer Science & Eng · CGPA 8.8",
  email: "fa6879@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1e7dkncTDkLUcPvjxOaCmSDJ6TBSN3qkH/view?usp=sharing",
  /** About card portrait: transparent cutout shown over a backdrop */
  portrait: "/img/webp/portrait-cutout.webp",
  /** animated version, not in use (kept to switch back to later) */
  portraitAnimated: "/img/webp/portrait-animated.webp",
  /** short status line above the name in the hero */
  status: "Building LLM tools at Samsung",
  roles: [
    "Full Stack AI Engineer",
    "LLM Application Builder",
    "ML Infrastructure Engineer",
    "Distributed Systems Engineer",
    "Backend Architect",
    "Competitive Programmer",
  ],
};

export const stats = [
  { value: 5, suffix: "+", label: "Years experience" },
  { value: 65, suffix: "%", label: "Faster reports with an LLM + RAG assistant" },
  { value: 95, suffix: "%+", label: "Answer accuracy behind CI-gated LLM evals, up from 75%" },
  { value: 150, suffix: "", label: "Weekly users of the agentic RAG assistant I designed" },
];

export type Social = { label: string; href: string; icon: IconType };

export const socials: Social[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/faraz-ahmad18/", icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/faraz-ahmad18", icon: SiGithub },
  { label: "LeetCode", href: "https://leetcode.com/fa6879/", icon: SiLeetcode },
  { label: "CodeChef", href: "https://www.codechef.com/users/faraz6879", icon: SiCodechef },
  { label: "Email", href: "mailto:fa6879@gmail.com", icon: lu(Mail) },
  { label: "X / Twitter", href: "https://x.com/FarazAhmad0018", icon: SiX },
  { label: "Instagram", href: "https://instagram.com/faraz_ahmad18", icon: SiInstagram },
];

export const about = {
  paragraphs: [
    "I'm a **Senior Software Engineer** at Samsung with 5+ years of experience building production **LLM applications, ML infrastructure, and distributed backend systems**. I work across the stack, from RAG pipelines and model training to Next.js front ends and Spring Boot services on Kubernetes.",
    "At Samsung I own the design of **Ask Campaign**, an agentic LLM assistant on Gemini that answers questions over 50M+ campaign events a day using SQL, metric and chart tools. It has 150 weekly users and cut report time by 65%. Its **hybrid RAG** retrieval (pgvector, full-text search and a reranker) sits behind an **evaluation gate in CI** that took answer accuracy from 75% to over 95%.",
    "I also built an end-to-end **MLOps pipeline on GCP Vertex AI** that took model retraining from five days to 18 hours, led the **Airflow migration** from AWS to GCP for a 25% cost reduction, and mentor junior engineers through code reviews and their first design docs.",
    "Beyond work, I'm a competitive programmer with a **4-star CodeChef rating** (max 1936) and Institute Rank 1, and I hold a **Deep Learning** certification from NPTEL, IIT Madras.",
  ],
  highlights: [
    "LLM apps, agents & RAG",
    "LLM evaluation & MLOps",
    "Full stack (Next.js + Spring Boot)",
    "Cloud native (AWS & GCP)",
    "Distributed systems",
    "Competitive programming",
  ],
};

export type Job = {
  role: string;
  team?: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  tech: string[];
  wins: { metric: string; text: string }[];
};

export const experience: Job[] = [
  {
    role: "Senior Software Engineer",
    team: "Campaign Analytics, AI/ML & Data Platform",
    company: "Samsung",
    period: "Jan 2024 – Present",
    location: "Bengaluru, KA",
    current: true,
    tech: ["Gemini", "Vertex AI", "RAG", "pgvector", "LangChain", "PyTorch", "Next.js", "React", "Spring Boot", "Python", "GKE", "Docker", "PostgreSQL", "Grafana", "Apache Airflow", "BigQuery"],
    wins: [
      { metric: "150 weekly users", text: "Owned the design of **Ask Campaign**, an **agentic LLM assistant** on Gemini (Vertex AI) with SQL, metric-search, breakdown and chart tools over **50M+ events a day**, cutting report-generation time by 65%." },
      { metric: "75% → 95%+ accuracy", text: "Built the **LLM evaluation** pipeline: a 200+ question gold set scored on execution accuracy and recall@5, plus an **LLM judge** calibrated to human labels (90%+ agreement), gating every release in CI." },
      { metric: "Hybrid RAG", text: "Built retrieval with **text-embedding-004** embeddings in **pgvector** (Cloud SQL), Postgres full-text search and a **reranker**, routing simple questions to a smaller, faster model." },
      { metric: "5 days → 18 hours", text: "Built an end-to-end **MLOps pipeline on GCP Vertex AI** for a PyTorch email subject-line model, using distributed training to cut retraining time." },
      { metric: "40% faster queries", text: "Engineered a caching layer on in-memory bitmap **Featurebase DB** and Python for querying the large-scale campaign dataset." },
      { metric: "30% less deploy time", text: "Architected a **full-stack campaign analytics platform** with Next.js and React, shipped through a CI/CD pipeline on Docker and Google Cloud Build." },
      { metric: "60% faster detection", text: "Designed **Spring Boot microservices on GKE** with **Grafana** monitoring across 12 services, plus an **on-call agent** that queries Grafana and logs." },
      { metric: "25% cost reduction", text: "Wrote the design doc for and led the **Apache Airflow** migration from AWS to GCP, moving Spark jobs to BigQuery." },
      { metric: "2 engineers mentored", text: "**Mentored two junior engineers** through code reviews, pairing and their first design docs." },
    ],
  },
  {
    role: "Software Engineer",
    team: "Backend & Data Systems",
    company: "CommerceIQ",
    period: "Aug 2022 – Dec 2023",
    location: "Bengaluru, KA",
    tech: ["Python", "TensorFlow", "Go", "Next.js", "Vue.js", "AWS Lambda", "SNS", "SQS", "Step Functions", "Spring Boot", "Node.js", "MySQL", "Snowflake", "Selenium"],
    wins: [
      { metric: "70% less overhead", text: "Implemented **AI-driven anomaly detection** using Python and TensorFlow for SLA-breach alerting, reducing manual support overhead." },
      { metric: "3× throughput", text: "Built a **Go-based event-ingestion service** handling 10K+ requests per second, 3× the throughput of the previous Java implementation." },
      { metric: "24h → 2h lag", text: "Engineered a **real-time ML feature pipeline** using AWS Lambda, SNS and Step Functions, cutting data lag from 24 hours to 2." },
      { metric: "60% faster loads", text: "Migrated the UI from **Vue.js to Next.js** with server-side rendering, reducing page-load latency from 2s to 800ms." },
      { metric: "3 clients/sec", text: "Built an automated report generation service with **Node.js, MySQL** and Handlebars, with Mailchimp & Jenkins automation." },
      { metric: "90% time reduction", text: "Automated daily report processing using **Selenium**, reducing download/backfill operations from 1 hour to 45 seconds." },
      { metric: "50% faster scraping", text: "Optimized Amazon Vendor Central data scraping via **multi-threading** for concurrent data retrieval." },
    ],
  },
];

export type Skill = { name: string; icon: IconType; color: string };
export type SkillGroup = { title: string; level: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "AI / ML & LLM",
    level: "Production",
    items: [
      { name: "RAG", icon: lu(DatabaseZap), color: "var(--brand)" },
      { name: "Vector Databases", icon: lu(Layers), color: "var(--brand)" },
      { name: "LangChain", icon: SiLangchain, color: "currentColor" },
      { name: "Prompt Eng.", icon: lu(MessageSquareText), color: "var(--brand)" },
      { name: "LLM Evaluation", icon: lu(Gauge), color: "var(--brand)" },
      { name: "AI Agents", icon: lu(Bot), color: "var(--brand)" },
      { name: "PyTorch", icon: SiPytorch, color: "#ee4c2c" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#ff6f00" },
      { name: "Keras", icon: SiKeras, color: "#d00000" },
      { name: "MLOps", icon: lu(Workflow), color: "var(--brand)" },
      { name: "Distributed Training", icon: lu(BrainCircuit), color: "var(--brand)" },
    ],
  },
  {
    title: "Languages",
    level: "Expert",
    items: [
      { name: "Python", icon: SiPython, color: "#3776ab" },
      { name: "Java", icon: FaJava, color: "#f89820" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Go", icon: SiGo, color: "#00add8" },
      { name: "SQL", icon: lu(Database), color: "var(--brand)" },
      { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS3", icon: SiCss, color: "#1572b6" },
    ],
  },
  {
    title: "Frontend & Backend",
    level: "Proficient",
    items: [
      { name: "React", icon: SiReact, color: "#61dafb" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "Vue.js", icon: SiVuedotjs, color: "#4fc08d" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
      { name: "Express", icon: SiExpress, color: "currentColor" },
      { name: "Spring Boot", icon: SiSpring, color: "#6db33f" },
      { name: "REST APIs", icon: lu(Server), color: "var(--brand)" },
      { name: "Microservices", icon: lu(Boxes), color: "var(--brand)" },
    ],
  },
  {
    title: "Cloud & DevOps",
    level: "Proficient",
    items: [
      { name: "AWS", icon: FaAws, color: "#ff9900" },
      { name: "GCP", icon: SiGooglecloud, color: "#4285f4" },
      { name: "Vertex AI", icon: lu(Sparkles), color: "#4285f4" },
      { name: "Docker", icon: SiDocker, color: "#2496ed" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326ce5" },
      { name: "CI/CD", icon: SiGithubactions, color: "#2088ff" },
      { name: "Jenkins", icon: SiJenkins, color: "#d24939" },
      { name: "Git", icon: SiGit, color: "#f05032" },
    ],
  },
  {
    title: "Data & Databases",
    level: "Proficient",
    items: [
      { name: "Apache Spark", icon: SiApachespark, color: "#e25a1c" },
      { name: "Airflow", icon: SiApacheairflow, color: "#017cee" },
      { name: "ETL Pipelines", icon: lu(Network), color: "var(--brand)" },
      { name: "BigQuery", icon: SiGooglebigquery, color: "#669df6" },
      { name: "Snowflake", icon: SiSnowflake, color: "#29b5e8" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "Redis", icon: SiRedis, color: "#ff4438" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "DynamoDB", icon: lu(Database), color: "#4053d6" },
    ],
  },
];

export type ProjectCategory = "ml" | "fullstack";

export type Project = {
  title: string;
  type: string;
  year?: string;
  categories: ProjectCategory[];
  image: string;
  summary: string;
  details: string[];
  tech: string[];
  github: string;
  demo?: string;
  /** button text for `demo`; defaults to "Live demo" */
  demoLabel?: string;
};

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ml", label: "AI / ML" },
  { id: "fullstack", label: "Full Stack" },
];

export const projects: Project[] = [
  {
    title: "Carryover",
    type: "Desktop App · Full Stack AI",
    year: "2026",
    categories: ["ml", "fullstack"],
    image: "/img/webp/carryover.webp",
    summary:
      "One memory for all your AIs: a local-first desktop app that brings your Claude, ChatGPT, Claude Code, Codex and Antigravity chats into one private memory graph.",
    details: [
      "Imports chat history from five AI apps into one visual memory graph with full-text search and a timeline, stored locally in SQLite.",
      "Sends one prompt to several models side by side. A judge model scores the anonymized answers twice with the order swapped and only shows a verdict when both passes agree.",
      "Extracts memory facts you approve and shares them with other AI tools through a built-in MCP server or CLAUDE.md / AGENTS.md.",
      "Needs no paid API keys: it runs through the Claude, Codex and Gemini CLIs, local Ollama models and OpenAI-compatible endpoints.",
      "Privacy filter and encrypted backups (Argon2id + XChaCha20-Poly1305), with tests across the TypeScript core and Rust host and ADRs documenting the design.",
    ],
    tech: ["Tauri", "Rust", "React", "TypeScript", "SQLite", "MCP", "Ollama"],
    github: "https://github.com/faraz-ahmad18/carryover",
    demo: "https://carryoverapp.github.io/carryover/",
    demoLabel: "Website & demo",
  },
  {
    title: "CodeLens",
    type: "Full Stack AI",
    year: "2025",
    categories: ["fullstack", "ml"],
    image: "/img/webp/codelens.webp",
    summary: "AI-powered algorithm visualizer that turns code into step-by-step execution traces.",
    details: [
      "Generates step-by-step execution traces for sorting, trees, graphs, linked lists, stacks and dynamic programming.",
      "Uses the Groq LLM API with structured JSON outputs to produce execution traces and complexity analyses.",
      "Interactive visualizations with D3.js and React Flow, plus a Monaco code editor.",
      "Google SSO authentication with NextAuth.",
    ],
    tech: ["Next.js", "TypeScript", "Groq LLM API", "D3.js", "Python", "GCP", "NextAuth"],
    github: "https://github.com/faraz-ahmad18/codelens",
    demo: "https://codelens-tohr.vercel.app/",
  },
  {
    title: "MedScan AI",
    type: "Full Stack AI",
    categories: ["ml", "fullstack"],
    image: "/img/webp/medscanai.webp",
    summary: "AI-powered health companion with 22 intelligent modules.",
    details: [
      "Pill scanner, lab report reader, skin analysis and symptom checker.",
      "Vitals tracker, X-ray reader, food scanner, and more: 22 modules in total.",
      "Powered by Gemini AI, built on Next.js and TypeScript with NextAuth.",
    ],
    tech: ["Next.js", "TypeScript", "Gemini AI", "NextAuth"],
    github: "https://github.com/faraz-ahmad18/medscan-ai",
    demo: "https://medscansai.vercel.app/",
  },
  {
    title: "Sign Language Detector",
    type: "ML / Computer Vision",
    year: "2022",
    categories: ["ml"],
    image: "/img/webp/SignLanguageDetector.webp",
    summary: "Real-time Indian Sign Language recognition at 93.39% accuracy.",
    details: [
      "Convolutional neural network built with Keras / TensorFlow reaching 93.39% accuracy.",
      "Custom dataset of 1,500+ images with Gaussian blur preprocessing.",
      "OpenCV pipeline for real-time gesture capture, with a Tkinter interface and Hunspell-powered word suggestions.",
    ],
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "Tkinter"],
    github: "https://github.com/faraz-ahmad18/Sign-language-Detector",
  },
];

export type Achievement = {
  title: string;
  text: string;
  icon: "star" | "trophy" | "cert" | "award" | "network" | "laptop" | "briefcase" | "code" | "google";
  href?: string;
  linkLabel?: string;
  featured?: boolean;
};

export const achievements: Achievement[] = [
  { title: "4-Star CodeChef Coder", text: "Maximum rating of **1936** with Institute Rank 1 at Galgotias University.", icon: "star", href: "https://www.codechef.com/users/faraz6879", linkLabel: "View profile", featured: true },
  { title: "CodeChef LunchTime", text: "Secured **243rd rank** among 5,364 candidates with Institute Rank 1.", icon: "trophy" },
  { title: "Deep Learning Certification", text: "Certified through **NPTEL, IIT Madras** in neural networks, CNNs, RNNs, and optimization techniques.", icon: "cert", href: "https://drive.google.com/file/d/1LzszIqy4fqHfnACohwSh4Q8P3-BM5njU/view?usp=sharing", linkLabel: "View certificate", featured: true },
  { title: "Technical Recognition at Samsung", text: "Recognized for exceptional **performance optimization** and cost reduction in current role.", icon: "award" },
  { title: "Cisco CCNAv7: Intro to Networks", text: "Certified in networking fundamentals, protocols, and OSI model architecture.", icon: "network", href: "https://drive.google.com/file/d/1i8r0c3IxHJWQRRYHNXPGIBM_cFnBDTc0/view?usp=sharing", linkLabel: "View certificate" },
  { title: "Coding Ninjas Certification", text: "Certified in Data Structures & Algorithms by **Coding Ninjas**.", icon: "laptop", href: "https://drive.google.com/file/d/1cYuJFHhBeZsmonLQ_fCXkMwtpgK4-tyD/view?usp=sharing", linkLabel: "View certificate" },
  { title: "Wipro Certification", text: "Professional certification issued by **Wipro**.", icon: "briefcase", href: "https://drive.google.com/file/d/16lVUCdht3-ze14-qMdg_9odKH_3pBmq9/view?usp=sharing", linkLabel: "View certificate" },
  { title: "LeetCode 250+ Solved", text: "Solved **250+ problems** on LeetCode, strengthening DSA and problem-solving skills.", icon: "code", href: "https://leetcode.com/fa6879/", linkLabel: "View profile" },
  { title: "Google Code Jam: Round 1", text: "Qualified and competed in **Google Code Jam Round 1** among thousands of global participants.", icon: "google", href: "https://drive.google.com/file/d/1slYgrf6FA6DpKAj-t8qHFSRXq904WsLJ/view?usp=sharing", linkLabel: "View certificate", featured: true },
];

export const education = {
  degree: "Bachelor of Technology in Computer Science and Engineering",
  school: "Galgotias University, Greater Noida",
  period: "Aug 2018 – May 2022",
  gpa: "8.8 / 10",
  highlights: [
    "Institute Rank 1 in Competitive Programming",
    "4-Star CodeChef (max rating 1936)",
    "Deep Learning Certification, NPTEL, IIT Madras",
    "Cisco Intro to Networks Certification",
  ],
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Awards" },
  { id: "contact", label: "Contact" },
];
