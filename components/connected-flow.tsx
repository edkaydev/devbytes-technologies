"use client";

import { connectedSteps } from "@/lib/site";
import { useTabs } from "@/lib/use-tabs";

export default function ConnectedFlow() {
  const { active, getTabProps, getPanelProps } = useTabs(connectedSteps.length, "connected-flow");

  return (
    <div className="connected-flow">
      <div className="flow-goal">
        <div>
          <span className="flow-goal-label">Example goal</span>
          <strong>A business wants more customers.</strong>
        </div>
        <div>
          <span className="flow-goal-label">Outcome</span>
          <strong>A system that keeps working.</strong>
        </div>
      </div>

      <div className="flow-diagram" role="tablist" aria-label="Connected solution stages">
        {connectedSteps.map((step, index) => (
          <button key={step.number} type="button" className="flow-node" {...getTabProps(index)}>
            <span className="flow-node-top">
              <span className="flow-node-num">{step.number}</span>
              <span className="flow-node-pillar">{step.pillar}</span>
            </span>
            <span className="flow-node-title">{step.title}</span>
            <span className="flow-node-summary">{step.summary}</span>
          </button>
        ))}
      </div>

      {connectedSteps.map((step, index) => (
        <div key={step.number} className="flow-panel" {...getPanelProps(index)}>
          <div className="flow-panel-head">
            <div>
              <p className="flow-panel-kicker">
                Step {step.number} · {step.pillar}
              </p>
              <h3>{step.title}</h3>
            </div>
            <p className="flow-panel-detail">{step.detail}</p>
          </div>
          <ul className="flow-capabilities" aria-label={`Capabilities used at the ${step.title} stage`}>
            {step.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </div>
      ))}

      <p className="flow-status sr-only" aria-live="polite">
        Showing stage {connectedSteps[active].title}
      </p>
    </div>
  );
}
