"use client";
import { useEffect, useRef, useState } from "react";

const STAGES = [
  {
    t: "Discovery", d: "Inside the client's organisation", h: "Find the real problem",
    p: "Requirements discovery with the people who will use it. I map the workflow, the data and its sensitivity, and where an agent actually saves time.",
    term: [["c", "# discovery"], ["p", "\nusers"], ["", ": auditors, 10–40 seats\n"], ["p", "data"], ["", ": confidential → must stay on-prem\n"], ["p", "done_when"], ["", ": reviewer signs off every finding"]],
    flow: ["interviews", "workflow map", "data audit"],
  },
  {
    t: "Architecture", d: "Supervisor + specialist agents", h: "Design the agent graph",
    p: "A LangGraph supervisor routes tasks to specialist sub-agents with scoped tools, memory and a propose → approve step for anything consequential.",
    term: [["c", "# graph"], ["", "\nintake → research → plan → "], ["y", "approve"], ["", " → report\n"], ["g", "✓"], ["", " memory: learns from reviewer feedback"]],
    flow: ["langgraph", "mcp", "memory"],
  },
  {
    t: "Proof of concept", d: "Validated on dummy data first", h: "Prove it before scaling",
    p: "A working POC on safe data, demoed to stakeholders. RAG over their own PDFs, Excel and Word files, with citation-backed answers.",
    term: [["c", "# poc"], ["", "\n"], ["p", "rag"], ["", ".ingest(pdf, xlsx, docx)   "], ["g", "ok"], ["", "\n"], ["p", "answers"], ["", " with citations          "], ["g", "ok"], ["", "\nstakeholder demo          "], ["g", "approved"]],
    flow: ["rag", "embeddings", "faiss / pinecone"],
  },
  {
    t: "Guardrails & evals", d: "Measured, not guessed", h: "Reduce hallucination",
    p: "Evaluation pipelines, guardrails and human-in-the-loop approvals. Fine-tuning and dataset cleaning where the domain needs it.",
    term: [["c", "# eval suite"], ["", "\ngrounded answers   "], ["g", "pass"], ["", "\ncitations present  "], ["g", "pass"], ["", "\n"], ["y", "⚠ propose → approve"], ["", " on every action"]],
    flow: ["evals", "guardrails", "fine-tuning"],
  },
  {
    t: "Production", d: "Monitored, on-prem or cloud", h: "Ship and monitor",
    p: "Deployed where the data allows: self-hosted Ollama / vLLM on a sized GPU server, or Azure and AWS. Then monitored and handed over with the team mentored.",
    term: [["c", "# deploy"], ["", "\nmodel   qwen ~27B · ollama\nhost    on-prem gpu server\negress  "], ["g", "none"], ["", "\n"], ["g", "✓ live · monitored"]],
    flow: ["ollama", "vllm", "docker", "azure / aws"],
  },
];

export default function ProcessSection() {
  const sec = useRef(null);
  const [progress, setProgress] = useState(0);
  const active = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));

  useEffect(() => {
    const on = () => {
      const el = sec.current; if (!el) return;
      const r = el.getBoundingClientRect(), span = el.offsetHeight - innerHeight;
      setProgress(Math.max(0, Math.min(0.9999, -r.top / span)));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const jump = (i) => {
    const el = sec.current, span = el.offsetHeight - innerHeight;
    scrollTo({ top: el.offsetTop + (span * (i + 0.5)) / STAGES.length, behavior: "smooth" });
  };

  return (
    <section className="pipeline" id="process" ref={sec}>
      <div className="sticky">
        <div className="wrap pipe-grid">
          <div>
            <span className="eyebrow">/ forward deployed</span>
            <h2 className="title">From discovery to <span className="grad-text">monitored production.</span></h2>
            <p className="lead">Scroll through it, or click a stage.</p>
            <div className="stages">
              <div className="rail"><i style={{ height: progress * 100 + "%" }} /></div>
              {STAGES.map((s, i) => (
                <button key={s.t} className={`stage ${i <= active ? "on" : ""}`} onClick={() => jump(i)}>
                  <span className="num">0{i + 1}</span>
                  <span><h4>{s.t}</h4><p>{s.d}</p></span>
                </button>
              ))}
            </div>
          </div>
          <div className="stage-view glass">
            {STAGES.map((s, i) => (
              <div key={s.t} className={`scene ${i === active ? "on" : ""}`}>
                <span className="eyebrow">stage 0{i + 1}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                <div className="term">
                  {s.term.map(([c, txt], j) => <span key={j} className={c}>{txt}</span>)}
                  {"\n"}<span className="cursor" />
                </div>
                <div className="mini-flow">{s.flow.map((f) => <span key={f}>{f}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
