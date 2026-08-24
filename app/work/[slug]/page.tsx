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

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} Case Study — Victor`,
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
    <article className="case-study-page">
      <header className="case-header border-hairline-b pb-8">
        <div className="case-eyebrow-row">
          <Link href="/work" className="section-link font-mono">
            {"[<-] Back to Work"}
          </Link>
          <span className="project-year font-mono">{project.year}</span>
        </div>
        
        <h1 className="case-title font-display">{project.title}</h1>
        <p className="case-summary-block font-body">{project.summary}</p>
      </header>

      <div className="case-grid">
        {/* Main Content Area */}
        <div className="case-main">
          {/* Section: Problem */}
          <section className="case-section">
            <h2 className="case-section-title font-display">Problem</h2>
            <div className="case-prose font-body">
              <p>{project.problem}</p>
            </div>
          </section>

          {/* Section: Approach */}
          <section className="case-section border-hairline-t pt-8">
            <h2 className="case-section-title font-display">Approach</h2>
            <div className="case-prose font-body">
              <p>{project.approach}</p>
            </div>
          </section>

          {/* Section: Outcome */}
          <section className="case-section border-hairline-t pt-8">
            <h2 className="case-section-title font-display">Outcome</h2>
            <div className="case-prose font-body">
              <p>{project.outcome}</p>
            </div>

            {/* Screenshots / Schematic Diagrams */}
            <div className="case-screenshots-grid">
              {project.screenshots && project.screenshots.length > 0 ? (
                project.screenshots.map((src, i) => (
                  <div key={src} className="case-screenshot-wrapper">
                    {/* Render a clean schematic placeholder that acts as a structural asset if the image is missing */}
                    <div className="screenshot-placeholder font-mono">
                      <span>[ Schematic {i + 1}: {project.title} Core ]</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-ink-faint)' }}>{src}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="case-screenshot-wrapper" style={{ gridColumn: '1 / -1' }}>
                  <div className="screenshot-placeholder font-mono" style={{ padding: '3rem' }}>
                    <span>[ Schematic Flow Diagram: {project.title} Architecture ]</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-ink-faint)', marginTop: '0.5rem' }}>
                      {"Client Engine ──(WebSocket)──> Sync Queue ──(ORM)──> Database"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Info Panel */}
        <aside className="case-sidebar">
          <div className="sidebar-block">
            <h3 className="sidebar-title font-mono">Stack / Tools</h3>
            <div className="sidebar-content sidebar-stack-list">
              {project.stack.map((tech) => (
                <span key={tech} className="project-tag font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="sidebar-block">
            <h3 className="sidebar-title font-mono">Status</h3>
            <div className="sidebar-content font-mono" style={{ textTransform: 'uppercase', fontSize: '0.85rem' }}>
              {project.status}
            </div>
          </div>

          {(project.githubUrl || project.demoUrl || (project.links && project.links.length > 0)) && (
            <div className="sidebar-block">
              <h3 className="sidebar-title font-mono">Deployments & Code</h3>
              <div className="sidebar-content sidebar-links">
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary sidebar-btn font-mono"
                  >
                    View on GitHub
                  </Link>
                )}
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary sidebar-btn font-mono"
                  >
                    View Demo
                  </Link>
                )}
                {project.links?.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary sidebar-btn font-mono"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
