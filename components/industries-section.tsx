import Image from "next/image";
import HorizontalScroll from "@/components/horizontal-scroll";
import { industries } from "@/lib/site";

function RealEstateVisual() {
  return (
    <svg
      className="industry-svg"
      viewBox="0 0 400 300"
      role="img"
      aria-label="Illustration of property listings and enquiry management."
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="300" fill="#101012" />
      <g stroke="rgba(245,244,242,0.07)" strokeWidth="1">
        {Array.from({ length: 13 }, (_, index) => (
          <line key={`v-${index}`} x1={index * 33} y1="0" x2={index * 33} y2="300" />
        ))}
        {Array.from({ length: 10 }, (_, index) => (
          <line key={`h-${index}`} x1="0" y1={index * 33} x2="400" y2={index * 33} />
        ))}
      </g>
      <g>
        <path d="M38 236V118l58-24v142" fill="#1B1B1F" stroke="rgba(245,244,242,0.22)" />
        <path d="M116 236V72l74 22v142" fill="#18181B" stroke="rgba(245,244,242,0.28)" />
        <path d="M212 236V104l68-18v150" fill="#1B1B1F" stroke="rgba(245,244,242,0.22)" />
        <path d="M300 236V132l56 18v86" fill="#151517" stroke="rgba(245,244,242,0.22)" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`w1-${row}-${col}`}
              x={130 + col * 20}
              y={100 + row * 34}
              width="10"
              height="14"
              fill={row === 0 && col === 1 ? "#FF6B35" : "rgba(245,244,242,0.18)"}
            />
          ))
        )}
        {[0, 1, 2, 3].map((col) => (
          <rect
            key={`w2-${col}`}
            x={52 + col * 11}
            y={132 + (col % 2) * 36}
            width="6"
            height="12"
            fill={col === 2 ? "rgba(255,107,53,0.75)" : "rgba(245,244,242,0.16)"}
          />
        ))}
        {[0, 1, 2].map((row) =>
          [0, 1].map((col) => (
            <rect
              key={`w3-${row}-${col}`}
              x={224 + col * 24}
              y={122 + row * 34}
              width="12"
              height="14"
              fill={row === 1 && col === 0 ? "#FF6B35" : "rgba(245,244,242,0.18)"}
            />
          ))
        )}
      </g>
      <g>
        <rect x="252" y="190" width="128" height="78" fill="#0C0C0E" stroke="rgba(245,244,242,0.16)" />
        <rect x="264" y="202" width="46" height="30" fill="#222226" />
        <path d="M279 224l8-12 7 8 5-6 9 10z" fill="rgba(255,107,53,0.8)" />
        <rect x="320" y="204" width="44" height="5" fill="rgba(245,244,242,0.3)" />
        <rect x="320" y="216" width="30" height="4" fill="rgba(245,244,242,0.16)" />
        <rect x="264" y="242" width="68" height="4" fill="rgba(245,244,242,0.2)" />
        <rect x="264" y="252" width="44" height="4" fill="rgba(245,244,242,0.12)" />
        <rect x="344" y="242" width="20" height="14" fill="#FF6B35" />
      </g>
    </svg>
  );
}

export default function IndustriesSection() {
  return (
    <section id="who-we-help" className="industries section-shell section-light" aria-labelledby="industries-heading">
      <div className="section-heading reveal">
        <div>
          <p className="section-kicker">Who we help</p>
          <h2 id="industries-heading" className="section-title">
            Different industries. <span className="muted">Different challenges.</span>
          </h2>
        </div>
        <p className="section-lead">
          We&apos;re built to support organisations in these sectors. Every engagement starts with how your business
          actually operates — not a template.
        </p>
      </div>

      <HorizontalScroll label="Industries we help" className="industries-scroll">
        {industries.map((industry) => (
          <article className="industry-card reveal" key={industry.name}>
            <div className="industry-media">
              {industry.image ? (
                <Image
                  src={industry.image}
                  alt={industry.alt || ""}
                  fill
                  sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className="media-img"
                />
              ) : (
                <RealEstateVisual />
              )}
              <div className="industry-overlay" aria-hidden="true" />
              <div className="industry-body">
                <h3 className="industry-name">{industry.name}</h3>
                <p className="industry-note">{industry.note}</p>
              </div>
            </div>
          </article>
        ))}
      </HorizontalScroll>

      <p className="section-note reveal">
        <span className="note-mark" aria-hidden="true" />
        These are the sectors we&apos;re built to serve. Each solution is shaped around the business, not the industry
        label.
      </p>
    </section>
  );
}
