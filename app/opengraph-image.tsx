import { ImageResponse } from "next/og";

export const alt = "Qraftt — Free QR Code Generator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#fbfaf6",
          color: "#073f33",
          display: "flex",
          gap: 64,
          height: "100%",
          justifyContent: "center",
          padding: 80,
          width: "100%",
        }}
      >
        <svg height="260" viewBox="0 0 48 48" width="260">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4">
            <path d="M4 18V8a4 4 0 0 1 4-4h10" />
            <path d="M30 4h10a4 4 0 0 1 4 4v10" />
            <path d="M44 30v10a4 4 0 0 1-4 4H30" stroke="#63c7a0" />
            <path d="M18 44H8a4 4 0 0 1-4-4V30" stroke="#63c7a0" />
          </g>
          <rect fill="#073f33" height="9" rx="2" width="9" x="13" y="13" />
          <rect fill="#073f33" height="9" rx="2" width="9" x="27" y="13" />
          <rect fill="#63c7a0" height="9" rx="2" width="9" x="13" y="27" />
          <rect fill="#63c7a0" height="9" rx="2" width="9" x="27" y="27" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1 }}>Qraftt</div>
          <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.15, marginTop: 24 }}>
            Free QR Code Generator
          </div>
          <div style={{ color: "#3f6b60", fontSize: 32, lineHeight: 1.3, marginTop: 24 }}>
            30 QR types · Logo &amp; custom design · PNG, SVG, PDF, EPS · No signup
          </div>
        </div>
      </div>
    ),
    size,
  );
}
