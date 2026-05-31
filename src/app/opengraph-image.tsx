import { ImageResponse } from "next/og";

// Branded social-preview card for the site root (LinkedIn / X / Slack unfurls).
export const alt = "Ghani Yusuf — AI Solutions Architect & Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEAL = "#34d3e0";
const ORANGE = "#ff8a4c";
const CHIPS = ["Cortex", "Multi-Agent RAG", "LLM Orchestration", "Workflow Automation"];

export default function Image() {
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
        {/* ambient teal glow */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -160,
            width: 720,
            height: 720,
            borderRadius: "50%",
            display: "flex",
            background: `radial-gradient(circle, rgba(52,211,224,0.20), rgba(10,14,19,0) 60%)`,
          }}
        />
        {/* watermark monogram */}
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: -120,
            fontSize: 460,
            fontWeight: 800,
            color: "rgba(255,255,255,0.03)",
            display: "flex",
          }}
        >
          GY
        </div>

        {/* top label */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 8, height: 38, background: ORANGE, display: "flex" }} />
          <div style={{ fontSize: 26, letterSpacing: 5, color: ORANGE, fontWeight: 600 }}>
            AI SOLUTIONS ARCHITECT &amp; BUILDER
          </div>
        </div>

        {/* name + tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 122, fontWeight: 800, lineHeight: 1 }}>
            <span style={{ color: "#ffffff" }}>Ghani&nbsp;</span>
            <span style={{ color: TEAL }}>Yusuf</span>
          </div>
          <div style={{ display: "flex", fontSize: 48, color: TEAL, fontStyle: "italic", marginTop: 18 }}>
            Most people in AI advise. I build.
          </div>
          <div style={{ display: "flex", fontSize: 29, color: "#9aa7b2", marginTop: 22, maxWidth: 960, lineHeight: 1.35 }}>
            5 production AI systems shipped in ~4 weeks — Cortex, now used daily across Support,
            Sales, Marketing &amp; Product at Singular.
          </div>
        </div>

        {/* chips + footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 14 }}>
            {CHIPS.map((c) => (
              <div
                key={c}
                style={{
                  display: "flex",
                  fontSize: 24,
                  color: "#cdd6df",
                  padding: "10px 22px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  borderRadius: 999,
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
