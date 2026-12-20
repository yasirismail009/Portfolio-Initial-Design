import { ImageResponse } from "next/og";
import { profile } from "./data/profile";

export const alt = `${profile.name} — Forward Deployed & Applied AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const tags = ["LangGraph", "MCP", "RAG", "Ollama · vLLM", "Next.js"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", background: "linear-gradient(135deg, #0b0d12 0%, #11141b 60%, #16203a 100%)", color: "#e6e8ec" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: "#8b93a1" }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, border: "3px solid #5b8def", display: "flex", alignItems: "center", justifyContent: "center", color: "#eef2fb", fontWeight: 800, fontSize: 24 }}>MY</div>
          {profile.location} · Open to remote work
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#9db8f3", marginTop: 16 }}>Forward Deployed &amp; Applied AI Engineer</div>
          <div style={{ fontSize: 28, color: "#8b93a1", marginTop: 18 }}>7+ years · production agentic AI systems</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {tags.map((t) => (
            <div key={t} style={{ display: "flex", fontSize: 24, padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,.15)", color: "#c7d2e6" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
