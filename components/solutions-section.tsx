import SolutionsTabs from "@/components/solutions-tabs";

export default function SolutionsSection() {
  return (
    <section id="solutions" className="solutions section-shell section-dark" aria-labelledby="solutions-heading">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">Our solutions</p>
          <h2 id="solutions-heading" className="section-title">
            Three capabilities. <span className="muted">One connected partner.</span>
          </h2>
        </div>
        <p className="section-lead">
          Most business problems don&apos;t sit neatly inside one department. We combine growth, systems and automation
          to solve the problem properly — starting with the simplest approach that works.
        </p>
      </div>

      <SolutionsTabs />

      <p className="section-note section-note-dark reveal">
        <span className="note-mark" aria-hidden="true" />
        We don&apos;t lead with tools. We start with the problem, then choose the approach that solves it.
      </p>
    </section>
  );
}
