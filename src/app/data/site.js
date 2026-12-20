import { profile } from "./profile";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-initial-design.vercel.app").replace(/\/$/, "");
export const SITE_TITLE = `${profile.name} — Forward Deployed & Applied AI Engineer`;
export const SITE_DESCRIPTION =
  "Applied AI engineer with 7+ years in software engineering. I ship production agentic AI systems: LangGraph multi-agent supervisors, MCP servers, RAG over enterprise documents and self-hosted LLMs (Ollama, vLLM, Qwen). Open to remote work.";
export const KEYWORDS = [
  "Muhammad Yasir Ismail", "Applied AI Engineer", "Forward Deployed Engineer", "Agentic AI", "AI Engineer Pakistan",
  "LangGraph", "Agent orchestration", "Agent harness", "Multi-agent systems", "LLM fine-tuning", "Model training", "Computer vision", "TerraSkyAI", "MCP server", "Model Context Protocol", "RAG", "LLM engineer",
  "Self-hosted LLM", "Ollama", "vLLM", "Qwen", "FastAPI", "Next.js", "Kampalo", "Islamabad",
];
