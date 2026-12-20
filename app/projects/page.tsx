import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ProjectsExplorer from "@/components/projects-explorer";
import ShiftBand from "@/components/shift-band";
import ProjectsStructuredData from "@/components/projects-structured-data";
import { projectStatusOrder, projectStatusMeta, publishedProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore how OneShift Agency approaches business challenges, develops solutions and delivers practical technology — including clearly labelled concept demonstrations.",
  alternates: {
    canonical: "/projects",
  },
  keywords: [
    "OneShift Agency projects",
    "business solutions projects Uganda",
    "business systems case studies",
    "AI automation concepts",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/projects",
    siteName: "OneShift Agency",
    title: "Our Projects | OneShift Agency",
    description:
      "Explore how OneShift Agency approaches business challenges, develops solutions and delivers practical technology.",
    images: [
      {
        url: "/brand/social/oneshift-agency-og-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: "OneShift Agency — Find the problem. Build the solution.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Projects | OneShift Agency",
    description:
      "Explore how OneShift Agency approaches business challenges, develops solutions and delivers practical technology.",
    images: [
      {
        url: "/brand/social/oneshift-agency-twitter-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: "OneShift Agency — Find the problem. Build the solution.",
      },
    ],
  },
};

export default function ProjectsPage() {
  const counts = {
    completed: publishedProjects.filter((project) => project.status === "completed").length,
    ongoing: publishedProjects.filter((project) => project.status === "ongoing").length,
    concept: publishedProjects.filter((project) => project.status === "concept").length,
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content">
        <section className="projects-hero section-shell section-dark" aria-labelledby="projects-heading">
          <div className="projects-hero-grid">
            <div className="projects-hero-copy reveal">
              <p className="section-kicker">Portfolio</p>
              <h1 id="projects-heading" className="section-title">
                Our Projects
              </h1>
              <p className="projects-hero-lead">
                This is where you can explore how OneShift approaches business challenges, develops solutions and
                delivers practical technology — from first diagnosis through to delivery.
              </p>
              <p className="projects-hero-note">
                Every entry is published with a clear status. Concept demonstrations are labelled as concepts. Completed
                and ongoing client work is added only when disclosure has been authorised.
              </p>
            </div>

            <div className="projects-hero-stats reveal" aria-label="Project collection status">
              {projectStatusOrder.map((status) => (
                <div key={status} className={`projects-stat projects-stat-${status}`}>
                  <span className="projects-stat-label">{projectStatusMeta[status].label}</span>
                  <strong className="projects-stat-value">{counts[status]}</strong>
                  <span className="projects-stat-desc">{projectStatusMeta[status].description}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-collection section-shell section-light" aria-labelledby="collection-heading">
          <div className="section-heading reveal">
            <div>
              <p className="section-kicker">Project collection</p>
              <h2 id="collection-heading" className="section-title">
                Work and concepts, <span className="muted">clearly labelled.</span>
              </h2>
            </div>
            <p className="section-lead">
              Browse by status. Each project states what it is, the kind of solution it represents and where it stands
              — without presenting concept work as a finished client engagement.
            </p>
          </div>

          <ProjectsExplorer />

          <p className="section-note reveal">
            <span className="note-mark" aria-hidden="true" />
            Real client projects will be added only with permission to disclose and only where the details can be
            verified.
          </p>
        </section>

        <ShiftBand contactHref="/#contact" />
      </main>
      <SiteFooter homeBase={false} />
      <ProjectsStructuredData />
    </div>
  );
}
