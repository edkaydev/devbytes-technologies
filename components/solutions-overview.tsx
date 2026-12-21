import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PillarIcon from "@/components/pillar-icon";
import { pillars } from "@/lib/site";

export default function SolutionsOverview() {
  return (
    <section className="home-solutions section-shell section-dark" aria-labelledby="home-solutions-heading">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">Our solutions</p>
          <h2 id="home-solutions-heading" className="section-title">
            Three capabilities. <span className="muted">One connected partner.</span>
          </h2>
        </div>
        <Link className="text-link" href="/solutions">
          Explore all solutions <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div className="home-solution-grid">
        {pillars.map((pillar) => (
          <Link key={pillar.id} className="home-solution-card reveal" href="/solutions">
            <span className="home-solution-top">
              <span className="home-solution-num">{pillar.number}</span>
              <PillarIcon icon={pillar.icon} size={22} />
            </span>
            <h3>{pillar.name}</h3>
            <p>{pillar.short}</p>
            <span className="home-solution-cta">
              Explore this solution <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
