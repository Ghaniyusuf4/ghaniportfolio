import { ImageResponse } from "next/og";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

// Per-case-study social-preview cards (shared /work/<slug> links).
export const alt = "Case study — Ghani Yusuf";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pre-generate one card per case study at build time (mirrors the page route).
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

// Per-study accent (approximate the site's per-study hue in hex for the OG renderer).
const ACCENT: Record<string, string> = {
  cortex: "#34d3e0",
  "se-copilot": "#34e0a8",
  salesforce: "#6aa6ff",
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const accent = ACCENT[slug] ?? "#34d3e0";

  const name = study?.name ?? "Ghani Yusuf";
  const kicker = study?.kicker ?? "AI Solutions Architect & Builder";
  const tagline = study?.tagline ?? "Most people in AI advise. I build.";
  const status = study?.status ?? "";
  const stack = (study?.stack ?? []).slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0e13",
          padding: "70px 76px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -160,
            width: 720,
            height: 720,
            borderRadius: "50%",
            display: "flex",
            background: `radial-gradient(circle, ${accent}33, rgba(10,14,19,0) 60%)`,
          }}
        />

        {/* top: case-study label + status */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 8, height: 34, background: accent, display: "flex" }} />
            <div style={{ fontSize: 24, letterSpacing: 5, color: accent, fontWeight: 600 }}>
              CASE STUDY
            </div>
          </div>
          {status ? (
            <div
              style={{
                display: "flex",
                fontSize: 22,
                color: accent,
                padding: "9px 20px",
                border: `1px solid ${accent}66`,
                borderRadius: 999,
              }}
            >
              {status}
            </div>
          ) : (
            <div style={{ display: "flex" }} />
          )}
        </div>

        {/* middle: name + kicker + tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, color: "#ffffff", lineHeight: 1 }}>
            {name}
          </div>
          <div style={{ display: "flex", fontSize: 38, color: accent, marginTop: 16 }}>{kicker}</div>
          <div style={{ display: "flex", fontSize: 28, color: "#9aa7b2", marginTop: 22, maxWidth: 980, lineHeight: 1.35 }}>
            {tagline}
          </div>
        </div>

        {/* bottom: stack chips + attribution */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {stack.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  fontSize: 22,
                  color: "#cdd6df",
                  padding: "9px 18px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  borderRadius: 999,
                }}
              >
                {s}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#5b6b77" }}>Ghani Yusuf</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
