import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/project-card";
import { publishedProjects } from "@/lib/projects";

export default function SelectedProjects({ limit = 3 }: { limit?: number }) {
  const featured = publishedProjects.slice(0, limit);

  return (
    <section className="home-projects section-shell section-light" aria-labelledby="home-projects-heading">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">Selected work</p>
          <h2 id="home-projects-heading" className="section-title">
            Practical systems, <span className="muted">built around real goals.</span>
          </h2>
        </div>
        <Link className="text-link text-link-dark" href="/projects">
          View all projects <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div className="project-grid">
        {featured.map((project, index) => (
          <ProjectCard key={project.slug} project={project} priority={index < 2} />
        ))}
      </div>

      <p className="section-note reveal">
        <span className="note-mark" aria-hidden="true" />
        These are clearly labelled concept demonstrations. Completed client work is published only when disclosure has
        been authorised.
      </p>
    </section>
  );
}
