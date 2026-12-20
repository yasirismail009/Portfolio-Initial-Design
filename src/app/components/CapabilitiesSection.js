"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../data/profile";

/* ---------- visuals ---------- */

function useTick(ms, n) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [ms, n]);
  return i;
}

function OrchestrationViz() {
  const AG = ["Research", "Planner", "Tools", "Reporter"];
  const on = useTick(900, AG.length);
  const xs = [60, 175, 290, 405];
  return (
    <svg viewBox="0 0 465 260" className="cap-svg" aria-label="Supervisor routing tasks to specialist agents">
      {xs.map((x, i) => (
        <path key={i} d={`M232 62 C232 130 ${x} 120 ${x} 180`} className={`cv-line ${i === on ? "on" : ""}`} />
      ))}
      <g className="cv-node hot"><rect x="162" y="22" width="140" height="44" rx="12" /><text x="232" y="49">Supervisor</text></g>
      {AG.map((a, i) => (
        <g key={a} className={`cv-node ${i === on ? "on" : ""}`}>
          <rect x={xs[i] - 50} y="180" width="100" height="40" rx="10" /><text x={xs[i]} y="205">{a}</text>
        </g>
      ))}
      <text x="232" y="250" className="cv-cap">routing · task planning · context · memory · tool execution</text>
    </svg>
  );
}

const LOOP = [
  ["Context", "Assemble the prompt: task, retrieved docs, memory"],
  ["Model", "LLM decides the next step"],
  ["Tool call", "Typed call through an MCP server or API"],
  ["Guardrails", "Validate output, scope and permissions"],
  ["Approve", "Human signs off anything consequential"],
  ["Memory", "Store results and feedback for next time"],
  ["Evals", "Score runs to catch regressions and hallucination"],
];
function HarnessViz() {
  const on = useTick(1100, LOOP.length);
  const R = 96, cx = 130, cy = 125;
  return (
    <div className="harness">
      <svg viewBox="0 0 260 250" className="cap-svg">
        <circle cx={cx} cy={cy} r={R} className="cv-ring" />
        {LOOP.map(([n], i) => {
          const a = (i / LOOP.length) * Math.PI * 2 - Math.PI / 2;
          const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
          return (
            <g key={n} className={`cv-dot ${i === on ? "on" : ""}`}>
              <circle cx={x} cy={y} r={i === on ? 9 : 6} />
              <text x={x} y={y + (y > cy ? 24 : -15)}>{n}</text>
            </g>
          );
        })}
        <text x={cx} y={cy - 4} className="cv-center">agent</text>
        <text x={cx} y={cy + 14} className="cv-center sub">harness loop</text>
      </svg>
      <AnimatePresence mode="wait">
        <motion.p key={on} className="harness-now" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
          <b>{String(on + 1).padStart(2, "0")} · {LOOP[on][0]}</b>{LOOP[on][1]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function ServingViz() {
  return (
    <div className="serve">
      <div className="serve-q">
        {["auditor 1", "auditor 2", "auditor 3", "agent run", "batch job"].map((r, i) => (
          <span key={r} style={{ animationDelay: `${i * 0.35}s` }}>{r}</span>
        ))}
      </div>
      <div className="serve-mid">
        <div className="serve-box">
          <b>vLLM · Ollama</b>
          <small>continuous batching · OpenAI-compatible API</small>
          <div className="serve-model">Qwen ~27B</div>
        </div>
      </div>
      <div className="serve-gpu">
        <small>on-prem GPU server</small>
        <div className="gpu-bars">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ animationDelay: `${(i * 0.23) % 1.4}s` }} />)}</div>
        <small>sized for 10–40 users · no external AI APIs</small>
      </div>
    </div>
  );
}

const TRAIN = ["Collect domain docs", "Clean & dedupe", "Build instruction set", "Domain fine-tune", "Evaluate vs baseline", "Serve via vLLM / Ollama"];
function TrainingViz() {
  const on = useTick(1000, TRAIN.length + 2);
  return (
    <ol className="train">
      {TRAIN.map((s, i) => (
        <li key={s} className={i < on ? "done" : i === on ? "run" : ""}>
          <span className="train-n">{i < on ? "✓" : String(i + 1).padStart(2, "0")}</span>
          <span className="train-s">{s}</span>
          <span className="train-bar"><i /></span>
        </li>
      ))}
      <li className="train-note">For compliance automation and enterprise QA</li>
    </ol>
  );
}

