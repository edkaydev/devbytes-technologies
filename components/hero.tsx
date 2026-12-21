import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import BackgroundVideo from "@/components/background-video";
import { pillars } from "@/lib/site";

const corners = (
  <>
    <span className="corner tl" aria-hidden="true" />
    <span className="corner tr" aria-hidden="true" />
    <span className="corner bl" aria-hidden="true" />
    <span className="corner br" aria-hidden="true" />
  </>
);

export default function Hero() {
  return (
    <section className="hero section-shell" aria-labelledby="hero-heading">
      <div className="hero-backdrop" aria-hidden="true">
        <BackgroundVideo
          src="/OneShift_10s_Commercial.mp4"
          poster="/assets/oneshift/hero/business-technology-environment.webp"
          className="hero-bg-img"
          priority
        />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-animate hero-animate-1">
            <span className="status-dot" aria-hidden="true" /> Business solutions agency
          </p>
          <h1 id="hero-heading">
            <span className="hero-line hero-animate hero-animate-2">Find the problem.</span>
            <span className="hero-line hero-animate hero-animate-3">
              Build the <em>solution.</em>
            </span>
          </h1>
          <p className="hero-description hero-animate hero-animate-4">
            Every business has something holding it back. We help you identify it, develop the right solution and put
            technology to work so your business can operate smarter and grow.
          </p>
          <div className="hero-actions hero-animate hero-animate-5">
            <Link className="button button-primary" href="/contact">
              Let&apos;s Solve a Problem <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/solutions">
              Explore Our Solutions <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-proof frame-corners hero-animate hero-animate-6">
            {corners}
            <span>Business Growth</span>
            <span className="proof-dot" aria-hidden="true" />
            <span>Business Systems</span>
            <span className="proof-dot" aria-hidden="true" />
            <span>AI &amp; Automation</span>
          </div>
        </div>

        <div className="hero-visual hero-animate hero-animate-4">
          <div className="hero-panel frame-corners">
            {corners}
            <p className="hero-panel-label">
              <span className="status-dot" aria-hidden="true" /> Connected by design
            </p>
            <p className="hero-panel-lead">Three capabilities, combined around one business goal.</p>
            <ul className="hero-panel-list">
              {pillars.map((pillar) => (
                <li key={pillar.id}>
                  <span className="hero-panel-index">{pillar.number}</span>
                  <span className="hero-panel-text">
                    <strong>{pillar.name}</strong>
                    <span>{pillar.short}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="hero-panel-flow">
              <span>Diagnose</span>
              <span aria-hidden="true">→</span>
              <span>Design</span>
              <span aria-hidden="true">→</span>
              <span>Deliver</span>
              <span aria-hidden="true">→</span>
              <span>Improve</span>
            </p>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>Kampala, Uganda</span>
        <span className="hero-bottom-services">Business growth · Business systems · AI &amp; automation</span>
        <span className="hero-scroll">
          <span className="scroll-line" aria-hidden="true" /> Scroll
        </span>
      </div>
    </section>
  );
}
