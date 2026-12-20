import Image from "next/image";
import ConceptMockup from "@/components/concept-mockup";
import type { ProjectVisual as ProjectVisualType } from "@/lib/projects";

export default function ProjectVisual({
  visual,
  priority = false,
  sizes = "(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: {
  visual: ProjectVisualType;
  priority?: boolean;
  sizes?: string;
}) {
  if (visual.type === "image") {
    return (
      <div className="project-visual project-visual-image">
        <Image src={visual.src} alt={visual.alt} fill priority={priority} sizes={sizes} className="media-img" />
      </div>
    );
  }

  return (
    <div className="project-visual project-visual-mock" role="img" aria-label={visual.label}>
      <ConceptMockup id={visual.mock} />
    </div>
  );
}
