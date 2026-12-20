import { projectStatusMeta, type Project } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function ProjectStructuredData({ project }: { project: Project }) {
  const url = `${siteUrl}/projects/${project.slug}`;
  const statusLabel = projectStatusMeta[project.status].longLabel;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${project.name} — ${statusLabel} | OneShift Agency`,
        description: project.shortDescription,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: {
          "@type": "Service",
          name: project.solutionType,
          serviceType: project.solutionType,
          provider: { "@id": `${siteUrl}/#organization` },
        },
        publisher: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/projects` },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
