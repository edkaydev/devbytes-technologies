import { publishedProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function ProjectsStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/projects#webpage`,
        url: `${siteUrl}/projects`,
        name: "Our Projects | OneShift Agency",
        description:
          "Explore how OneShift Agency approaches business challenges, develops solutions and delivers practical technology.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${siteUrl}/projects#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          name: "OneShift Agency projects",
          numberOfItems: publishedProjects.length,
          itemListElement: publishedProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${siteUrl}/projects/${project.slug}`,
            name: project.name,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/projects#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/projects` },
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
