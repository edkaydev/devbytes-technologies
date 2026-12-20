import type { Project } from "@/lib/projects";

export default function ProjectTimeline({ project }: { project: Project }) {
  if (project.timeline.length === 0) {
    return (
      <div className="case-notice">
        <span className="note-mark" aria-hidden="true" />
        <p>
          No engagement timeline is published for this concept. This is a concept demonstration, not a client project.
          A timeline will only be added for a real engagement, based on verified project records.
        </p>
      </div>
    );
  }

  return (
    <ol className="case-timeline">
      {project.timeline.map((entry, index) => (
        <li key={`${entry.period}-${entry.title}`}>
          <span className="timeline-dot" aria-hidden="true" />
          <span className="timeline-num">{String(index + 1).padStart(2, "0")}</span>
          <span className="timeline-period">{entry.period}</span>
          <h3>{entry.title}</h3>
          <p>{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}
