"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

const CATEGORIES = ["All", "Software", "Technical Work", "Client Work", "Experiment"] as const;
type CategoryFilter = typeof CATEGORIES[number];

export default function WorkIndex() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  });

  return (
    <div>
      <header className="page-intro">
        <h1 className="page-title font-display">Work</h1>
        <p className="page-subtitle font-body">
          A log of core systems projects, applications, and client engagements. Use the filter below to browse by division.
        </p>
      </header>

      {/* Categories filter */}
      <nav className="filter-container" aria-label="Filter projects by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`filter-btn font-mono ${activeCategory === cat ? "active" : ""}`}
            aria-current={activeCategory === cat ? "page" : undefined}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Projects List */}
      <section className="projects-grid" aria-label="Projects list">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))
        ) : (
          <div className="empty-state font-mono border-hairline p-4">
            No projects found under category: {activeCategory}
          </div>
        )}
      </section>
    </div>
  );
}
