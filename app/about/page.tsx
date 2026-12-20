import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import AboutSection from "@/components/about-section";
import ShiftBand from "@/components/shift-band";
import AboutStructuredData from "@/components/about-structured-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "OneShift Agency is a business solutions agency in Kampala, Uganda. We help businesses identify challenges, improve operations and unlock growth through practical technology-driven solutions.",
  alternates: {
    canonical: "/about",
  },
  keywords: [
    "OneShift Agency",
    "business solutions agency Uganda",
    "technology partner Kampala",
    "business growth partner Africa",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/about",
    siteName: "OneShift Agency",
    title: `About | ${site.name}`,
    description:
      "Technology should make business better, not more complicated. Learn about OneShift Agency's mission, vision and the principles that guide our work.",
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
    title: `About | ${site.name}`,
    description:
      "Technology should make business better, not more complicated. Learn about OneShift Agency's mission, vision and the principles that guide our work.",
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

export default function AboutPage() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content">
        <section className="page-hero section-shell" aria-labelledby="about-hero-heading">
          <div className="page-hero-inner">
            <p className="section-kicker">About</p>
            <h1 id="about-hero-heading" className="section-title">
              About OneShift
            </h1>
            <p className="page-hero-lead">
              Technology should make business better. Not more complicated.
            </p>
            <p className="page-hero-meta">
              {site.name} helps businesses identify challenges, improve operations and unlock growth through
              practical technology-driven solutions.
            </p>
          </div>
        </section>

        <AboutSection contactHref="/contact" />
        <ShiftBand contactHref="/contact" />
      </main>
      <SiteFooter homeBase={false} />
      <AboutStructuredData />
    </div>
  );
}
