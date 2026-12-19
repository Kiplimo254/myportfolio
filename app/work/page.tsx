"use client";

import { useState } from "react";
import { PROJECTS, PUBLIC_REPOS } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

const CATEGORIES = ["All", "Health-tech", "E-commerce & POS", "Fintech"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export default function WorkIndex() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  });

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-title">Selected work</h1>
        <p className="page-subtitle">
          Web applications, payment integrations and health-tech systems built by Kiplimo Labs.
        </p>
      </header>

      <nav className="filter-row" aria-label="Filter projects by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            aria-current={activeCategory === cat ? "page" : undefined}
          >
            {cat}
          </button>
        ))}
      </nav>

      <section className="projects-stack" aria-label="Projects list">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>

      <section className="repo-block" style={{ paddingBottom: "var(--section-pad)" }}>
        <h2 className="repo-heading">Public repositories</h2>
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
      </section>
    </div>
  );
}
