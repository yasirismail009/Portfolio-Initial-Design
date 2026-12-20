"use client";

// Mirrors the "Core skills" section of the CV.
const SKILLS = [
  ["Agentic AI", "Agent orchestration (supervisor + specialist agents), the agent harness around the model: tool and function calling, MCP servers, memory, human-in-the-loop (propose → approve), guardrails, evals.", ["LangGraph", "MCP", "Memory", "Guardrails"], <><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="4" /></>],
  ["LLM engineering", "RAG pipelines, embeddings and vector search, evaluation pipelines to reduce hallucination, prompt engineering, fine-tuning and dataset cleaning, local and on-prem deployment.", ["RAG", "Evals", "Fine-tuning", "Embeddings"], <><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></>],
  ["Models, training & serving", "Open and hosted models: fine-tuned on domain data, served on vLLM and Ollama when the data is confidential, plus detection models for drone imagery.", ["Qwen", "Llama", "Mistral", "DeepSeek", "OpenAI", "Azure OpenAI", "Hugging Face", "vLLM", "Ollama", "Fine-tuning", "Computer vision"], <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 9h6v6H9z" /><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" /></>],
  ["Backend & data", "APIs, workers and event streams that agents depend on.", ["Python", "FastAPI", "Django", "Node.js", "Celery", "Redis", "Kafka", "PostgreSQL", "MongoDB", "Pinecone", "FAISS"], <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>],
  ["Frontend & cloud", "Interfaces non-technical users can drive agents from, deployed on containers and GPU servers.", ["TypeScript", "React", "Next.js", "Tailwind", "MUI", "Docker", "Kubernetes", "Azure", "AWS", "CI/CD", "GPU servers"], <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 20h8M7 9l3 2-3 2M12 13h4" /></>],
  ["Forward deployed", "Requirements discovery, solution architecture, POC → MVP → production, stakeholder demos, mentoring client and internal teams.", ["Discovery", "Architecture", "POC → MVP", "Mentoring"], <><path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z" /></>],
];

export default function SkillsSection() {
  const move = (e) => {
    const el = e.currentTarget, b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    el.style.setProperty("--mx", x * 100 + "%");
    el.style.setProperty("--my", y * 100 + "%");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      el.style.transform = `rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`;
  };
  const leave = (e) => { e.currentTarget.style.transform = ""; };

  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <span className="eyebrow rv">/ core skills</span>
        <h2 className="title rv d1">From model to <span className="grad-text">monitored production.</span></h2>
        <div className="caps">
          {SKILLS.map(([t, d, stack, icon], i) => (
            <div key={t} className={`cap glass rv d${(i % 3) + 1}`} onMouseMove={move} onMouseLeave={leave}>
              <div className="ico"><svg viewBox="0 0 24 24">{icon}</svg></div>
              <h4>{t}</h4>
              <p>{d}</p>
              <div className="stk">{stack.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
