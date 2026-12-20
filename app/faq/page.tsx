import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import FaqSection from "@/components/faq-section";
import ShiftBand from "@/components/shift-band";
import FaqStructuredData from "@/components/faq-structured-data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers about how OneShift Agency works — the businesses we support, the software we build, the platforms we implement and how engagements are scoped.",
  alternates: {
    canonical: "/faq",
  },
  keywords: [
    "OneShift Agency FAQ",
    "custom business software Uganda",
    "CRM implementation cost",
    "WhatsApp automation Uganda",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/faq",
    siteName: "OneShift Agency",
    title: "FAQ | OneShift Agency",
    description: "Straight answers about how we work and what to expect.",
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
    title: "FAQ | OneShift Agency",
    description: "Straight answers about how we work and what to expect.",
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

export default function FaqPage() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content">
        <section className="page-hero section-shell" aria-labelledby="faq-hero-heading">
          <div className="page-hero-inner">
            <p className="section-kicker">FAQ</p>
            <h1 id="faq-hero-heading" className="section-title">
              Questions before we start.
            </h1>
            <p className="page-hero-lead">
              Straight answers about how we work and what to expect when you engage OneShift.
            </p>
          </div>
        </section>

        <FaqSection contactHref="/contact" />
        <ShiftBand contactHref="/contact" />
      </main>
      <SiteFooter homeBase={false} />
      <FaqStructuredData />
    </div>
  );
}
