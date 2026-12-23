import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Typography-only social card, generated at build time. */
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
          padding: "72px",
          background: "radial-gradient(ellipse 80% 60% at 30% 0%, rgba(34,211,238,0.22), #050505 65%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              border: "2px solid rgba(34,211,238,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#22d3ee",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {siteConfig.shortName}
          </div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#5eead4", textTransform: "uppercase" }}>
            {siteConfig.role}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 74, fontWeight: 700, lineHeight: 1.05, marginTop: 20, letterSpacing: -2 }}>
            <span>Building&nbsp;</span>
            <span style={{ color: "#22d3ee" }}>Digital Experiences&nbsp;</span>
            <span>That Make an&nbsp;</span>
            <span style={{ color: "#2dd4bf" }}>Impact.</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#a1a1aa" }}>
          {["React.js", "Next.js", "Node.js", "TypeScript", "React Native"].map((tech) => (
            <div key={tech} style={{ display: "flex", padding: "8px 18px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.14)" }}>
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
