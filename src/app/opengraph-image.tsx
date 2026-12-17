import { ImageResponse } from "next/og";

export const alt = "SE GrowthX: AI agents and custom software for US businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social preview for every page that doesn't set its own image.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#1F2937",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#F36E2E" }}>
          SE GrowthX
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>
          AI agents and custom software that actually ship.
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 30, color: "#D1D5DB" }}>
          Chatbots, automation and SaaS for US businesses. You own the code.
        </div>
      </div>
    ),
    { ...size }
  );
}
