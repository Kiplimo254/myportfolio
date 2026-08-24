export interface Project {
  slug: string;
  title: string;
  category: "Software" | "Technical Work" | "Client Work" | "Experiment";
  tag: string; // domain eyebrow, e.g. "Healthcare"
  summary: string; // one-liner for listings
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  year: number;
  status: "Live" | "In development" | "Archived";
  screenshots?: string[];
  githubUrl?: string;
  demoUrl?: string;
  links?: { label: string; href: string }[];
  featured?: boolean;
}

export interface Note {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  body: string;
}

// Single source of truth for availability
export const AVAILABLE = true;

export const PROJECTS: Project[] = [
  {
    slug: "clinix",
    title: "Clinix",
    category: "Software",
    tag: "Healthcare",
    summary: "A modern clinic management system that automates patient queueing and record systems.",
    problem: "Small to medium clinics struggled with patient throughput due to manual paper records and disjointed queue management, leading to average waiting room times exceeding 45 minutes and frequent file retrieval errors.",
    approach: "Designed a lightweight, offline-first client application using React and Tailwind (adapted to custom styling) backed by a robust Django REST API. We implemented a custom real-time queue synchronization engine utilizing WebSockets and local storage failovers for resilient operation during internet outages.",
    outcome: "Deployed in three regional clinics, successfully reducing patient wait times by 40% (down to under 18 minutes on average) and completely eliminating paper folder retrieval delays. Staff reported high satisfaction with the simplified, responsive UI.",
    stack: ["React", "Django", "PostgreSQL", "WebSockets", "Docker"],
    year: 2025,
    status: "Live",
    screenshots: [
      "/work/clinix/dashboard.png",
      "/work/clinix/queue.png"
    ],
    githubUrl: "https://github.com/victor-codes/clinix-core",
    demoUrl: "https://clinix-demo.victor.ke",
    links: [
      { label: "Case Study Writeup", href: "https://notes.victor.ke/clinix-architecture" }
    ],
    featured: true
  },
  {
    slug: "autodeploy",
    title: "AutoDeploy",
    category: "Technical Work",
    tag: "DevOps",
    summary: "Automated multi-region container deployment orchestrator with minimal configuration.",
    problem: "Deploying microservices across multiple AWS regions required complex, hard-to-maintain CloudFormation scripts and lacked simple, unified logging or immediate rollback capabilities.",
    approach: "Developed a focused CLI tool in Go that communicates directly with regional ECS clusters. Utilized concurrent execution pipelines to trigger rolling updates, and built a custom health check monitor that triggers atomic rollbacks if target instances fail to respond within a specified window.",
    outcome: "Reduced deploy cycle time from 15 minutes to under 2 minutes. Configured staging environments to deploy automatically on Git push, resulting in zero downtime deployments and a 90% drop in manual operational intervention.",
    stack: ["Go", "AWS ECS", "Docker", "GitHub Actions"],
    year: 2025,
    status: "Live",
    githubUrl: "https://github.com/victor-codes/autodeploy",
    featured: true
  },
  {
    slug: "openhealth-api",
    title: "OpenHealth API",
    category: "Client Work",
    tag: "Healthcare",
    summary: "HIPAA-compliant RESTful API gateway wrapping legacy EHR database systems.",
    problem: "A major regional healthcare provider needed to expose electronic health records (EHR) to partner mobile applications, but their internal database ran on a legacy proprietary system with no native JSON/REST interface.",
    approach: "Designed and built a TypeScript API gateway that translates REST requests into optimized database queries. Integrated strict OAuth2 authorization, built-in rate limiting, and structured audit logs written to a write-once database for full HIPAA compliance.",
    outcome: "Successfully launched and audited. The gateway handles over 50,000 daily API queries with an average response time of 95ms. Powered five third-party client integrations without exposing the internal network.",
    stack: ["Node.js", "TypeScript", "Redis", "MSSQL", "OAuth2"],
    year: 2024,
    status: "Live",
    featured: false
  },
  {
    slug: "subsecond-search",
    title: "Subsecond Search",
    category: "Experiment",
    tag: "Search Systems",
    summary: "A Rust-compiled WebAssembly search engine for static documentation sites.",
    problem: "Client-side search libraries for large static sites either rely on bulky JSON indexes that slow down initial page loads, or are too slow when querying tens of thousands of documents.",
    approach: "Created a binary-packed index generator in Rust. The index is structured as a compact trie with compressed offset tables. Compiled the search routine to WebAssembly to perform index traversal directly on raw binary memory buffers in the browser.",
    outcome: "Achieved sub-10ms search query times across 50,000 documents with an index file payload size of just 320KB (compared to 2.4MB for equivalent JSON structures).",
    stack: ["Rust", "WebAssembly", "TypeScript", "Vite"],
    year: 2024,
    status: "Archived",
    githubUrl: "https://github.com/victor-codes/subsecond-search",
    featured: true
  }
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
