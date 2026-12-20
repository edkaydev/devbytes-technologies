import { approachSteps } from "@/lib/site";

export default function ApproachSection() {
  return (
    <section id="approach" className="approach section-shell section-light" aria-labelledby="approach-heading">
      <div className="approach-intro reveal">
        <p className="section-kicker">Our approach</p>
        <h2 id="approach-heading" className="section-title">
          Understand first. <span className="muted">Build what matters.</span>
        </h2>
        <p className="section-lead">
          Good solutions start with the right questions. Our process is simple, collaborative and focused on what will
          actually make a difference to your business.
        </p>
        <p className="approach-line" aria-hidden="true">
          Diagnose <span>→</span> Design <span>→</span> Deliver <span>→</span> Improve
        </p>
      </div>

      <ol className="steps">
        {approachSteps.map((step) => (
          <li className="step reveal" key={step.number}>
            <span className="step-num">{step.number}</span>
            <div className="step-body">
              <h3>{step.title}</h3>
              <p className="step-copy">{step.copy}</p>
              <p className="step-detail">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
