import type { Project } from "@/lib/projects";

export default function ProjectTimeline({ project }: { project: Project }) {
  if (project.timeline.length === 0) {
    return (
      <div className="case-notice">
        <span className="note-mark" aria-hidden="true" />
        <p>
          No engagement timeline is published for this concept. Timelines are added only for real engagements from
          verified records.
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
