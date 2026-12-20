import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SolutionsSection from "@/components/solutions-section";
import ConnectedSection from "@/components/connected-section";
import ShiftBand from "@/components/shift-band";
import SolutionsStructuredData from "@/components/solutions-structured-data";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Business growth, business systems and AI and automation — three capabilities OneShift Agency combines around one business goal, starting with the simplest approach that works.",
  alternates: {
    canonical: "/solutions",
  },
  keywords: [
    "business growth solutions Uganda",
    "business systems Kampala",
    "AI and automation Uganda",
    "custom business software",
    "CRM implementation",
    "workflow automation",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/solutions",
    siteName: "OneShift Agency",
    title: "Our Solutions | OneShift Agency",
    description:
      "Business growth, business systems and AI and automation — three capabilities combined around one business goal.",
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
    title: "Our Solutions | OneShift Agency",
    description:
      "Business growth, business systems and AI and automation — three capabilities combined around one business goal.",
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

export default function SolutionsPage() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content">
        <section className="page-hero section-shell" aria-labelledby="solutions-hero-heading">
          <div className="page-hero-inner">
            <p className="section-kicker">Solutions</p>
            <h1 id="solutions-hero-heading" className="section-title">
              Our Solutions
            </h1>
            <p className="page-hero-lead">
              Three capabilities that cover how businesses attract customers, manage operations and remove repetitive
              work — combined around one goal.
            </p>
            <p className="page-hero-meta">
              Most problems don&apos;t sit inside one department. We diagnose first, then deliver the simplest approach
              that solves the problem.
            </p>
          </div>
        </section>

        <SolutionsSection contactHref="/contact" />
        <ConnectedSection />
        <ShiftBand contactHref="/contact" />
      </main>
      <SiteFooter homeBase={false} />
      <SolutionsStructuredData />
    </div>
  );
}
