import Link from "next/link";
import { PROJECTS, NOTES } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";
import NoteCard from "@/components/NoteCard";
import ServiceLine from "@/components/ServiceLine";
import ContactBand from "@/components/ContactBand";

export default function Home() {
  // Get featured projects (limit to 3-4)
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  
  // Get latest 3 notes
  const latestNotes = [...NOTES]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const services = [
    {
      number: "01",
      category: "SYSTEMS",
      title: "Backend Architecture",
      description: "Designing fault-tolerant backend services, database schemas, and microservice communications. Specialized in Go, Node.js, and python-based APIs."
    },
    {
      number: "02",
      category: "OFFLINE",
      title: "Offline-First Systems",
      description: "Developing client applications that continue to operate seamlessly without an active internet connection, utilizing service workers, indexedDB, and sync queues."
    },
    {
      number: "03",
      category: "DEVOPS",
      title: "Infrastructure Automation",
      description: "Setting up lightweight, multi-region CI/CD pipelines, container orchestration (Docker/ECS), and monitoring systems for hands-off server operations."
    },
    {
      number: "04",
      category: "DB",
      title: "Database Performance Tuning",
      description: "Diagnosing connection bottlenecks, designing optimal index strategies, and refactoring slow queries in PostgreSQL, Redis, and SQL Server databases."
    },
    {
      number: "05",
      category: "INTEGRATION",
      title: "API Design & Legacy Wrappers",
      description: "Building clean, documented, HIPAA-compliant REST APIs that wrap complex legacy databases, enabling secure partner integrations."
    }
  ];

  const stackMarks = [
    "Go", "TypeScript", "Python", "PostgreSQL", "Redis", "Docker", "AWS", "Django", "React"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-thesis font-display">
          I build resilient backend systems and offline-first product architectures.
        </h1>
        <p className="hero-supporting font-body">
          Hi, I’m Victor. I work at the intersection of systems infrastructure and full-stack development, creating high-availability software designed to handle failure gracefully.
        </p>
        <div className="hero-actions">
          <Link href="/work" className="btn-primary">
            View my work
          </Link>
          <Link href="/contact" className="btn-secondary">
            Get in touch
          </Link>
        </div>
        
        {/* Real tool stack marks (monochrome, technical) */}
        <div className="hero-stack-row border-hairline-t">
          <span className="hero-stack-label font-mono">Real stack & tooling</span>
          <div className="hero-stack-logos">
            {stackMarks.map((tool) => (
              <span key={tool} className="hero-stack-item font-mono">
                {"// "}{tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="section-container">
        <div className="section-header">
          <h2 className="section-title">Selected Work</h2>
          <Link href="/work" className="section-link font-mono">
            {"View All Work [->]"}
          </Link>
        </div>
        <div className="project-list">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="section-container">
        <div className="section-header">
          <h2 className="section-title">What I Do</h2>
        </div>
        <div className="services-list">
          {services.map((service) => (
            <ServiceLine
              key={service.number}
              number={service.number}
              category={service.category}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </section>

      {/* Field Notes Section */}
      <section className="section-container">
        <div className="section-header">
          <h2 className="section-title">Field Notes</h2>
          <Link href="/notes" className="section-link font-mono">
            {"All Notes [->]"}
          </Link>
        </div>
        <div className="notes-list">
          {latestNotes.map((note) => (
            <NoteCard key={note.slug} note={note} />
          ))}
        </div>
      </section>

      {/* Mid-page contact band */}
      <ContactBand />
    </div>
  );
}
