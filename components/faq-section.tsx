import { ArrowUpRight } from "lucide-react";
import { faqs } from "@/lib/site";

export default function FaqSection({ contactHref = "#contact" }: { contactHref?: string }) {
  return (
    <section id="faq" className="faq section-shell section-light" aria-labelledby="faq-heading">
      <div className="faq-intro reveal">
        <p className="section-kicker">FAQ</p>
        <h2 id="faq-heading" className="section-title">
          Questions <span className="muted">before we start.</span>
        </h2>
        <p className="section-lead">Straight answers about how we work and what to expect.</p>
        <a className="text-link text-link-dark" href={contactHref}>
          Still have a question? Let&apos;s talk <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>

      <div className="faq-list">
        {faqs.map((faq) => (
          <details className="faq-item reveal" key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
