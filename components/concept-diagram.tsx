import type { Project } from "@/lib/projects";

export default function ConceptDiagram({ project }: { project: Project }) {
  const features = project.solution.features.slice(0, 4);

  return (
    <div
      className="project-diagram"
      role="img"
      aria-label={`Illustrative concept blueprint for ${project.name}.`}
    >
      <div className="project-diagram-inner" aria-hidden="true">
        <div className="mock-bar">
          <span className="mock-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-label">Solution blueprint</span>
        </div>
        <div className="project-diagram-body">
          <div className="project-diagram-head">
            <span>{project.solutionType}</span>
            <strong>{project.name}</strong>
          </div>
          <div className="project-diagram-flow">
            {features.map((feature, index) => (
              <div className="project-diagram-node" key={feature.title}>
                <span className="project-diagram-num">{String(index + 1).padStart(2, "0")}</span>
                <strong>{feature.title}</strong>
                <span className="project-diagram-text">{feature.description}</span>
              </div>
            ))}
          </div>
          <div className="project-diagram-foot">
            <span>Illustrative concept</span>
            <span>Not a client system</span>
          </div>
        </div>
      </div>
    </div>
  );
}
