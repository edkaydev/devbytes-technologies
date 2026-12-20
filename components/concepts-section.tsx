import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ConceptMockup from "@/components/concept-mockup";
import HorizontalScroll from "@/components/horizontal-scroll";
import { concepts } from "@/lib/site";

export default function ConceptsSection() {
  return (
    <section id="concepts" className="concepts section-shell section-dark" aria-labelledby="concepts-heading">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">What we can build</p>
          <h2 id="concepts-heading" className="section-title">
            Practical systems, <span className="muted">built around real goals.</span>
          </h2>
        </div>
        <p className="section-lead">
          A few examples of the kinds of solutions OneShift can design and build — shaped around the problem you need to
          solve, not a fixed product.
        </p>
      </div>

      <HorizontalScroll label="What we can build concepts" className="concepts-scroll">
        {concepts.map((concept) => (
          <article className="concept-card reveal" key={concept.id}>
            <div className="concept-visual">
              <ConceptMockup id={concept.id} />
            </div>
            <div className="concept-body">
              <p className="concept-label">Concept {concept.number}</p>
              <h3>{concept.title}</h3>
              <p>{concept.copy}</p>
              <Link className="concept-link" href={`/projects/${concept.slug}`}>
                View concept <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </HorizontalScroll>

      <p className="section-note section-note-dark reveal">
        <span className="note-mark" aria-hidden="true" />
        Illustrative concepts only — these are not completed client projects or live systems.
      </p>
    </section>
  );
}
