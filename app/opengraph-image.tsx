import { ImageResponse } from "next/og";

export const alt = "OneShift Agency — Find the problem. Build the solution.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              backgroundColor: "#141416",
              border: "1px solid rgba(245,244,242,0.2)",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            <span>O</span>
            <span style={{ color: "#FF6B35" }}>.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 4 }}>ONESHIFT</span>
            <span style={{ fontSize: 12, letterSpacing: 6, color: "#FF6B35" }}>AGENCY</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>
            Find the problem.
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3, gap: 18 }}>
            <span>Build the</span>
            <span style={{ color: "#FF6B35" }}>solution.</span>
          </div>
          <div style={{ display: "flex", fontSize: 25, color: "#C9C7C2", marginTop: 22 }}>
            Business Growth · Business Systems · AI &amp; Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245,244,242,0.16)",
            paddingTop: 24,
            fontSize: 19,
            color: "#A8A7A3",
          }}
        >
          <span>Business Solutions Agency</span>
          <span>Kampala, Uganda</span>
        </div>
      </div>
    ),
    size,
  );
}
