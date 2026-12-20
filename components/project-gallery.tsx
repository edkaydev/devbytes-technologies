import Image from "next/image";
import ConceptDiagram from "@/components/concept-diagram";
import ConceptMockup from "@/components/concept-mockup";
import type { Project } from "@/lib/projects";

export default function ProjectGallery({ project }: { project: Project }) {
  if (project.gallery.length === 0) return null;

  return (
    <div className="case-gallery">
      {project.gallery.map((item, index) => (
        <figure className="case-gallery-item" key={`${item.type}-${index}`}>
          <div className={`case-gallery-media case-gallery-media-${item.type}`}>
            {item.type === "image" ? (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 46vw"
                className="media-img"
              />
            ) : item.type === "mockup" ? (
              <ConceptMockup id={item.mock} />
            ) : (
              <ConceptDiagram project={project} />
            )}
          </div>
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
