import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0b0d12", color: "#eef2fb", fontSize: 76, fontWeight: 800, letterSpacing: -3, border: "8px solid #5b8def", borderRadius: 36 }}>
        MY
      </div>
    ),
    size
  );
}