const DETS = [
  { x: 12, y: 22, w: 9, h: 14, t: "weed" }, { x: 34, y: 58, w: 8, h: 12, t: "off-type" }, { x: 52, y: 18, w: 10, h: 13, t: "weed" },
  { x: 70, y: 48, w: 9, h: 15, t: "insect" }, { x: 84, y: 16, w: 8, h: 12, t: "off-type" }, { x: 22, y: 70, w: 9, h: 13, t: "weed" },
  { x: 60, y: 74, w: 10, h: 12, t: "gap" },
];
function VisionViz() {
  const n = useTick(650, DETS.length + 4);
  return (
    <div className="vision">
      <div className="field">
        <div className="rows" />
        <div className="scan" />
        {DETS.slice(0, Math.min(n, DETS.length)).map((d, i) => (
          <motion.div key={i} className={`det ${d.t}`} initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }}
            style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%` }}>
            <span>{d.t}</span>
          </motion.div>
        ))}
        <div className="field-hud">orthomosaic · tile 14/120 · detections {Math.min(n, DETS.length)}</div>
      </div>
      <div className="vflow">
        {["Drone flight ~1,000 imgs", "Orthomosaic (ODM)", "FastAPI /detect/", "Celery + Redis GPU workers", "SkySight reports"].map((s) => <span key={s}>{s}</span>)}
      </div>
    </div>
  );
}

/* ---------- content ---------- */

const CAPS = [
  {
    id: "orch", tab: "Agentic orchestration", title: "Supervisor agents that coordinate specialists",
    body: "I build the orchestration layer: a LangGraph supervisor plans the work and routes each task to a specialist sub-agent, with shared context, memory and tool execution across the whole deployment.",
    points: ["Agent Supervisor Platform: routing, planning, context, memory, tool execution", "Used for anomaly detection in LMNTRIX XDR and for audit intelligence", "Kampalo's agents plan, generate and optimise multi-channel campaigns"],
    tags: ["LangGraph", "Multi-agent", "Supervisor pattern", "LangChain"], Viz: OrchestrationViz,
  },
  {
    id: "harness", tab: "Agent harness", title: "The runtime that makes agents safe to ship",
    body: "The model is one step. The harness around it does the rest: assembling context, typed tool calls through MCP, guardrails, human approval, memory, and evals that catch regressions before users do.",
    points: ["Kampalo MCP server: Google Ads, Meta, GA4, Search Console, Shopify, TikTok, WordPress", "Propose → approve before anything goes live", "Feedback-driven memory; evaluation pipelines that reduced hallucination"],
    tags: ["MCP", "Tool calling", "Guardrails", "Human-in-the-loop", "Evals"], Viz: HarnessViz,
  },
  {
    id: "serve", tab: "LLM serving · vLLM", title: "Self-hosted LLMs for confidential data",
    body: "When data can't leave the building, I run the model inside it. I deploy open models on Ollama and vLLM behind the client's firewall, size the GPU server, and expose an API the agents can call.",
    points: ["Audit agent: Ollama → Qwen ~27B, no external AI APIs", "Validated on dummy data, then on-prem server sized for 10–40 users", "Local LLM infrastructure (Ollama, vLLM) at LMNTRIX"],
    tags: ["vLLM", "Ollama", "Qwen", "Llama", "Mistral", "DeepSeek", "GPU servers"], Viz: ServingViz,
  },
  {
    id: "train", tab: "Model training", title: "Fine-tuning models on domain data",
    body: "I build LLM training pipelines end to end: collect and clean the dataset, fine-tune on the domain, evaluate against the base model, then serve it where the agents run.",
    points: ["Dataset cleaning and domain fine-tuning for compliance automation and enterprise QA", "Hugging Face Transformers and Inference Endpoints", "Evaluated before it replaces anything in production"],
    tags: ["Fine-tuning", "Dataset cleaning", "Hugging Face", "Evals"], Viz: TrainingViz,
  },
  {
    id: "vision", tab: "Computer vision · TerraSkyAI", title: "Drone imagery to field decisions",
    body: "For TerraSkyAI's SkySight precision-agriculture platform I led the re-architecture and built the ML pipeline: training and serving detection models on drone imagery, on an on-prem GPU server linked to an Azure-hosted app.",
    points: ["~1,000 images a flight, 200+ flights, 50+ fields: ~66,800 acre-scans a season", "Job flow: Django → FastAPI /detect/ → Celery/Redis GPU workers → callbacks", "SkySight covers plant stand count, weed & insect, off-type detection and yield estimation"],
    tags: ["Computer vision", "Detection models", "Orthomosaics", "FastAPI", "Celery", "Azure"], Viz: VisionViz,
    link: [profile.terrasky, "terraskyai.com ↗"],
  },
];

export default function CapabilitiesSection() {
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (manual || !inView) return;
    const t = setInterval(() => setI((x) => (x + 1) % CAPS.length), 9000);
    return () => clearInterval(t);
  }, [manual, inView]);

  const c = CAPS[i];
  const pick = (k) => { setI(k); setManual(true); };

  return (
    <section className="sec" id="capabilities" ref={ref}>
      <div className="wrap">
        <span className="eyebrow rv">/ capabilities</span>
        <h2 className="title rv d1">The full stack of <span className="grad-text">applied AI.</span></h2>
        <p className="lead rv d2">From orchestrating agents to serving and training the models underneath them. Pick a layer.</p>

        <div className="cap-tabs rv d2" role="tablist">
          {CAPS.map((x, k) => (
            <button key={x.id} role="tab" aria-selected={k === i} className={`cap-tab ${k === i ? "on" : ""}`} onClick={() => pick(k)}>
              <span>{String(k + 1).padStart(2, "0")}</span>{x.tab}
              {k === i && !manual && inView && <i className="cap-timer" />}
            </button>
          ))}
        </div>

        <div className="cap-panel glass rv d3">
          <AnimatePresence mode="wait">
            <motion.div key={c.id} className="cap-grid" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <div className="cap-copy">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="stk">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
                {c.link && <a className="btn btn-ghost magnetic" style={{ marginTop: 18 }} href={c.link[0]} target="_blank" rel="noopener noreferrer">{c.link[1]}</a>}
              </div>
              <div className="cap-viz"><c.Viz /></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
