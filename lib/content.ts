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
      "Unified online storefront and in-store POS operations under one inventory and admin workflow. TODO: confirm current live URL and status.",
    stack: ["Django", "Tailwind CSS", "React", "M-Pesa (Daraja)"],
    year: 2025,
    status: "TODO: confirm status",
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
      "Delivered production payment and POS integrations. Specific client names and metrics are omitted. TODO: add public case studies or demos where permitted.",
    stack: ["Django", "React", "Laravel", "M-Pesa"],
    year: 2025,
    status: "Private / Client work",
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
  {
    title: "IT support",
    description:
      "Systems and operational IT support. TODO: confirm whether to advertise this publicly.",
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
    title: "Clinix architecture & requirements",
    description:
      "Multi-tenant clinic system specification, role permissions and data-protection notes. TODO: add public repo link.",
  },
  {
    title: "Technical field notes",
    description:
      "Diagnostics, database connection handling, caching boundaries and binary index notes in our journal.",
    url: "/notes",
  },
];

export const NOTES: Note[] = [
  {
    slug: "debugging-postgres-connections",
    title: "Debugging PostgreSQL Connection Leaks under High Concurrency",
    date: "2026-04-12",
    tag: "Databases",
    excerpt: "How we tracked down a subtle connection pool starvation bug in our Node API under high load.",
    body: `During a peak load event, our API gateway started throwing 504 Gateway Timeouts. Monitoring indicated that our database CPU was low, but API response times climbed exponentially. The culprit? Connection pool starvation.

### The Symptom
The Node app logs were filled with:
\`\`\`
Error: timeout exceeded when trying to acquire a connection from the pool
\`\`\`

We queried PostgreSQL active processes using:
\`\`\`sql
SELECT pid, state, query, query_start 
FROM pg_stat_activity 
WHERE state != 'idle';
\`\`\`
We saw dozens of active connections in the \`idle in transaction\` state.

### The Cause
After reviewing recent commits, we found a route handling database transactions where an error block returned early without releasing the connection or executing a rollback:
\`\`\`ts
const client = await pool.connect();
try {
  await client.query('BEGIN');
  const result = await client.query('SELECT * FROM data WHERE id = $1', [id]);
  if (!result.rows[0]) {
    // BUG: Returned early without ROLLBACK or releasing the client!
    return res.status(404).send('Not found'); 
  }
  await client.query('COMMIT');
} catch (e) {
  await client.query('ROLLBACK');
} finally {
  client.release();
}
\`\`\`

### The Fix
We refactored all database utility wrappers to enforce \`try...finally\` blocks that guarantee client release. We also added an eslint rule to forbid early returns inside block segments where transactions are active. Database connection pool monitoring was updated to alert when \`idle in transaction\` connections persist for more than 5 seconds.`
  },
  {
    slug: "nextjs-app-router-caching",
    title: "Mastering Next.js App Router Caching and Revalidation",
    date: "2026-03-05",
    tag: "Frontend",
    excerpt: "A practical guide to Next.js data cache behavior and how to force update dynamically.",
    body: `Next.js App Router aggressively caches data by default. While this provides excellent page speeds, it can introduce confusing behavior when managing dynamic data.

There are four caching layers in Next.js App Router:
1. **Request Memoization**: Caches fetch requests with the same URL and options within a React Component tree (lasts for the duration of the request).
2. **Data Cache**: Persists data across user requests and deployments.
3. **Full Route Cache**: Automatically caches the HTML and RSC payload of static routes at build time.
4. **Router Cache**: Client-side cache that stores route segments in memory during the session.

### Disabling Data Cache Dynamically
To ensure a page or request fetches fresh data, we can use:
\`\`\`ts
// Opt out of caching for a specific fetch request
fetch('https://api.example.com/data', { cache: 'no-store' })

// Or use revalidation intervals
fetch('https://api.example.com/data', { next: { revalidate: 3600 } })
\`\`\`

### On-Demand Revalidation
If you are updating data via a Server Action, you should trigger on-demand revalidation:
\`\`\`ts
'use server'

import { revalidatePath, revalidateTag } from 'next/cache'

export async function updateProject() {
  await db.update();
  // Clear cache for the work page
  revalidatePath('/work');
}
\`\`\`
Understanding these boundaries makes developing with Next.js predictable and highly performant.`
  },
  {
    slug: "rust-wasm-index-packing",
    title: "Packing Search Indexes for WebAssembly",
    date: "2025-11-20",
    tag: "Rust",
    excerpt: "Designing a memory-efficient binary format for high-speed client-side search.",
    body: `When building our client-side search engine, standard JSON files were too large and slow to parse. Instead, we designed a custom binary format built for direct array access in WebAssembly memory.

### Binary Layout
The binary search index file structure:
- **Header**: 8 bytes (magic number + version)
- **Trie Offset Table**: 4 bytes per node pointing to character lookup sections
- **Document List Table**: Compressed document references

In Rust, we serialize the index using a flat byte buffer:
\`\`\`rust
struct IndexBuilder {
    buffer: Vec<u8>,
}

impl IndexBuilder {
    fn write_u32(&mut self, val: u32) {
        self.buffer.extend_from_slice(&val.to_le_bytes());
    }
}
\`\`\`

### Reading in JS/Wasm
In the browser, we fetch the binary file as an \`ArrayBuffer\` and share it with WebAssembly memory without parsing it into JavaScript objects:
\`\`\`ts
const response = await fetch('/search.index');
const buffer = await response.arrayBuffer();
// Pass buffer reference directly to Wasm memory
wasmInstance.exports.load_index(buffer);
\`\`\`
This achieves sub-millisecond lookups and minimizes garbage collector pressure, keeping the page frame rate smooth.`
  }
];
