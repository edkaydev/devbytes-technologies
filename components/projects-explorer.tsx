"use client";

import { useState } from "react";
import ProjectCard from "@/components/project-card";
import { projectFilters, publishedProjects, type ProjectFilter } from "@/lib/projects";

export default function ProjectsExplorer() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const counts: Record<ProjectFilter, number> = {
    all: publishedProjects.length,
    completed: publishedProjects.filter((project) => project.status === "completed").length,
    ongoing: publishedProjects.filter((project) => project.status === "ongoing").length,
    concept: publishedProjects.filter((project) => project.status === "concept").length,
  };

  const visible = filter === "all" ? publishedProjects : publishedProjects.filter((project) => project.status === filter);

  return (
    <div className="projects-explorer">
      <div className="projects-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects by status">
          {projectFilters.map((option) => (
            <button
              key={option.id}
              type="button"
              className="project-filter"
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              <span>{option.label}</span>
              <span className="project-filter-count">{counts[option.id]}</span>
            </button>
          ))}
        </div>
        <p className="projects-count" role="status" aria-live="polite">
          Showing {visible.length} of {publishedProjects.length}
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="project-grid">
          {visible.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index < 2} />
          ))}
        </div>
      ) : (
        <div className="projects-empty">
          <p className="projects-empty-title">No {filter} client projects are published yet.</p>
          <p>
            Completed and ongoing client work is added only when the client has authorised disclosure. In the meantime,
            you can explore the clearly labelled concept demonstrations.
          </p>
          <button type="button" className="button button-ghost" onClick={() => setFilter("all")}>
            View all projects
          </button>
        </div>
      )}
    </div>
  );
}
