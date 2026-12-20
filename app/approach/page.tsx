import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ApproachSection from "@/components/approach-section";
import ShiftBand from "@/components/shift-band";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How OneShift Agency works: diagnose the problem, design a practical solution, deliver and integrate it, then improve it based on real performance.",
  alternates: {
    canonical: "/approach",
  },
  keywords: [
    "business diagnosis Uganda",
    "technology consulting approach",
    "business solutions process",
    "practical technology delivery Kampala",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/approach",
    siteName: "OneShift Agency",
    title: "Our Approach | OneShift Agency",
    description:
      "Diagnose, design, deliver and improve — a simple, collaborative process focused on what will actually make a difference to your business.",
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
    title: "Our Approach | OneShift Agency",
    description:
      "Diagnose, design, deliver and improve — a simple, collaborative process focused on what will actually make a difference to your business.",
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

export default function ApproachPage() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content">
        <section className="page-hero section-shell" aria-labelledby="approach-hero-heading">
          <div className="page-hero-inner">
            <p className="section-kicker">Our approach</p>
            <h1 id="approach-hero-heading" className="section-title">
              Our Approach
            </h1>
            <p className="page-hero-lead">
              Understand first, build what matters. Good solutions start with the right questions.
            </p>
            <p className="page-hero-meta">
              Our process is simple, collaborative and focused on what will actually make a difference to your
              business.
            </p>
          </div>
        </section>

        <ApproachSection />
        <ShiftBand contactHref="/contact" />
      </main>
      <SiteFooter homeBase={false} />
    </div>
  );
}
