import { ImageResponse } from "next/og";

export const alt = "Jehan B | AI/ML Engineer & Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 18%, rgba(124, 58, 237, 0.35), transparent 42%), radial-gradient(circle at 18% 20%, rgba(34, 211, 238, 0.22), transparent 40%), #050816",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background:
                "linear-gradient(135deg, #8b5cf6 0%, #38bdf8 50%, #22d3ee 100%)",
              color: "#020617",
              fontSize: "30px",
              fontWeight: 700,
            }}
          >
            JB
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(103, 232, 249, 0.35)",
              background: "rgba(103, 232, 249, 0.08)",
              color: "#cffafe",
              fontSize: "18px",
              letterSpacing: "4px",
              textTransform: "uppercase",
            }}
          >
            AI / ML • Full Stack Systems
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "92px",
              fontWeight: 700,
              letterSpacing: "-3px",
              lineHeight: 1.05,
            }}
          >
            Jehan B
          </div>
          <div
            style={{
              marginTop: "18px",
              fontSize: "40px",
              fontWeight: 600,
              color: "#e2e8f0",
            }}
          >
            AI/ML Engineer &amp; Full Stack Developer
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: "26px",
              lineHeight: 1.5,
              color: "#94a3b8",
              maxWidth: "940px",
            }}
          >
            AI tools, web apps and automation by Jehan B.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: "999px",
              border: "1px solid rgba(110, 231, 183, 0.35)",
              background: "rgba(110, 231, 183, 0.1)",
              color: "#d1fae5",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            Available for freelance projects and internships
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
