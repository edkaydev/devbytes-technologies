import Image from "next/image";
import { businessProblems } from "@/lib/site";

export default function ProblemSection() {
  return (
    <section className="problem section-shell section-light" aria-labelledby="problem-heading">
      <div className="problem-intro reveal">
        <p className="section-kicker">The real problem</p>
        <h2 id="problem-heading" className="section-title">
          Your business shouldn&apos;t have to work harder just to move forward.
        </h2>
        <div className="problem-intro-copy">
          <p className="lead">Different businesses have different problems.</p>
          <p className="body-text">
            Some lose leads through slow follow-up. Some are buried in manual work. Some have outgrown the tools they
            started with.
          </p>
          <p className="body-text">
            We don&apos;t assume every business has every problem. We start by finding out what&apos;s actually holding
            yours back — then we build the right solution around your needs.
          </p>
        </div>
        <div className="problem-media reveal">
          <div className="problem-frame">
            <Image
              src="/assets/oneshift/sections/problem-context.webp"
              alt="A business owner reviewing notes and paperwork beside a laptop, reflecting the manual and scattered work many businesses face."
              fill
              sizes="(max-width: 1180px) 100vw, 42vw"
              className="media-img"
            />
          </div>
        </div>
      </div>

      <div className="problem-list">
        {businessProblems.map((problem, index) => (
          <article className="problem-item reveal" key={problem.title}>
            <span className="problem-num">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{problem.title}</h3>
              <p>{problem.copy}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="section-note reveal">
        <span className="note-mark" aria-hidden="true" />
        Not every business has every problem. That&apos;s why diagnosis comes first.
      </p>
    </section>
  );
}
