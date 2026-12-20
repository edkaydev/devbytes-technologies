import Link from "next/link";
import BackgroundVideo from "@/components/background-video";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site, whatsappMessages, whatsappUrl } from "@/lib/site";

export default function ShiftBand({ contactHref = "#contact" }: { contactHref?: string }) {
  return (
    <section className="shift-band" aria-labelledby="shift-heading">
      <BackgroundVideo
        src="/assets/videos/video3.mp4"
        poster="/assets/oneshift/hero/digital-operations-team.webp"
        className="shift-band-bg"
      />
      <div className="shift-band-overlay" aria-hidden="true" />
      <div className="shift-band-inner section-shell">
        <p className="section-kicker section-kicker-light">Make the shift. Move forward.</p>
        <h2 id="shift-heading" className="shift-title">
          Ready to move your business <em>forward?</em>
        </h2>
        <p className="shift-copy">
          Tell us what&apos;s holding your business back. We&apos;ll help you find a practical way forward.
        </p>
        <div className="shift-actions">
          <Link className="button button-primary" href={contactHref}>
            Let&apos;s Solve a Problem <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <a
            className="button button-ghost"
            href={whatsappUrl(whatsappMessages.consultation)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" /> Request a consultation
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
        </div>
        <p className="shift-meta">Based in {site.location.display}</p>
      </div>
    </section>
  );
}
