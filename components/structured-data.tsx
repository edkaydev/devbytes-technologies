import { faqs, pillars, site, siteUrl } from "@/lib/site";

export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#organization`,
        name: site.name,
        url: siteUrl,
        description: site.description,
        slogan: site.tagline,
        logo: `${siteUrl}/brand/web/oneshift-agency-logo-light.png`,
        image: `${siteUrl}/brand/social/oneshift-agency-og-image-1200x630.png`,
        telephone: site.whatsapp.display,
        areaServed: [{ "@type": "Country", name: "Uganda" }],
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressCountry: "UG",
        },
        knowsAbout: [
          "Business growth",
          "Business systems",
          "Custom business software",
          "CRM implementation",
          "Business automation",
          "AI customer support",
          "Digital marketing",
          "Website design and development",
        ],
        hasOfferCatalog: {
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
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
