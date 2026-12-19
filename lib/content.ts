export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://kiplimolabs.vercel.app";

export interface Project {
  slug: string;
  title: string;
  category: "Health-tech" | "E-commerce & POS" | "Fintech";
  tag: string;
  role: string;
  summary: string;
  details: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  year: number;
  status: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface PublicRepo {
  name: string;
  description: string;
  language: string;
  url: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface DocExample {
  title: string;
  description: string;
  url?: string;
}

export interface Note {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  body: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "clinix",
    title: "Clinix",
    category: "Health-tech",
    tag: "Health-tech",
    role: "Architecture & full-stack development",
    summary:
      "Multi-tenant clinic management system built for Kenyan clinics covering appointments, patient records, staff and inventory.",
    details:
      "Role-based access (Admin, Doctor, Nurse, Receptionist), shared-schema multi-tenancy, supervisor-approval flow for access to diagnoses, and a JWT-secured API built with the Kenya Data Protection Act in mind. Deployment planned on Render, Neon and Vercel, with M-Pesa payments planned.",
    problem:
      "Clinics need structured digital records, appointment scheduling, staff coordination and inventory tracking without exposing sensitive patient diagnoses across roles.",
    approach:
      "Built a shared-schema multi-tenant backend in Django with a React frontend and PostgreSQL database. Implemented role-based access control for Admin, Doctor, Nurse and Receptionist roles, a supervisor-approval workflow for diagnosis access, and JWT authentication.",
    outcome:
      "In progress. Core multi-tenancy, role permissions and records workflows are under active development, with M-Pesa payment integration planned.",
    stack: ["Django", "React", "PostgreSQL"],
    year: 2026,
    status: "In progress",
    featured: true,
  },
  {
    slug: "pandastyles-kenya",
    title: "Pandastyles Kenya",
    category: "E-commerce & POS",
    tag: "Retail & POS",
    role: "Full-stack & POS development",
    summary:
      "Modernization of an online store for premium mitumba (secondhand) clothing in Kenya, paired with a point-of-sale system so the website and physical shop share one inventory and one admin.",
    details:
      "Django and Tailwind CSS storefront, React POS interface, and M-Pesa (Daraja) payment integration.",
    problem:
      "Running a physical shop alongside an online store often splits inventory across separate tools, causing stock mismatches and manual reconciliation.",
    approach:
      "Built a Django and Tailwind CSS storefront connected to a React point-of-sale system, backed by a single inventory and admin layer with M-Pesa (Daraja) checkout.",
    outcome:
      "Unified online storefront and in-store POS operations under one inventory and admin workflow.",
    stack: ["Django", "Tailwind CSS", "React", "M-Pesa (Daraja)"],
    year: 2025,
    status: "Client work",
    featured: true,
  },
  {
    slug: "payments-and-trading-systems",
    title: "Payments and trading systems",
    category: "Fintech",
    tag: "Fintech",
    role: "Backend & integration engineering",
    summary:
      "Forex platform work, M-Pesa integrations and point-of-sale systems for financial and retail businesses.",
    details:
      "Grouped fintech engagements across Django, React and Laravel, covering payment flows, checkout integrations and trading platform tooling.",
    problem:
      "Businesses operating in Kenya require reliable local payment rails, clear transaction state handling and dependable POS tooling.",
    approach:
      "Engineered payment integrations, M-Pesa (Daraja) workflows, POS interfaces and trading platform components across Django, React and Laravel.",
    outcome:
      "Delivered production payment and POS integrations across Django, React and Laravel.",
    stack: ["Django", "React", "Laravel", "M-Pesa"],
    year: 2025,
    status: "Client work",
    featured: true,
  },
];

export const PUBLIC_REPOS: PublicRepo[] = [
  {
    name: "SaaS-POS-System",
    description:
      "Point of Sale system for managing shop inventory, tracking sales and handling checkouts.",
    language: "TypeScript",
    url: "https://github.com/Kiplimo254/SaaS-POS-System",
  },
  {
    name: "Tailwindcss-solution",
    description: "Utility-focused frontend project built with JavaScript and Tailwind CSS.",
    language: "JavaScript",
    url: "https://github.com/Kiplimo254/Tailwindcss-solution",
  },
  {
    name: "Kiplimo254",
    description: "Profile README and studio overview.",
    language: "Markdown",
    url: "https://github.com/Kiplimo254/Kiplimo254",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Web applications",
    description:
      "Full-stack products from prototype to production, built with Django, React and Laravel.",
  },
  {
    title: "Payments and fintech",
    description:
      "M-Pesa (Daraja) integrations, point-of-sale systems, and trading and forex platforms.",
  },
  {
    title: "Health-tech",
    description:
      "Clinic and patient records systems designed with role-based access and data-protection requirements in mind.",
  },
  {
    title: "Websites and online stores",
    description:
      "Fast, mobile-first websites and storefronts that owners can manage themselves.",
  },
  {
    title: "Research and academic writing",
    description:
      "Source gathering, literature review, proofreading and structuring of academic drafts.",
  },
  {
    title: "Technical documentation",
    description:
      "System documentation, architecture notes, user guides and project write-ups.",
  },
];

export const DOCUMENTATION_EXAMPLES: DocExample[] = [
  {
    title: "SaaS-POS-System README",
    description:
      "Setup instructions, project structure and feature documentation for the TypeScript POS system.",
    url: "https://github.com/Kiplimo254/SaaS-POS-System",
  },
  {
    title: "Kiplimo254 profile README",
    description:
      "Studio overview, core stack and public repository index.",
    url: "https://github.com/Kiplimo254/Kiplimo254",
  },
  {
    title: "Clinix architecture & requirements",
    description:
      "Multi-tenant clinic system specification, role permissions and data-protection notes (private repository).",
  },
];

export const NOTES: Note[] = [];
