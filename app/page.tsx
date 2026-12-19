import Link from "next/link";
import Image from "next/image";
import {
  PROJECTS,
  PUBLIC_REPOS,
  SERVICES,
  DOCUMENTATION_EXAMPLES,
  NOTES,
} from "@/lib/content";
import Reveal from "@/components/Reveal";

export default function Home() {
  const latestNotes = [...NOTES]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div>
      {/* 1. Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <h1 className="hero-title">Software, built in Kenya.</h1>
          <p className="hero-subtitle">
            Web apps, payment integrations and health-tech systems.
          </p>
          <div className="actions hero-actions">
            <a href="#work" className="btn-primary">
              See our work
            </a>
            <a href="#contact" className="btn-secondary">
              Start a project
            </a>
          </div>

          <div className="hero-media">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/assets/brand/brandlogo.jpeg"
              aria-label="Kiplimo Labs studio reel"
            >
              <source src="/assets/brand/brandvideo1.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* 2. Work */}
      <section id="work" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="section-kicker">01 / Work</span>
                <h2>Selected work</h2>
              </div>
              <Link href="/work" className="section-link">
                All projects
              </Link>
            </div>
          </Reveal>

          <div className="projects-stack">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.slug}>
                <article
                  className={`project-row ${index % 2 === 1 ? "is-reversed" : ""}`}
                >
                  <div className="project-row-meta">
                    <span className="project-row-kicker">
                      {project.tag} · {project.status}
                    </span>
                    <h3 className="project-row-title">{project.title}</h3>
                    <p className="project-row-summary">{project.summary}</p>
                  </div>

                  <div className="project-row-details">
                    <p className="project-detail-line">
                      <span className="project-detail-label">Role</span>
                      {project.role}
                    </p>
                    <p className="project-detail-line">
                      <span className="project-detail-label">Details</span>
                      {project.details}
                    </p>
                    <p className="project-detail-line">
                      <span className="project-detail-label">Stack</span>
                      {project.stack.join(", ")}
                    </p>
                    <div className="project-links">
                      <Link href={`/work/${project.slug}`} className="section-link">
                        Case study
                      </Link>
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
                        <span className="project-detail-line">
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
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="repo-block">
              <h3 className="repo-heading">Public repositories</h3>
              <div className="repo-list">
                {PUBLIC_REPOS.map((repo) => (
                  <div key={repo.name} className="repo-item">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-name"
                    >
                      {repo.name}
                    </a>
                    <p className="repo-desc">{repo.description}</p>
                    <span className="repo-lang">{repo.language}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Services */}
      <section id="services" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="section-kicker">02 / Services</span>
                <h2>What we do</h2>
              </div>
              <a href="#contact" className="section-link">
                Start a project
              </a>
            </div>
          </Reveal>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <Reveal key={service.title}>
                <div className="service-item">
                  <h3 className="service-item-title">{service.title}</h3>
                  <p className="service-item-desc">{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Research & Writing */}
      <section id="research" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="section-kicker">03 / Research & writing</span>
                <h2>Academic support</h2>
              </div>
            </div>

            <div className="split-grid">
              <div className="prose">
                <p style={{ color: "var(--text)", marginBottom: "1rem" }}>
                  Structured research assistance for postgraduate students and researchers.
                </p>
                <p style={{ marginBottom: "1rem" }}>
                  We help with literature searches, source organization, proofreading and structuring drafts for masters and PhD work.
                </p>
                <p>
                  Our boundary is clear: we support and edit a client&apos;s own work, and we do not ghost-write assignments for submission.
                </p>
              </div>

              <div className="text-list">
                <div className="text-list-item">
                  <span className="text-list-title">Literature search & synthesis</span>
                  <p className="text-list-desc">
                    Gathering peer-reviewed sources, mapping key findings and organizing citations.
                  </p>
                </div>
                <div className="text-list-item">
                  <span className="text-list-title">Draft structuring & proofreading</span>
                  <p className="text-list-desc">
                    Improving clarity, section flow, formatting and technical accuracy on existing drafts.
                  </p>
                </div>
                <div className="text-list-item">
                  <span className="text-list-title">Topic areas</span>
                  <p className="text-list-desc">
                    Software engineering, health-tech systems, applied computing and technology adoption in East Africa.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Documentation */}
      <section id="documentation" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="section-kicker">04 / Documentation</span>
                <h2>Technical writing</h2>
              </div>
            </div>

            <div className="split-grid">
              <div className="prose">
                <p>
                  Software ships with clear documentation: README structure, architecture notes, API references and user guides so teams can maintain what we build.
                </p>
              </div>

              <div className="text-list">
                {DOCUMENTATION_EXAMPLES.map((doc) => (
                  <div key={doc.title} className="text-list-item">
                    {doc.url ? (
                      doc.url.startsWith("/") ? (
                        <Link href={doc.url} className="text-list-title">
                          {doc.title}
                        </Link>
                      ) : (
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-list-title"
                        >
                          {doc.title}
                        </a>
                      )
                    ) : (
                      <span className="text-list-title">{doc.title}</span>
                    )}
                    <p className="text-list-desc">{doc.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Journal */}
      <section id="journal" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="section-kicker">05 / Journal</span>
                <h2>Latest notes</h2>
              </div>
              <Link href="/notes" className="section-link">
                All notes
              </Link>
            </div>
          </Reveal>

          <div className="notes-list">
            {latestNotes.map((note) => (
              <Reveal key={note.slug}>
                <article className="note-row">
                  <Link href={`/notes/${note.slug}`} className="note-row-link">
                    <div className="note-row-meta">
                      <span>{note.tag}</span>
                      <span>·</span>
                      <time dateTime={note.date}>{formatDate(note.date)}</time>
                    </div>
                    <h3 className="note-row-title">{note.title}</h3>
                    <p className="note-row-excerpt">{note.excerpt}</p>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. About */}
      <section id="about" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="section-kicker">06 / About</span>
                <h2>The studio</h2>
              </div>
              <Link href="/about" className="section-link">
                More details
              </Link>
            </div>

            <div className="split-grid">
              <div>
                <div className="about-profile">
                  <Image
                    src="/assets/brand/brandlogo.jpeg"
                    alt="Kiplimo Labs logo"
                    width={64}
                    height={64}
                    className="about-avatar"
                  />
                  <div>
                    <strong style={{ color: "var(--text)", display: "block" }}>
                      Kiplimo Labs
                    </strong>
                    <span style={{ fontSize: "0.9375rem", color: "var(--text-muted)" }}>
                      Kenya · @kiplimolabs
                    </span>
                  </div>
                </div>

                <div className="about-gif-wrap">
                  <Image
                    src="/assets/brand/brandgif.gif"
                    alt="Kiplimo Labs monochrome mark"
                    width={360}
                    height={360}
                    unoptimized
                    className="about-gif"
                  />
                </div>
              </div>

              <div className="prose">
                <p style={{ color: "var(--text)", marginBottom: "1.25rem" }}>
                  Kiplimo Labs is a software studio in Kenya building web applications, payment integrations and health-tech systems.
                </p>
                <p style={{ marginBottom: "1.25rem" }}>
                  Our background includes a BSc in Computer Science, fintech work across forex platforms, M-Pesa integrations and POS systems, health-tech systems, and an earlier ICT attachment at Eldoret International Airport.
                </p>
                <p style={{ marginBottom: "1.25rem" }}>
                  Core stack: Django, React and Laravel.
                </p>
                <p>
                  We build software for local conditions, where mobile-first users and M-Pesa are the default.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Contact */}
      <section id="contact" className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="section-kicker">07 / Contact</span>
                <h2>Start a project</h2>
              </div>
            </div>

            <p className="prose" style={{ marginBottom: "2.5rem" }}>
              Tell us what you&apos;re building. We&apos;ll reply within two working days.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <span className="contact-label">Email</span>
                <a href="mailto:creativenetme@gmail.com" className="contact-value">
                  creativenetme@gmail.com
                </a>
              </div>
              <div className="contact-row">
                <span className="contact-label">GitHub</span>
                <div className="actions">
                  <a
                    href="https://github.com/kiplimolabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value"
                  >
                    github.com/kiplimolabs
                  </a>
                  <a
                    href="https://github.com/Kiplimo254"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value"
                  >
                    github.com/Kiplimo254
                  </a>
                </div>
              </div>
              <div className="contact-row">
                <span className="contact-label">X</span>
                <a
                  href="https://x.com/kiplimolabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  @kiplimolabs
                </a>
              </div>
              <div className="contact-row">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value" style={{ color: "var(--text-muted)" }}>
                  TODO: add LinkedIn URL
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
