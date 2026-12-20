import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ContactSection from "@/components/contact-section";
import ContactStructuredData from "@/components/contact-structured-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell OneShift Agency what's holding your business back. Start a WhatsApp conversation and we'll help you explore a practical solution.",
  alternates: {
    canonical: "/contact",
  },
  keywords: ["contact OneShift Agency", "WhatsApp business consultation Uganda", "business solutions Kampala"],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/contact",
    siteName: "OneShift Agency",
    title: `Contact | ${site.name}`,
    description: "Tell us what's holding your business back. We'll help you explore a practical solution.",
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
    title: `Contact | ${site.name}`,
    description: "Tell us what's holding your business back. We'll help you explore a practical solution.",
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

export default function ContactPage() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content">
        <section className="page-hero section-shell" aria-labelledby="contact-hero-heading">
          <div className="page-hero-inner">
            <p className="section-kicker">Contact</p>
            <h1 id="contact-hero-heading" className="section-title">
              Let&apos;s talk.
            </h1>
            <p className="page-hero-lead">
              Tell us about your business, the challenges you&apos;re facing and what you want to improve.
            </p>
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter homeBase={false} />
      <ContactStructuredData />
    </div>
  );
}
