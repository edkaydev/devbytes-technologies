"use client";

import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import PillarIcon from "@/components/pillar-icon";
import { pillars, whatsappUrl } from "@/lib/site";
import { useTabs } from "@/lib/use-tabs";

export default function SolutionsTabs({ contactHref = "#contact" }: { contactHref?: string }) {
  const { active, getTabProps, getPanelProps } = useTabs(pillars.length, "solutions");

  return (
    <div className="solutions-tabs">
      <div className="solution-tablist" role="tablist" aria-label="OneShift service pillars">
        {pillars.map((pillar, index) => (
          <button key={pillar.id} type="button" className="solution-tab" {...getTabProps(index)}>
            <span className="solution-tab-top">
              <span className="solution-tab-num">{pillar.number}</span>
              <PillarIcon icon={pillar.icon} size={20} />
            </span>
            <span className="solution-tab-name">{pillar.name}</span>
            <span className="solution-tab-short">{pillar.short}</span>
            <ArrowUpRight size={18} className="solution-tab-arrow" aria-hidden="true" />
          </button>
        ))}
      </div>

      {pillars.map((pillar, index) => (
        <div key={pillar.id} className="solution-panel" {...getPanelProps(index)}>
          <div className="solution-panel-media frame-corners">
            <span className="corner tl" aria-hidden="true" />
            <span className="corner tr" aria-hidden="true" />
            <span className="corner bl" aria-hidden="true" />
            <span className="corner br" aria-hidden="true" />
            {pillar.image ? (
              <Image
                src={pillar.image}
                alt={pillar.alt || ""}
                fill
                sizes="(max-width: 960px) 100vw, 40vw"
                className="media-img"
              />
            ) : (
              <div className="solution-panel-fallback" aria-hidden="true">
                <span className="solution-panel-fallback-num">{pillar.number}</span>
                <PillarIcon icon={pillar.icon} size={34} />
                <strong>{pillar.name}</strong>
                <span>{pillar.short}</span>
              </div>
            )}
          </div>

          <div className="solution-panel-content">
            <div className="solution-panel-head">
              <div>
                <p className="solution-panel-kicker">
                  <PillarIcon icon={pillar.icon} size={16} /> {pillar.number} / {pillar.name}
                </p>
                <h3>{pillar.short}</h3>
              </div>
              <p className="solution-panel-lead">{pillar.lead}</p>
            </div>

            <div className="solution-panel-grid">
              <div>
                <p className="solution-subhead">Problems it addresses</p>
                <ul className="solution-problems">
                  {pillar.problems.map((problem) => (
                    <li key={problem}>{problem}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="solution-subhead">What we deliver</p>
                <ul className="solution-deliverables">
                  {pillar.deliverables.map((deliverable) => (
                    <li key={deliverable}>{deliverable}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="solution-panel-actions">
              <a className="button button-primary" href={contactHref}>
                {pillar.cta.label} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href={whatsappUrl(pillar.cta.message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" /> Or chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      ))}

      <p className="solutions-status sr-only" aria-live="polite">
        Showing {pillars[active].name}
      </p>
    </div>
  );
}
