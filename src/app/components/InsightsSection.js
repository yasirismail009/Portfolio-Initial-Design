"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { experience, techCounts, domainCounts, isAI } from "../data/profile";

const NOW = 2026.96;
const TABS = ["Tech stack", "Project domains", "Career timeline"];
// one hue, fading with rank: length already encodes the order
const BAR_COLORS = Array.from({ length: 10 }, (_, i) => `rgba(91,141,239,${(1 - i * 0.06).toFixed(2)})`);

function ProjectList({ projects }) {
  return (
    <div className="side-list">
      {projects.map((p, i) => (
        <Link key={p.id} href={`/case-studies/${p.id}`} style={{ animationDelay: `${i * 40}ms` }}>
          {p.title}
          <span>{isAI(p) ? "AI · " : ""}{p.duration}</span>
        </Link>
      ))}
    </div>
  );
}

export default function InsightsSection() {
  const [tab, setTab] = useState(0);
  const [visible, setVisible] = useState(false);
  const [go, setGo] = useState(false);
  const [tip, setTip] = useState(null);
  const [selTech, setSelTech] = useState(0);
  const [selDom, setSelDom] = useState(0);
  const [selJob, setSelJob] = useState(0);
  const card = useRef(null);

  const techs = useMemo(() => techCounts(10), []);
  const domains = useMemo(() => domainCounts(), []);
  const total = domains.reduce((s, d) => s + d.value, 0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(card.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    setGo(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)));
    return () => cancelAnimationFrame(r);
  }, [tab, visible]);

  const showTip = (e, title, rows) => {
    const b = card.current.getBoundingClientRect();
    let x = e.clientX - b.left + 16;
    if (x + 180 > b.width) x -= 200;
    setTip({ x, y: e.clientY - b.top - 20, title, rows });
  };
  const hideTip = () => setTip(null);

  /* ---- tech bars ---- */
  const techChart = () => {
    const L = 130, R = 600, T = 6, row = 30, max = Math.max(...techs.map((t) => t.count));
    const X = (v) => (v / max) * (R - L);
    return (
      <svg className={`chart ${go ? "go" : ""}`} viewBox={`0 0 640 ${T + techs.length * row + 24}`}>
        <g className="grid">
          {[0, 0.25, 0.5, 0.75, 1].map((f) => <line key={f} x1={L + f * (R - L)} x2={L + f * (R - L)} y1={T} y2={T + techs.length * row} />)}
        </g>
        <g className="axis">
          {[0, 0.5, 1].map((f) => <text key={f} x={L + f * (R - L)} y={T + techs.length * row + 18} textAnchor="middle">{Math.round(f * max)}</text>)}
        </g>
        {techs.map((t, i) => {
          const y = T + i * row;
          return (
            <g key={t.name}>
              <text x={L - 12} y={y + 19} textAnchor="end" fill={i === selTech ? "#e6e8ec" : "#8b93a1"} fontSize="12" fontFamily="var(--mono)">{t.name}</text>
              <rect
                className={`hbar ${i === selTech ? "sel" : ""}`} x={L} y={y + 5} height={20} width={Math.max(4, X(t.count))} rx={6}
                fill={BAR_COLORS[i]} style={{ transitionDelay: `${i * 0.07}s` }}
                onClick={() => setSelTech(i)}
                onMouseMove={(e) => showTip(e, t.name, [["Projects", t.count], ["Share", Math.round((t.count / total) * 100) + "%"]])}
                onMouseLeave={hideTip}
              />
              <text x={L + X(t.count) + 8} y={y + 19} fill="#e6e8ec" fontSize="11" fontFamily="var(--mono)" style={{ opacity: go ? 1 : 0, transition: `opacity .4s ${0.6 + i * 0.07}s` }}>{t.count}</text>
            </g>
          );
        })}
      </svg>
    );
  };

  /* ---- domain donut ---- */
  const donut = () => {
    const cx = 170, cy = 160, r = 105, C = 2 * Math.PI * r;
    let off = 0;
    return (
      <svg className="chart" viewBox="0 0 640 320">
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,.05)" strokeWidth="34" />
          {domains.map((d, i) => {
            const len = (d.value / total) * C - 3, o = off;
            off += (d.value / total) * C;
            return (
              <circle
                key={d.name} className="seg" cx={cx} cy={cy} r={r} fill="none" stroke={d.color}
                strokeWidth={i === selDom ? 48 : 34}
                strokeDasharray={go ? `${len} ${C - len}` : `0 ${C}`} strokeDashoffset={-o}
                style={{ transitionDelay: go ? `${i * 0.15}s, ${i * 0.15}s` : "0s" }}
                onClick={() => setSelDom(i)}
                onMouseMove={(e) => showTip(e, d.name, [["Projects", d.value], ["Share", Math.round((d.value / total) * 100) + "%"]])}
                onMouseLeave={hideTip}
              />
            );
          })}
        </g>
        <text x={cx} y={cy + 4} textAnchor="middle" fill="#e6e8ec" fontSize="40" fontWeight="800">{domains[selDom].value}</text>
        <text x={cx} y={cy + 26} textAnchor="middle" fill="#8b93a1" fontSize="11" fontFamily="var(--mono)">{domains[selDom].name}</text>
        {domains.map((d, i) => (
          <g key={d.name} className="lg" onClick={() => setSelDom(i)} opacity={i === selDom ? 1 : 0.65}>
            <rect x={340} y={40 + i * 42} width={14} height={14} rx={4} fill={d.color} />
            <text x={364} y={52 + i * 42} fill="#e6e8ec" fontSize="14">{d.name}</text>
            <text x={364} y={68 + i * 42} fill="#8b93a1" fontSize="11" fontFamily="var(--mono)">{d.value} projects · {Math.round((d.value / total) * 100)}%</text>
          </g>
        ))}
      </svg>
    );
  };

  /* ---- career gantt ---- */
  const gantt = () => {
    const L = 150, R = 620, T = 30, row = 56, y0 = 2019, y1 = 2027;
    const X = (v) => L + ((v - y0) / (y1 - y0)) * (R - L);
    return (
      <svg className={`chart ${go ? "go" : ""}`} viewBox={`0 0 640 ${T + experience.length * row + 10}`}>
        <g className="grid">
          {Array.from({ length: y1 - y0 + 1 }, (_, i) => <line key={i} x1={X(y0 + i)} x2={X(y0 + i)} y1={T - 6} y2={T + experience.length * row} />)}
        </g>
        <g className="axis">
          {Array.from({ length: y1 - y0 + 1 }, (_, i) => <text key={i} x={X(y0 + i)} y={T - 12} textAnchor="middle">{y0 + i}</text>)}
        </g>
        <line className="now" x1={X(NOW)} x2={X(NOW)} y1={T - 6} y2={T + experience.length * row} />
        <text x={X(NOW)} y={T + experience.length * row + 8} textAnchor="middle" fill="#c7d2e6" fontSize="10" fontFamily="var(--mono)">now</text>
        {experience.map((j, i) => {
          const y = T + i * row + 10, x = X(j.start), w = X(j.end ?? NOW) - x;
          return (
            <g key={j.company}>
              <text x={L - 12} y={y + 15} textAnchor="end" fill={i === selJob ? "#e6e8ec" : "#8b93a1"} fontSize="13" fontWeight="600">{j.company}</text>
              <text x={L - 12} y={y + 31} textAnchor="end" fill="#8b93a1" fontSize="10" fontFamily="var(--mono)">{j.role.split(" — ")[0]}</text>
              <rect
                className={`gbar ${i === selJob ? "sel" : ""}`} x={x} y={y} width={Math.max(8, w)} height={30} rx={8} fill={j.color}
                style={{ transitionDelay: `${i * 0.15}s` }}
                onClick={() => setSelJob(i)}
                onMouseMove={(e) => showTip(e, j.company, [["Role", j.role], ["Period", j.label]])}
                onMouseLeave={hideTip}
              />
            </g>
          );
        })}
      </svg>
    );
  };

  const side = () => {
    if (tab === 0) {
      const t = techs[selTech];
      return (<>
        <span className="eyebrow">technology</span>
        <h4>{t.name}</h4>
        <div className="big">{t.count} <small style={{ fontSize: 14, color: "var(--muted)" }}>projects</small></div>
        <ProjectList projects={t.projects} />
        <div className="hint">click another bar · open any project</div>
      </>);
    }
    if (tab === 1) {
      const d = domains[selDom];
      return (<>
        <span className="eyebrow">domain</span>
        <h4 style={{ color: d.color }}>{d.name}</h4>
        <div className="big">{d.value} <small style={{ fontSize: 14, color: "var(--muted)" }}>projects</small></div>
        <ProjectList projects={d.projects} />
        <div className="hint">click a segment or legend item</div>
      </>);
    }
    const j = experience[selJob];
    return (<>
      <span className="eyebrow">{j.label}</span>
      <h4 style={{ color: j.color }}>{j.company}</h4>
      <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>{j.role}</div>
      <ul className="pts">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="hint">click another role on the timeline</div>
    </>);
  };

  return (
    <section className="sec" id="insights">
      <div className="wrap">
        <span className="eyebrow rv">/ insights</span>
        <h2 className="title rv d1">My work, <span className="grad-text">as data.</span></h2>
        <p className="lead rv d2">Every chart is computed from my actual project list. Hover for details, click to drill down.</p>
        <div className="tabs rv d3">
          {TABS.map((t, i) => (
            <button key={t} className={`chip ${i === tab ? "on" : ""}`} onClick={() => { setTab(i); hideTip(); }}>{t}</button>
          ))}
        </div>
        <div className="chart-wrap rv d3">
          <div className="chart-card glass" ref={card}>
            <div className="pane" key={tab}>
              <h3>{["Technologies across my projects", "Projects by domain", "Where I've worked"][tab]}</h3>
              <div className="sub">{["Top 10 technologies by number of projects. Click a bar to list them.", "Click a segment to see the projects in that domain.", "Click a role to see what I delivered there."][tab]}</div>
              {tab === 0 && techChart()}
              {tab === 1 && donut()}
              {tab === 2 && gantt()}
            </div>
            {tip && (
              <div className="tip" style={{ left: tip.x, top: tip.y }}>
                <b>{tip.title}</b>
                {tip.rows.map(([k, v]) => <div key={k}><span>{k}</span><span>{v}</span></div>)}
              </div>
            )}
          </div>
          <div className="side-card glass" key={`${tab}-${selTech}-${selDom}-${selJob}`}>{side()}</div>
        </div>
      </div>
    </section>
  );
}
