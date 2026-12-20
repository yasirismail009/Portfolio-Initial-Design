import { caseStudies } from "./caseStudies";

// Source of truth: "Muhammad Yasir — AI Engineer" CV. Keep the site in step with it.
export const profile = {
  name: "Muhammad Yasir Ismail",
  short: "Yasir",
  role: "Applied AI Engineer",
  roles: ["Forward Deployed Engineer", "Applied AI Engineer", "Agentic AI Systems"],
  location: "Islamabad, Pakistan",
  availability: "Open to remote · full-time, contract or consulting",
  email: "yasirismail321@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-yasir-ismail-b77682250/",
  github: "https://github.com/yasirismail009",
  kampalo: "https://kampalo.com/",
  terrasky: "https://www.terraskyai.com/",
  cv: "/Muhammad-Yasir-Ismail-CV.pdf",
};

/** Dated roles, used by the career timeline chart. */
export const experience = [
  {
    company: "LMNTRIX",
    role: "Senior Software Engineer — AI & Fullstack",
    start: 2023.0,
    end: null,
    label: "Jan 2023 – Present · Remote",
    color: "#7f9bd6",
    points: [
      "Built Kampalo, an AI marketing companion, and its MCP server",
      "LangGraph supervisor agents for anomaly detection (LMNTRIX XDR) and audit intelligence",
      "Enterprise RAG over PDF, Excel and Word with citation-backed answers",
      "Self-hosted LLMs (Ollama, vLLM) with evaluation pipelines that reduced hallucination",
      "Next.js SSR migration: SEO and load times improved by 40%",
    ],
  },
  {
    company: "Pligence",
    role: "Fullstack Developer",
    start: 2021.08,
    end: 2022.96,
    label: "Feb 2021 – Dec 2022 · Lahore",
    color: "#5b8def",
    points: [
      "Designed Kafka-based microservices and event-driven systems",
      "Built REST and GraphQL APIs for billing, notifications and audit logging",
    ],
  },
  {
    company: "Generate Intel · Oric",
    role: "Frontend Developer",
    start: 2019.33,
    end: 2021.12,
    label: "May 2019 – Feb 2021",
    color: "#c7d2e6",
    points: [
      "Real-time threat intelligence dashboards in React",
      "Reusable UI component libraries and third-party API integrations",
    ],
  },
];

