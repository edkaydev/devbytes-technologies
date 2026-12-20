import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import IndustriesSection from "@/components/industries-section";
import ShiftBand from "@/components/shift-band";

export const metadata: Metadata = {
  title: "Who We Help",
  description:
    "OneShift Agency supports organisations in hospitality, education, retail and commerce, real estate, professional services and growing businesses across Uganda.",
  alternates: {
    canonical: "/who-we-help",
  },
  keywords: [
    "hospitality technology Uganda",
    "school management systems Uganda",
    "real estate software Kampala",
    "retail business systems",
    "professional services websites Uganda",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/who-we-help",
    siteName: "OneShift Agency",
    title: "Who We Help | OneShift Agency",
    description:
      "We support organisations in hospitality, education, retail and commerce, real estate, professional services and growing businesses.",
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
    title: "Who We Help | OneShift Agency",
    description:
      "We support organisations in hospitality, education, retail and commerce, real estate, professional services and growing businesses.",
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

export default function WhoWeHelpPage() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content">
        <section className="page-hero section-shell" aria-labelledby="who-hero-heading">
          <div className="page-hero-inner">
            <p className="section-kicker">Who we help</p>
            <h1 id="who-hero-heading" className="section-title">
              Who We Help
            </h1>
            <p className="page-hero-lead">
              Different industries, different challenges. We support organisations in these sectors across Uganda.
            </p>
            <p className="page-hero-meta">
              Every engagement starts with how your business actually operates — not a template.
            </p>
          </div>
        </section>

        <IndustriesSection />
        <ShiftBand contactHref="/contact" />
      </main>
      <SiteFooter homeBase={false} />
    </div>
  );
}
