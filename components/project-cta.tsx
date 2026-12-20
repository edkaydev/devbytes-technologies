import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCta() {
  return (
    <section className="project-cta" aria-labelledby="project-cta-heading">
      <div className="project-cta-inner section-shell">
        <p className="section-kicker">Start a conversation</p>
        <h2 id="project-cta-heading">Have a challenge like this?</h2>
        <p>
          Let&apos;s understand what&apos;s holding your business back and explore a solution that works.
        </p>
        <Link className="button button-primary" href="/#contact">
          Start a Conversation <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
