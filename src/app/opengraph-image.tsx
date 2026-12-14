import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(145deg, #e7f1f3 0%, #f7fbfc 45%, #d7ebe8 100%)",
          color: "#132226",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#1f6f6a",
          }}
        >
          Educational lab decode
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05 }}>{SITE_NAME}</div>
          <div style={{ fontSize: 36, lineHeight: 1.3, maxWidth: 900, color: "#3a555b" }}>
            {SITE_TAGLINE}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#3a555b" }}>
          explainmyblood.com · Not medical advice
        </div>
      </div>
    ),
    { ...size },
  );
}
