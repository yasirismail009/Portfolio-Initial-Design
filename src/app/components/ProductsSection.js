"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";

const KAMPALO_AGENTS = [
  ["Planner agent", "planning campaigns"],
  ["Content agent", "writing text, AI images, video"],
  ["Publisher agent", "posting to LinkedIn, X, Facebook, Reddit"],
  ["Ads agent", "creating ads, tracking results"],
  ["Agent memory", "learning from engagement"],
];
const MCP_TOOLS = ["Google Ads", "Meta", "GA4", "Search Console", "Shopify", "TikTok", "WordPress"];

const AUDIT_STEPS = [
  "Evidence check",
  "Audit procedure review",
  "Compliance validation",
  "Statistical sampling + sample-size rationale",
  "Worksheet review",
  "Final-return review",
];

export default function ProductsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tool, setTool] = useState(null);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % KAMPALO_AGENTS.length), 1700);
    return () => clearInterval(t);
  }, [paused]);
  useEffect(() => () => clearInterval(timer.current), []);

  const runAudit = () => {
    if (running) return;
    setRunning(true);
    setStep(-1);
    let i = -1;
    timer.current = setInterval(() => {
      i++;
      setStep(i);
      if (i >= AUDIT_STEPS.length - 1) { clearInterval(timer.current); setRunning(false); }
    }, 650);
  };
  const done = step >= AUDIT_STEPS.length - 1;

  return (
    <section className="sec" id="products">
      <div className="wrap">
        <span className="eyebrow rv">/ flagship systems</span>
        <h2 className="title rv d1">Agents in <span className="grad-text">production.</span></h2>
        <p className="lead rv d2">Two systems I designed and shipped end to end. Both keep a human in the loop.</p>
        <div className="prod-grid">
          <div className="prod glass rv d1">
            <span className="badge">AI MARKETING COMPANION · BUILT AT LMNTRIX</span>
            <h3>Kampalo</h3>
            <p>Ads, analytics, SEO and CRM data in one workspace, with agents that plan, generate and optimise multi-channel campaigns. Nothing goes live without a propose → approve step.</p>
            <div className="roster" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              {KAMPALO_AGENTS.map(([name, task], i) => (
                <div key={name} className={`agent-row ${i === active ? "on" : ""}`} onClick={() => setActive(i)}>
                  <i />{name}<span>{i === active ? task + "…" : "idle"}</span>
                </div>
              ))}
            </div>
            <div className="mcp">
              <span className="mcp-lbl">Kampalo MCP server · tools across</span>
              <div className="mcp-tools">
                {MCP_TOOLS.map((t) => (
                  <button key={t} className={`chip ${tool === t ? "on" : ""}`} onClick={() => setTool(tool === t ? null : t)}>{t}</button>
                ))}
              </div>
              <div className="mcp-out">
                {tool
                  ? <><span className="k">agent</span> ▸ mcp.{tool.toLowerCase().replace(/\s+/g, "_")}.read_metrics() <span className="g">200 ✓</span></>
                  : <span className="c">click a platform to see an outside agent call it via MCP</span>}
              </div>
            </div>
            <a className="btn btn-ghost magnetic" style={{ marginTop: 18 }} href={profile.kampalo} target="_blank" rel="noopener noreferrer">Visit kampalo.com ↗</a>
          </div>

          <div className="prod glass rv d2">
            <span className="badge">AUDIT QA AGENT · ENTERPRISE CLIENTS, KSA</span>
            <h3>Self-hosted audit agent</h3>
            <p>A multi-agent QA system running fully on-prem (Ollama → Qwen ~27B) behind the client&apos;s firewall, because the data is confidential. It learns from each auditor&apos;s feedback.</p>
            <div className="audit">
              <div className="fw">
                <span className="fw-lbl">🔒 client firewall</span>
                <div className="fw-row">
                  <span className="node">Audit docs</span><span className={`pipe ${running ? "on" : ""}`} />
                  <span className="node hot">Qwen ~27B<small>via Ollama</small></span><span className={`pipe ${running ? "on" : ""}`} />
                  <span className="node">Auditor</span>
                </div>
                <span className="fw-x">✕ no external AI APIs</span>
              </div>
              <ul className="checks">
                {AUDIT_STEPS.map((s, i) => (
                  <li key={s} className={i <= step ? "ok" : i === step + 1 && running ? "run" : ""}>
                    <i>{i <= step ? "✓" : i === step + 1 && running ? "◌" : "○"}</i>{s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="toggle">
              <button className={`sw ${done ? "on" : ""}`} onClick={runAudit} aria-label="Run audit review" />
              <span>{running ? "Reviewing on-prem…" : done ? "Review complete · sent to auditor for sign-off" : "Run an audit review"}</span>
              <span className="health">10–40 users</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
