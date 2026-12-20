import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "@/components/project-visual";
import { projectStatusMeta, type Project } from "@/lib/projects";

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const date = project.completion || project.year;
  const meta = [project.industry, project.solutionType, date].filter(Boolean);

  return (
    <article className="project-card" data-status={project.status}>
      <div className="project-card-media">
        <ProjectVisual visual={project.cover} priority={priority} />
        <span className={`status-badge status-badge-${project.status}`}>
          {projectStatusMeta[project.status].label}
        </span>
      </div>

      <div className="project-card-body">
        <p className="project-card-meta">
          {meta.map((item, index) => (
            <span key={item}>
              {item}
              {index < meta.length - 1 && <span className="project-card-sep" aria-hidden="true"> · </span>}
            </span>
          ))}
        </p>
        <h3 className="project-card-title">
          <Link className="project-card-link" href={`/projects/${project.slug}`}>
            {project.name}
          </Link>
        </h3>
        <p className="project-card-desc">{project.shortDescription}</p>
        <span className="project-card-arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </div>
    </article>
  );
}
