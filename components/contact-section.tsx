import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site, whatsappMessages, whatsappUrl } from "@/lib/site";

export default function ContactSection() {
  return (
    <section id="contact" className="contact section-shell section-dark" aria-labelledby="contact-heading">
      <div className="contact-compact">
        <div className="contact-copy reveal">
          <p className="section-kicker">Contact</p>
          <h2 id="contact-heading" className="section-title">
            Tell us what&apos;s holding your business back.
          </h2>
          <p className="section-lead">
            Tell us about your business, the challenges you&apos;re facing and what you want to improve. We&apos;ll help
            you explore a practical solution.
          </p>
          <div className="contact-actions">
            <a
              className="button button-primary"
              href={whatsappUrl(whatsappMessages.consultation)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Start a WhatsApp conversation
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {site.email && (
              <a className="button button-ghost" href={`mailto:${site.email}`}>
                Email us <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="contact-card frame-corners reveal">
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
          <p className="contact-card-label">Direct contact</p>

          <a
            className="contact-wa"
            href={whatsappUrl(whatsappMessages.consultation)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} aria-hidden="true" />
            <span>
              <span className="contact-wa-label">WhatsApp</span>
              <span className="contact-wa-value">{site.whatsapp.display}</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <div className="contact-email-row">
            <span className="meta-label">Email</span>
            {site.email ? (
              <a className="contact-email" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            ) : (
              <span className="contact-email-note">
                Message us on WhatsApp and we&apos;ll share the right email address for your enquiry.
              </span>
            )}
          </div>

          <div className="contact-card-meta">
            <div>
              <span className="meta-label">Based in</span>
              <span className="meta-value">Kampala, Uganda</span>
            </div>
            <div>
              <span className="meta-label">What happens next</span>
              <span className="meta-value">We&apos;ll reply to understand your challenge and suggest a practical next step.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
