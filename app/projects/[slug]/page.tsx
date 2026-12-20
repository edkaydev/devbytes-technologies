import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ProjectVisual from "@/components/project-visual";
import ProjectTimeline from "@/components/project-timeline";
import ProjectGallery from "@/components/project-gallery";
import ProjectCard from "@/components/project-card";
import ProjectCta from "@/components/project-cta";
import ProjectStructuredData from "@/components/project-structured-data";
import {
  conceptProjectNotice,
  getProjectBySlug,
  getRelatedProjects,
  projectStatusMeta,
  publishedProjects,
} from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  const path = `/projects/${project.slug}`;
  const title = project.name;
  const description = project.shortDescription;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    keywords: [project.name, project.industry, project.solutionType, ...project.services, "OneShift Agency"],
    openGraph: {
      type: "article",
      locale: "en_UG",
      url: path,
      siteName: site.name,
      title: `${project.name} | ${site.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${site.name}`,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const isConcept = project.status === "concept";
  const statusMeta = projectStatusMeta[project.status];
  const related = getRelatedProjects(project);
  const completion = project.completion || project.year;

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />

      <main id="main-content">
        <article className="case-study">
          <header className="case-hero section-shell section-dark">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/projects">Projects</Link>
                </li>
                <li aria-current="page">{project.name}</li>
              </ol>
            </nav>

            <div className="case-hero-grid">
              <div className="case-hero-copy reveal">
                <div className="case-hero-badges">
                  <span className={`status-badge status-badge-${project.status}`}>{statusMeta.longLabel}</span>
                  <span className="case-hero-type">{project.solutionType}</span>
                </div>
                <h1 className="section-title">{project.name}</h1>
                <p className="case-hero-lead">{project.shortDescription}</p>
                <dl className="case-hero-meta">
                  <div>
                    <dt>Industry</dt>
                    <dd>{project.industry}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{statusMeta.longLabel}</dd>
                  </div>
                  <div>
                    <dt>Solution</dt>
                    <dd>{project.solutionType}</dd>
                  </div>
                  {completion && (
                    <div>
                      <dt>Completed</dt>
                      <dd>{completion}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="case-hero-media reveal">
                <div className="case-hero-frame frame-corners">
                  <span className="corner tl" aria-hidden="true" />
                  <span className="corner tr" aria-hidden="true" />
                  <span className="corner bl" aria-hidden="true" />
                  <span className="corner br" aria-hidden="true" />
                  <ProjectVisual
                    visual={project.cover}
                    priority
                    sizes="(max-width: 960px) 100vw, 48vw"
                  />
                </div>
              </div>
            </div>

            {isConcept && (
              <p className="case-concept-banner reveal">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  <strong>Concept demonstration.</strong> {conceptProjectNotice}
                </span>
              </p>
            )}
          </header>

          <section className="case-section section-shell section-light" aria-labelledby="overview-heading">
            <div className="case-section-head reveal">
              <div>
                <p className="section-kicker">Project overview</p>
                <h2 id="overview-heading" className="section-title">
                  At a glance.
                </h2>
              </div>
              <p className="section-lead">
                The core details of this project. Fields that do not apply to a concept demonstration are marked clearly.
              </p>
            </div>

            <dl className="case-overview reveal">
              <div>
                <dt>Project</dt>
                <dd>{project.name}</dd>
              </div>
              <div>
                <dt>Industry</dt>
                <dd>{project.industry}</dd>
              </div>
              <div>
                <dt>Project status</dt>
                <dd>{statusMeta.longLabel}</dd>
              </div>
              <div>
                <dt>Solution type</dt>
                <dd>{project.solutionType}</dd>
              </div>
              <div>
                <dt>{isConcept ? "Capabilities demonstrated" : "Services provided"}</dt>
                <dd>
                  <ul className="case-tags">
                    {project.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              {isConcept ? (
                <div>
                  <dt>Client, timeline &amp; technologies</dt>
                  <dd>
                    <span className="case-muted">Not applicable — concept demonstration</span>
                  </dd>
                </div>
              ) : (
                <>
                  <div>
                    <dt>Client or organisation</dt>
                    <dd>{project.client || "Not disclosed"}</dd>
                  </div>
                  <div>
                    <dt>Project duration</dt>
                    <dd>{project.duration || "Not recorded"}</dd>
                  </div>
                  <div>
                    <dt>Completion date / year</dt>
                    <dd>{completion || "Not recorded"}</dd>
                  </div>
                  <div>
                    <dt>Technologies used</dt>
                    <dd>
                      {project.technologies.length > 0 ? (
                        <ul className="case-tags">
                          {project.technologies.map((technology) => (
                            <li key={technology}>{technology}</li>
                          ))}
                        </ul>
                      ) : (
                        <span className="case-muted">Not specified</span>
                      )}
                    </dd>
                  </div>
                </>
              )}
            </dl>
          </section>

          <section className="case-section section-shell section-dark" aria-labelledby="challenge-heading">
            <div className="case-two-col">
              <div className="case-section-head reveal">
                <div>
                  <p className="section-kicker">The challenge</p>
                  <h2 id="challenge-heading" className="section-title">
                    What needed <span className="muted">to change.</span>
                  </h2>
                </div>
              </div>
              <div className="case-prose reveal">
                <p className="case-lead">{project.challenge.summary}</p>
                <ul className="case-points">
                  {project.challenge.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="case-subsection reveal" aria-labelledby="objectives-heading">
              <div className="case-subsection-head">
                <p className="section-kicker">Objectives</p>
                <h2 id="objectives-heading" className="case-subheading">
                  What the project aimed to achieve.
                </h2>
              </div>
              <ul className="case-objectives">
                {project.objectives.map((objective, index) => (
                  <li key={objective}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{objective}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="case-section section-shell section-light" aria-labelledby="approach-heading">
            <div className="case-section-head reveal">
              <div>
                <p className="section-kicker">Our approach</p>
                <h2 id="approach-heading" className="section-title">
                  {isConcept ? "How the concept was shaped." : "How the work was delivered."}
                </h2>
              </div>
              <p className="section-lead">
                {isConcept
                  ? "These are the stages used to shape this concept demonstration. They are not a record of a client engagement."
                  : "Only the stages that formed part of this engagement are shown."}
              </p>
            </div>

            {project.approach.length > 0 ? (
              <ol className="case-approach">
                {project.approach.map((step, index) => (
                  <li key={step.title} className="reveal">
                    <span className="case-approach-num">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="case-notice">
                <span className="note-mark" aria-hidden="true" />
                <p>Approach stages have not been documented for this project.</p>
              </div>
            )}
          </section>

          <section className="case-section section-shell section-ink" aria-labelledby="solution-heading">
            <div className="case-section-head reveal">
              <div>
                <p className="section-kicker">The solution</p>
                <h2 id="solution-heading" className="section-title">
                  {isConcept ? "What the concept demonstrates." : "What was built."}
                </h2>
              </div>
              <p className="section-lead">{project.solution.summary}</p>
            </div>

            <div className="case-features-grid">
              {project.solution.features.map((feature, index) => (
                <article className="case-feature reveal" key={feature.title}>
                  <span className="case-feature-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-section section-shell section-light" aria-labelledby="timeline-heading">
            <div className="case-section-head reveal">
              <div>
                <p className="section-kicker">Project timeline</p>
                <h2 id="timeline-heading" className="section-title">
                  {isConcept ? "Timeline not applicable." : "How the project progressed."}
                </h2>
              </div>
              <p className="section-lead">
                {isConcept
                  ? "Concept demonstrations do not have a client engagement timeline. Timelines are published only from verified project records."
                  : "A clear view of how the engagement moved from kick-off to handover."}
              </p>
            </div>
            <div className="reveal">
              <ProjectTimeline project={project} />
            </div>
          </section>

          <section className="case-section section-shell section-dark" aria-labelledby="results-heading">
            <div className="case-section-head reveal">
              <div>
                <p className="section-kicker">Results and impact</p>
                <h2 id="results-heading" className="section-title">
                  {isConcept ? "Capabilities demonstrated." : "What changed."}
                </h2>
              </div>
              <p className="section-lead">{project.results.summary}</p>
            </div>

            {project.results.metrics && project.results.metrics.length > 0 && (
              <div className="case-metrics reveal">
                {project.results.metrics.map((metric) => (
                  <div key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            )}

            <ul className="case-results-list reveal">
              {project.results.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {isConcept && (
              <p className="case-note reveal">
                Concept demonstration — the points above describe capabilities, not measured client outcomes.
              </p>
            )}
          </section>

          {project.gallery.length > 0 && (
            <section className="case-section section-shell section-ink" aria-labelledby="gallery-heading">
              <div className="case-section-head reveal">
                <div>
                  <p className="section-kicker">Project gallery</p>
                  <h2 id="gallery-heading" className="section-title">
                    {isConcept ? "Concept visuals." : "Project visuals."}
                  </h2>
                </div>
                <p className="section-lead">
                  {isConcept
                    ? "Illustrative concept views — not live systems or client screenshots."
                    : "Screenshots, product interfaces, diagrams and project photography from the engagement."}
                </p>
              </div>
              <ProjectGallery project={project} />
            </section>
          )}

          {(!isConcept || project.technologies.length > 0) && (
            <section className="case-section section-shell section-light" aria-labelledby="stack-heading">
              <div className="case-section-head reveal">
                <div>
                  <p className="section-kicker">Services and technologies</p>
                  <h2 id="stack-heading" className="section-title">
                    The capabilities <span className="muted">behind it.</span>
                  </h2>
                </div>
                <p className="section-lead">
                  How this project connects to OneShift&apos;s service categories, and the technologies involved where
                  specified.
                </p>
              </div>

              <div className="case-stack-grid reveal">
                <div>
                  <h3>OneShift services provided</h3>
                  <ul className="case-tags">
                    {project.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Technologies used</h3>
                  {project.technologies.length > 0 ? (
                    <ul className="case-tags">
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="case-muted">Technologies have not been specified for this project.</p>
                  )}
                </div>
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="case-related section-shell section-dark" aria-labelledby="related-heading">
              <div className="section-heading reveal">
                <div>
                  <p className="section-kicker">Related projects</p>
                  <h2 id="related-heading" className="section-title">
                    Explore another <span className="muted">challenge.</span>
                  </h2>
                </div>
                <p className="section-lead">More project structures and concept demonstrations from OneShift.</p>
              </div>
              <div className="project-grid project-grid-related">
                {related.map((item) => (
                  <ProjectCard key={item.slug} project={item} />
                ))}
              </div>
            </section>
          )}

          <ProjectCta />
        </article>
      </main>

      <SiteFooter homeBase={false} />
      <ProjectStructuredData project={project} />
    </div>
  );
}
