"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const NODES = {
  sup: { x: 200, y: 125, ic: "◆", lb: "Supervisor" },
  res: { x: 70, y: 50, ic: "⌕", lb: "Research" },
  pla: { x: 330, y: 50, ic: "⌘", lb: "Planner" },
  bui: { x: 70, y: 200, ic: "✦", lb: "Builder" },
  hum: { x: 330, y: 200, ic: "☺", lb: "Human" },
  rep: { x: 200, y: 228, ic: "▤", lb: "Reporter" },
};
const SPOKES = ["res", "pla", "bui", "hum", "rep"];
const edgePath = (k) => {
  const a = NODES.sup, b = NODES[k];
  const mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.15, my = (a.y + b.y) / 2 - (b.x - a.x) * 0.15;
  return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
};

const SCENARIOS = [
  {
    name: "Marketing agent (Kampalo)", title: "Demand-gen plan · ready", obj: "plan Q3 demand-gen for B2B SaaS",
    steps: [
      ["res", "t", "mcp ▸ ga4.run_report(90d) · ads.get_campaigns()", "o", "research ▸ 14 campaigns, 3 underperforming"],
      ["pla", "t", "planner ▸ scoring 3 budget scenarios", "o", "planner ▸ scenario B ranked highest"],
      ["bui", "t", "builder ▸ drafting 6 ad variants", "o", "builder ▸ brand-voice eval passed 6/6"],
      ["hum", "w", "Shift $4,000/mo from branded search → prospecting"],
      ["rep", "t", "reporter ▸ compiling plan + forecast", "o", "reporter ▸ report sent to #marketing"],
    ],
    bars: [["Campaigns analysed", 70, "14"], ["Ad variants", 60, "6"], ["Evals passed", 100, "6/6"], ["Approvals", 100, "1/1"]],
  },
  {
    name: "Audit QA (self-hosted)", title: "Audit review · ready", obj: "QA review of FY24 audit file, on-prem only",
    steps: [
      ["res", "t", "rag ▸ search(firm audit docs) · local index", "o", "research ▸ 42 workpapers retrieved"],
      ["pla", "t", "planner ▸ statistical sampling with sample-size rationale", "o", "planner ▸ sample of 60 selected"],
      ["bui", "t", "builder ▸ Qwen ~27B via Ollama reviewing worksheets", "o", "builder ▸ evidence checked, 0 external API calls"],
      ["hum", "w", "Flag 4 compliance gaps for auditor sign-off"],
      ["rep", "t", "reporter ▸ drafting final-return review", "o", "reporter ▸ feedback saved to agent memory"],
    ],
    bars: [["Workpapers", 80, "42"], ["Sample size", 60, "60"], ["Gaps flagged", 25, "4"], ["External APIs", 2, "0"]],
  },
  {
    name: "Docs Q&A (RAG)", title: "Answer drafted · ready", obj: "answer a 40-question security questionnaire",
    steps: [
      ["res", "t", "rag ▸ search(contracts.pdf, ledgers.xlsx, policy.docx)", "o", "research ▸ 118 relevant chunks retrieved"],
      ["pla", "t", "planner ▸ grouping questions by control", "o", "planner ▸ 40 questions → 9 controls"],
      ["bui", "t", "builder ▸ drafting cited answers", "o", "builder ▸ every answer has a citation"],
      ["hum", "w", "Send 40 answers to the customer portal"],
      ["rep", "t", "reporter ▸ flagging low-confidence answers", "o", "reporter ▸ 3 answers marked for review"],
    ],
    bars: [["Questions", 100, "40"], ["Chunks used", 80, "118"], ["Cited", 100, "100%"], ["Needs review", 15, "3"]],
  },
];

