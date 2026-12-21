import { ArrowUpRight } from "lucide-react";
import { brandTraits, site } from "@/lib/site";

export default function AboutSection({ contactHref = "/contact" }: { contactHref?: string }) {
  return (
    <section id="about" className="about section-shell section-dark" aria-labelledby="about-heading">
      <div className="about-copy reveal">
        <p className="section-kicker">About OneShift</p>
        <h2 id="about-heading" className="section-title">
          Technology should make business better. <span className="muted">Not more complicated.</span>
        </h2>
        <p className="lead about-lead">
          That&apos;s why we start by understanding the problem before recommending a solution.
        </p>
        <p className="body-text about-body">
          {site.name} helps businesses identify challenges, improve operations and unlock growth through practical
          technology-driven solutions.
        </p>
        <a className="text-link about-link" href={contactHref}>
          Let&apos;s talk about your business <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>

      <div className="about-panel-wrap reveal">
        <div className="about-panel frame-corners">
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
          <div className="about-block">
            <p className="about-block-label">Mission</p>
            <p>{site.mission}</p>
          </div>
          <div className="about-block">
            <p className="about-block-label">Vision</p>
            <p>{site.vision}</p>
          </div>
        </div>

        <div className="about-traits">
          <p className="about-traits-label">What guides us</p>
          <ul>
            {brandTraits.map((trait) => (
              <li key={trait}>
                <strong>{trait}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
