import { ArrowUpRight, MessageCircle } from "lucide-react";
import EnquiryForm from "@/components/enquiry-form";
import { site, whatsappMessages, whatsappUrl } from "@/lib/site";

export default function ContactSection() {
  return (
    <section id="contact" className="contact section-shell section-dark" aria-labelledby="contact-heading">
      <div className="contact-intro reveal">
        <div>
          <p className="section-kicker">Contact</p>
          <h2 id="contact-heading" className="section-title">
            Tell us what&apos;s holding your business back.
          </h2>
        </div>
        <p className="section-lead">
          Tell us about your business, the challenges you&apos;re facing and what you want to improve. We&apos;ll help
          you explore a practical solution.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-form-wrap reveal">
          <EnquiryForm />
        </div>

        <aside className="contact-side reveal" aria-label="Contact details and next steps">
          <div className="contact-card frame-corners">
            <span className="corner tl" aria-hidden="true" />
            <span className="corner tr" aria-hidden="true" />
            <span className="corner bl" aria-hidden="true" />
            <span className="corner br" aria-hidden="true" />
            <p className="contact-card-label">Direct channels</p>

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
                  Use the enquiry form and we&apos;ll reply to the email address you provide.
                </span>
              )}
            </div>

            <div className="contact-card-meta">
              <div>
                <span className="meta-label">Based in</span>
                <span className="meta-value">Kampala, Uganda</span>
              </div>
              <div>
                <span className="meta-label">Focus</span>
                <span className="meta-value">Growth, systems and automation</span>
              </div>
            </div>
          </div>

          <div className="contact-next">
            <p className="contact-next-label">What happens next</p>
            <ol>
              <li>
                <span>01</span>
                <p>We review your enquiry and the challenge you&apos;ve described.</p>
              </li>
              <li>
                <span>02</span>
                <p>We reply to clarify anything important and suggest a practical next step.</p>
              </li>
              <li>
                <span>03</span>
                <p>If there&apos;s a fit, we scope the work and agree on the approach before anything starts.</p>
              </li>
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}
