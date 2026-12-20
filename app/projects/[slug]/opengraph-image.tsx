import { ImageResponse } from "next/og";
import { conceptProjectNotice, getProjectBySlug, projectStatusMeta, publishedProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const alt = "OneShift Agency project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const name = project?.name ?? "Project";
  const status = project ? projectStatusMeta[project.status].longLabel : "OneShift Agency";
  const category = project ? `${project.industry} · ${project.solutionType}` : site.tagline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#F5F4F2",
          padding: "68px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                backgroundColor: "#141416",
                border: "1px solid rgba(245,244,242,0.2)",
                fontSize: 34,
                fontWeight: 800,
              }}
            >
              <span>O</span>
              <span style={{ color: "#FF6B35" }}>.</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 19, fontWeight: 700, letterSpacing: 4 }}>ONESHIFT</span>
              <span style={{ fontSize: 10, letterSpacing: 6, color: "#FF6B35" }}>AGENCY</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 16px",
              border: "1px solid rgba(255,107,53,0.5)",
              backgroundColor: "rgba(255,107,53,0.1)",
              color: "#FFD7C8",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            {status}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 2, color: "#9F9D99", textTransform: "uppercase" }}>
            {category}
          </div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2, maxWidth: 980 }}>
            {name}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#C9C7C2", maxWidth: 900 }}>
            {project?.shortDescription ?? conceptProjectNotice}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245,244,242,0.16)",
            paddingTop: 22,
            fontSize: 18,
            color: "#A8A7A3",
          }}
        >
          <span>Find the problem. Build the solution.</span>
          <span>Kampala, Uganda</span>
        </div>
      </div>
    ),
    size,
  );
}

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}
