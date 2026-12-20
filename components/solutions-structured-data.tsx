import { pillars, siteUrl } from "@/lib/site";

export default function SolutionsStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/solutions#webpage`,
        url: `${siteUrl}/solutions`,
        name: "Our Solutions | OneShift Agency",
        description:
          "Business growth, business systems and AI and automation — three capabilities OneShift Agency combines around one business goal.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${siteUrl}/solutions#breadcrumb` },
        mainEntity: {
          "@type": "OfferCatalog",
          name: "OneShift Agency solutions",
          itemListElement: pillars.map((pillar) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: pillar.name,
              description: pillar.lead,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/solutions#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Solutions", item: `${siteUrl}/solutions` },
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