/** Full CV experience, used by the Experience section. */
export const cv = [
  {
    id: "lmntrix",
    title: "Senior Software Engineer — AI & Fullstack",
    org: "LMNTRIX",
    when: "Jan 2023 – Present",
    where: "Islamabad / Remote",
    tags: ["LangGraph", "MCP", "RAG", "Ollama", "vLLM", "Next.js"],
    groups: [
      {
        items: [
          "Built **Kampalo**, an AI marketing companion that brings ads, analytics, SEO and CRM data into one workspace, with agents that plan, generate and optimise multi-channel campaigns",
          "Designed and shipped the **Kampalo MCP server** with tools across Google Ads, Meta, GA4, Search Console, Shopify, TikTok and WordPress, so outside AI agents can read metrics and take actions safely",
          "Architected the **marketing automation agent**: it writes content (text, AI images, video), posts to LinkedIn, X, Facebook and Reddit, creates ads and tracks results, with a propose-then-approve step before anything goes live",
          "Added feedback-driven agent memory, so campaign advice improves based on real engagement data",
          "Built the onboarding and prompt-flow UX in Next.js/React so non-technical marketers can direct agents without writing prompts",
          "Handled technical onboarding and API integrations for partner marketing agencies in the USA, Canada, UAE and UK",
          "Built LangGraph supervisor agents that orchestrate specialist sub-agents for anomaly detection in cybersecurity (LMNTRIX XDR) and audit intelligence",
          "Designed enterprise RAG pipelines that extract insights from PDF, Excel and Word documents and give grounded, citation-backed answers",
          "Integrated MCP servers for tool interoperability, and deployed local LLM infrastructure (Ollama, vLLM) with evaluation pipelines that reduced hallucination",
          "Built LLM training pipelines: dataset cleaning and domain fine-tuning for compliance automation and enterprise QA",
          "Migrated core apps to Next.js SSR, improving SEO and load times by 40%. Mentored teams on adopting agentic AI",
        ],
      },
    ],
  },
  {
    id: "deployments",
    title: "AI Solutions Lead — Client Deployments",
    org: "Enterprise clients",
    when: "Client engagements",
    where: "KSA and remote",
    tags: ["Qwen ~27B", "On-prem", "Document AI", "Django", "FastAPI", "Celery"],
    groups: [
      {
        name: "Audit QA AI Agent and Financial Auditing Tool · audit firm and enterprise clients, KSA",
        items: [
          "Designed a multi-agent QA system that checks evidence, reviews audit procedures and validates compliance, with RAG over the firm's own audit documents",
          "Built anomaly detection agents that flag financial irregularities and compliance gaps; delivered on the Daleel analytics and auditing platform",
          "Running a fully self-hosted audit agent (Ollama → Qwen ~27B) behind the client's firewall with no external AI APIs, because the client data is confidential. Validated on dummy data first, then sized an on-prem server for 10–40 users",
          "The agent learns from each auditor's feedback and covers worksheets, statistical sampling with sample-size rationale, and final-return review",
        ],
      },
      {
        name: "Arabic → English PDF translation pipeline",
        items: [
          "Built document AI that translates Arabic contracts and audit documents into English while keeping the exact layout, with side-by-side output; extended from single-page to multi-page PDFs",
        ],
      },
      {
        name: "TerraSkyAI · agricultural drone analytics",
        items: [
          "Led the platform re-architecture: Django + ML backend, admin and client frontends, TypeScript, Feature-Sliced Design, security hardening",
          "Designed the ML job flow (Django → FastAPI /detect/ → Celery/Redis workers → callbacks) on an on-prem GPU server linked to an Azure-hosted app",
          "Ran orthomosaic processing for 50+ fields (~1,000 images per flight, 200+ flights, ~66,800 acre-scans a season), and chose tools by comparing WebODM Lightning, self-hosted ODM and Pix4D",
        ],
      },
      {
        name: "Lyca (lyca.sa) · Saudi consulting firm",
        items: [
          "Deployed and maintain 11 production frontend apps, including SSO, CMS, finance, Daleel, ticketing (CRP), support and timesheets",
        ],
      },
    ],
  },
  {
    id: "pligence",
    title: "Fullstack Developer",
    org: "Pligence",
    when: "Feb 2021 – Dec 2022",
    where: "Lahore",
    tags: ["Kafka", "Microservices", "REST", "GraphQL"],
    groups: [
      { items: ["Designed Kafka-based microservices and event-driven systems; built REST and GraphQL APIs for billing, notifications and audit logging"] },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    org: "Generate Intel Org (Remote) and Oric Business (Islamabad)",
    when: "May 2019 – Feb 2021",
    where: "Islamabad / Remote",
    tags: ["React", "Dashboards", "Component libraries"],
    groups: [
      { items: ["Built real-time threat intelligence dashboards in React, reusable UI component libraries and third-party API integrations"] },
    ],
  },
];

export const education = {
  degree: "Bachelor of Information Technology",
  school: "Quaid-i-Azam University, Islamabad",
  years: "2016–2020",
  certs: ["Advanced React.js (Meta)", "Advanced JavaScript (Meta)", "JavaScript Algorithms & Data Structures (freeCodeCamp)"],
  languages: ["English (professional)", "Urdu (native)"],
};

const AI_RE = /\b(AI|LLM|ML|Machine Learning|GPT|TensorFlow|OpenAI|NLP)\b/;
export const isAI = (c) => AI_RE.test([c.title, c.category, ...c.content.technologies].join(" "));

export function domainOf(c) {
  const k = c.category;
  if (/AI/.test(k)) return "AI & ML";
  if (/Secur|Cyber|Privacy|Risk/.test(k)) return "Security & Risk";
  if (/Analytics|Intelligence|Marketing/.test(k)) return "Data & Analytics";
  if (/Education/.test(k)) return "EdTech";
  if (/Web|UI|Design|Content|Transformation/.test(k)) return "Web & Product";
  return "Enterprise SaaS";
}

export const DOMAIN_COLORS = {
  "AI & ML": "#5b8def",
  "Security & Risk": "#7d87c9",
  "Data & Analytics": "#4fa3a5",
  EdTech: "#3fb68b",
  "Web & Product": "#c99a50",
  "Enterprise SaaS": "#64748b",
};

export function techCounts(limit = 10) {
  const t = {};
  caseStudies.forEach((c) => c.content.technologies.forEach((x) => (t[x] = (t[x] || 0) + 1)));
  return Object.entries(t)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, count]) => ({ name, count, projects: caseStudies.filter((c) => c.content.technologies.includes(name)) }));
}

export function domainCounts() {
  const d = {};
  caseStudies.forEach((c) => {
    const k = domainOf(c);
    (d[k] = d[k] || []).push(c);
  });
  return Object.entries(d)
    .sort((a, b) => b[1].length - a[1].length)
    .map(([name, projects]) => ({ name, value: projects.length, color: DOMAIN_COLORS[name], projects }));
}
