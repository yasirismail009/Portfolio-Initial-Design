"use client";
import { useEffect, useRef, useState } from "react";
import AgentConsole from "./AgentConsole";

const POINTS = [
  ["01", "Supervisor plans", "The goal is split into tasks and routed to specialist agents."],
  ["02", "Agents use real tools", "MCP and API calls stream into the log as they happen."],
  ["03", "You stay in control", "Consequential actions stop and wait for your approval. Try rejecting one."],
];

export default function AgentSection() {
  const ref = useRef(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStart(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec agent-sec" id="agent" ref={ref}>
      <div className="agent-glow" />
      <div className="wrap agent-grid">
        <div>
          <span className="eyebrow rv">/ live demo</span>
          <h2 className="title rv d1">Watch an agent <span className="grad-text">do the work.</span></h2>
          <p className="lead rv d2">The kind of multi-agent system I build, running right here. Pick a scenario, watch it think, then approve or reject its decision.</p>
          <div className="agent-points">
            {POINTS.map(([n, h, p], i) => (
              <div key={n} className={`agent-point rv d${i + 2}`}>
                <span>{n}</span>
                <div><h4>{h}</h4><p>{p}</p></div>
              </div>
            ))}
          </div>
        </div>
        <AgentConsole autoStart={start} />
      </div>
    </section>
  );
}
