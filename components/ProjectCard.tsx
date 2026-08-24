import Link from "next/link";
import { Project } from "@/lib/content";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card border-hairline-b">
      <Link href={`/work/${project.slug}`} className="project-card-link">
        <div className="project-card-header">
          <span className="project-eyebrow font-mono">{project.tag}</span>
          <span className="project-year font-mono">{project.year}</span>
        </div>
        
        <h3 className="project-title font-display">{project.title}</h3>
        <p className="project-summary font-body">{project.summary}</p>
        
        <div className="project-meta">
          <div className="project-stack">
            {project.stack.slice(0, 4).map((tech) => (
              <span key={tech} className="project-tag font-mono">
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="project-tag font-mono">+{project.stack.length - 4}</span>
            )}
          </div>
          <span className="project-status font-mono">{project.status}</span>
        </div>
      </Link>
    </article>
  );
}
