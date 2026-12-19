import { PROJECTS } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="container">
      <header className="page-header">
        <div style={{ marginBottom: "1.5rem" }}>
          <Link href="/work" className="section-link">
            Back to work
          </Link>
        </div>
        <h1 className="page-title">{project.title}</h1>
        <p className="page-subtitle">{project.summary}</p>
      </header>

      <div className="case-layout">
        <div>
          <section className="case-block">
            <h2>Context</h2>
            <p className="prose">{project.problem}</p>
          </section>

          <section className="case-block">
            <h2>What was built</h2>
            <p className="prose">{project.approach}</p>
          </section>

          <section className="case-block">
            <h2>Status & outcome</h2>
            <p className="prose">{project.outcome}</p>
          </section>
        </div>

        <aside className="case-sidebar">
          <div>
            <span className="sidebar-label">Role</span>
            <p className="sidebar-value">{project.role}</p>
          </div>

          <div>
            <span className="sidebar-label">Stack</span>
            <p className="sidebar-value">{project.stack.join(", ")}</p>
          </div>

          <div>
            <span className="sidebar-label">Status</span>
            <p className="sidebar-value">{project.status}</p>
          </div>

          <div>
            <span className="sidebar-label">Links</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="section-link"
                >
                  Live site
                </a>
              ) : (
                <span className="sidebar-value" style={{ color: "var(--text-muted)" }}>
                  Live URL: TODO
                </span>
              )}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="section-link"
                >
                  Repository
                </a>
              ) : (
                <span className="sidebar-value" style={{ color: "var(--text-muted)" }}>
                  Repository: TODO / Private
                </span>
              )}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
