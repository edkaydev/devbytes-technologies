import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles the information you share through this website and its enquiry form.`,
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
                When you send an enquiry through this website, we collect the details you choose to provide: your name,
                business name, email address, phone or WhatsApp number, business type, the area where you need help, and
                your description of the challenge.
              </p>
            </section>

            <section aria-labelledby="privacy-use">
              <h2 id="privacy-use">How we use it</h2>
              <p>
                We use your enquiry details to understand your request, respond to you and, if appropriate, discuss a
                practical solution for your business. We do not sell your information or use it for unrelated marketing.
              </p>
            </section>

            <section aria-labelledby="privacy-channels">
              <h2 id="privacy-channels">WhatsApp and third-party services</h2>
              <p>
                If you choose to contact us through WhatsApp, your message is handled through WhatsApp&apos;s platform
                and is subject to its own privacy terms. If email delivery is configured for the enquiry form, your
                details are transmitted through our email provider solely to deliver the enquiry to us.
              </p>
            </section>

            <section aria-labelledby="privacy-retention">
              <h2 id="privacy-retention">Retention and security</h2>
              <p>
                We keep enquiry information only for as long as needed to respond and manage the conversation or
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
