import Link from "next/link";
import { Project } from "@/lib/content";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-row">
      <div className="project-row-meta">
        <span className="project-row-kicker">
          {project.tag} · {project.status}
        </span>
        <h2 className="project-row-title">{project.title}</h2>
        <p className="project-row-summary">{project.summary}</p>
      </div>

      <div className="project-row-details">
        <p className="project-detail-line">
          <span className="project-detail-label">Role</span>
          {project.role}
        </p>
        <p className="project-detail-line">
          <span className="project-detail-label">Stack</span>
          {project.stack.join(", ")}
        </p>
        <div className="project-links">
          <Link href={`/work/${project.slug}`} className="section-link">
            Case study
          </Link>
        </div>
      </div>
    </article>
  );
}
