import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles the information you share when you contact us through this website.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content" className="legal section-shell section-dark">
        <div className="legal-inner">
          <p className="section-kicker">Legal</p>
          <h1 className="section-title">Privacy Policy</h1>
          <p className="legal-updated">Last updated: {new Date().getFullYear()}</p>

          <div className="legal-body">
            <section aria-labelledby="privacy-collect">
              <h2 id="privacy-collect">What we collect</h2>
              <p>
                This website does not currently include an enquiry form. If you contact us directly by WhatsApp or
                email, we receive the details you choose to share, such as your name, contact details, business name
                and a description of what you need.
              </p>
            </section>

            <section aria-labelledby="privacy-use">
              <h2 id="privacy-use">How we use it</h2>
              <p>
                We use the information you share to understand your request, respond to you and, if appropriate,
                discuss a practical solution for your business. We do not sell your information or use it for
                unrelated marketing.
              </p>
            </section>

            <section aria-labelledby="privacy-channels">
              <h2 id="privacy-channels">WhatsApp and third-party services</h2>
              <p>
                If you contact us through WhatsApp, your message is handled through WhatsApp&apos;s platform and is
                subject to its own privacy terms. If you email us, your message is handled through our email provider
                so we can read and respond to it.
              </p>
            </section>

            <section aria-labelledby="privacy-retention">
              <h2 id="privacy-retention">Retention and security</h2>
              <p>
                We keep the information you share only for as long as needed to respond and manage the conversation or
                engagement. We take reasonable steps to protect the information we hold, but no online transmission is
                completely secure.
              </p>
            </section>

            <section aria-labelledby="privacy-rights">
              <h2 id="privacy-rights">Your choices</h2>
              <p>
                You can ask us to correct or delete the information you have shared, or ask what we hold about you, by
                contacting us through the details on the{" "}
                <Link className="legal-link" href="/#contact">
                  contact section
                </Link>
                . If you are not comfortable sharing details through this website, you can contact us directly on
                WhatsApp at {site.whatsapp.display}.
              </p>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter homeBase={false} />
    </div>
  );
}
