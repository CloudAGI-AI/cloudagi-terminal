import { ImageResponse } from "next/og";

export const alt = "CloudAGI: we do the AI work, and you pay for each finished unit of it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0a0a",
        color: "#e8e8e8",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36 }}>
        <div style={{ width: 26, height: 26, background: "#00d184", transform: "rotate(45deg)" }} />
        <div style={{ display: "flex" }}>cloudagi</div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 76,
          fontWeight: 600,
          lineHeight: 1.06,
          letterSpacing: -2,
          maxWidth: 1000,
        }}
      >
        We do the AI work. You pay for each finished unit of it.
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#a2a8a5" }}>
        AI services from India. Agents build and check; people decide.
      </div>
    </div>,
    size,
  );
}