export default function AgentConsole({ autoStart }) {
  const [scen, setScen] = useState(0);
  const [nodes, setNodes] = useState({});
  const [flow, setFlow] = useState({});
  const [logs, setLogs] = useState([]);
  const [approval, setApproval] = useState(null);
  const [report, setReport] = useState(null);
  const [status, setStatus] = useState("supervisor · idle");
  const [barsGo, setBarsGo] = useState(false);
  const runId = useRef(0);
  const resolver = useRef(null);
  const pathRefs = useRef({});
  const packetsRef = useRef(null);
  const logKey = useRef(0);

  const packet = useCallback((k, back) => {
    const path = pathRefs.current[k], g = packetsRef.current;
    if (!path || !g) return;
    const len = path.getTotalLength();
    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("r", 4); dot.setAttribute("class", "packet"); g.appendChild(dot);
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 700), pt = path.getPointAtLength((back ? 1 - p : p) * len);
      dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
      if (p < 1) requestAnimationFrame(step); else dot.remove();
    };
    requestAnimationFrame(step);
  }, []);

  const play = useCallback(async (i) => {
    const id = ++runId.current;
    const alive = () => id === runId.current;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const log = (cls, txt) => setLogs((l) => [...l.slice(-6), { cls, txt, k: logKey.current++ }]);
    const setNode = (k, st) => setNodes((n) => ({ ...n, [k]: st }));
    const setEdge = (k, on) => setFlow((f) => ({ ...f, [k]: on }));
    const s = SCENARIOS[i];

    if (resolver.current) resolver.current(null);
    setScen(i); setNodes({ sup: "active" }); setFlow({}); setLogs([]); setApproval(null); setReport(null); setBarsGo(false);
    setStatus("supervisor · running");
    const t0 = performance.now();
    log("k", `supervisor ▸ objective: "${s.obj}"`); await sleep(700); if (!alive()) return;
    log("k", "supervisor ▸ decomposed into 5 tasks"); await sleep(500);

    for (const st of s.steps) {
      if (!alive()) return;
      const k = st[0];
      setEdge(k, true); packet(k); await sleep(650); if (!alive()) return;
      if (k === "hum") {
        setNode(k, "wait");
        setStatus("supervisor · awaiting approval");
        log("w", "guardrail ▸ consequential action, pausing for a human");
        setApproval(st[2]);
        const ok = await new Promise((r) => (resolver.current = r));
        resolver.current = null;
        if (!alive() || ok === null) return;
        setApproval(null);
        if (!ok) {
          log("b", "human ▸ rejected"); await sleep(400);
          log("k", "supervisor ▸ re-planning with a lower-risk option");
          setNode("pla", "active"); packet("pla"); await sleep(900); if (!alive()) return;
          log("o", "planner ▸ alternative: staged rollout at 25%"); setNode("pla", "done");
        } else log("o", "human ▸ approved ✓");
        packet(k, true); setNode(k, "done"); setEdge(k, false); setStatus("supervisor · running");
        await sleep(400);
        continue;
      }
      setNode(k, "active");
      log(st[1], st[2]); await sleep(800); if (!alive()) return;
      log(st[3], st[4]); packet(k, true); await sleep(500);
      setNode(k, "done"); setEdge(k, false);
    }
    if (!alive()) return;
    setNode("sup", "done"); setStatus("supervisor · complete");
    log("o", "supervisor ▸ objective complete");
    setReport({ title: s.title, time: ((performance.now() - t0) / 1000).toFixed(1) + "s", bars: s.bars });
    setTimeout(() => alive() && setBarsGo(true), 60);
  }, [packet]);

  useEffect(() => {
    if (autoStart) play(0);
  }, [autoStart, play]);
  useEffect(() => () => { runId.current++; }, []);

  return (
    <div className="console glass rv d2">
      <div className="console-head">
        <div className="dots"><i /><i /><i /></div>
        <span>{status}</span>
      </div>
      <div className="scen">
        {SCENARIOS.map((s, i) => (
          <button key={s.name} className={`chip ${i === scen ? "on" : ""}`} onClick={() => play(i)}>{s.name}</button>
        ))}
      </div>
      <svg className="graph" viewBox="0 0 400 250" role="img" aria-label="Animated multi-agent graph">
        <defs>
          <linearGradient id="eg" x1="0" x2="1"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient>
        </defs>
        {SPOKES.map((k) => (
          <path key={k} ref={(el) => (pathRefs.current[k] = el)} d={edgePath(k)} className={`edge ${flow[k] ? "flow" : ""}`} />
        ))}
        <g ref={packetsRef} />
        {Object.entries(NODES).map(([k, n]) => (
          <g key={k} className={nodes[k] || ""} transform={`translate(${n.x},${n.y})`}>
            <circle className="halo" r="26" />
            <circle className="core" r={k === "sup" ? 26 : 20} />
            <text className="ic" y="5">{n.ic}</text>
            <text y={k === "sup" ? 42 : 34}>{n.lb}</text>
          </g>
        ))}
      </svg>
      <div className="log">
        {logs.map((l) => <div key={l.k}><span className={l.cls}>{l.txt}</span></div>)}
      </div>
      {approval && (
        <div className="approve">
          <p><b>⚠ HUMAN APPROVAL REQUIRED</b>{approval}</p>
          <div className="acts">
            <button className="no" onClick={() => resolver.current && resolver.current(false)}>Reject</button>
            <button className="yes" onClick={() => resolver.current && resolver.current(true)}>Approve ✓</button>
          </div>
        </div>
      )}
      {report && (
        <div className="report">
          <h4>{report.title}<span>{report.time}</span></h4>
          {report.bars.map((b) => (
            <div className="rbar" key={b[0]}>
              <span>{b[0]}</span>
              <div className="tr"><div className="fl" style={{ width: barsGo ? b[1] + "%" : 0 }} /></div>
              <b>{b[2]}</b>
            </div>
          ))}
          <button className="replay" onClick={() => play(scen)}>↻ Replay run</button>
        </div>
      )}
    </div>
  );
}
