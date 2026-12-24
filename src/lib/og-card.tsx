import { ImageResponse } from "next/og";

/*
 * Shared design of the social cards. Image rendering cannot read CSS variables,
 * so the colours repeat the tokens in `globals.css`.
 */

export const ogSize = { width: 1200, height: 630 };

const background = "#040506";
const foreground = "#e6ebe8";
const muted = "#8d9893";
const primary = "#3ee6d0";

interface OgCardProps {
  /** Small line at the top, next to the dot. */
  label: string;
  title: string;
  subtitle: string;
  tags: readonly string[];
  /** Hex colour. */
  accent?: string;
}

export function renderOgCard({ label, title, subtitle, tags, accent = primary }: OgCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: background,
          backgroundImage: `radial-gradient(circle at 88% 45%, ${accent}66, ${accent}00 58%)`,
          color: foreground,
        }}
      >
        {/* Orbits, echoing the hero */}
        {[300, 480, 680].map((d) => (
          <div
            key={d}
            style={{
              position: "absolute",
              left: 1056 - d / 2,
              top: 284 - d / 2,
              width: d,
              height: d,
              borderRadius: d,
              border: `2px solid ${accent}40`,
            }}
          />
        ))}
        <div style={{ position: "absolute", left: 1020, top: 248, width: 72, height: 72, borderRadius: 72, backgroundColor: accent }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: muted }}>
            <div style={{ width: 14, height: 14, borderRadius: 14, backgroundColor: accent }} />
            {label}
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
            <div style={{ fontSize: 116, lineHeight: 1, letterSpacing: -5 }}>{title}</div>
            <div style={{ fontSize: 42, marginTop: 28, letterSpacing: -1, color: accent }}>{subtitle}</div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 26 }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{ padding: "10px 20px", borderRadius: 6, border: "1px solid rgba(230,235,232,0.24)", backgroundColor: background }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    ogSize
  );
}
