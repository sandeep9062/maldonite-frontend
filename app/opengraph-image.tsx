import { ImageResponse } from "next/og";

export const alt =
  "Maldonite — websites, web apps, SaaS products, and AI-powered software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#F7F4ED",
        color: "#0E0C09",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "58px 72px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            display: "flex",
            width: 12,
            height: 54,
            borderRadius: 8,
            background: "#D6A549",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>
            Maldonite
          </div>
          <div
            style={{
              marginTop: 2,
              fontSize: 13,
              letterSpacing: 3.2,
              color: "#5A544B",
            }}
          >
            SHAPING DIGITAL GOLD
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 950 }}>
        <div
          style={{
            color: "#5A544B",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          Software studio · Product partner
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 70,
            lineHeight: 1.02,
            letterSpacing: -3,
            fontWeight: 700,
          }}
        >
          Digital products built for what’s next.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #E8E2D4",
          paddingTop: 18,
          color: "#5A544B",
          fontSize: 17,
          letterSpacing: 0.5,
        }}
      >
        Websites · Web apps · SaaS · AI-powered software
      </div>
    </div>,
    size,
  );
}
