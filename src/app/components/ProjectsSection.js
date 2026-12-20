"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { caseStudies } from "../data/caseStudies";
import { isAI, domainOf } from "../data/profile";

const FILTERS = ["All", "AI-powered", "Security & Risk", "Data & Analytics", "EdTech", "Web & Product", "Enterprise SaaS"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("AI-powered");
  const [showAll, setShowAll] = useState(false);

  const list = useMemo(() => {
    const sorted = [...caseStudies].sort((a, b) => Number(isAI(b)) - Number(isAI(a)));
    if (filter === "All") return sorted;
    if (filter === "AI-powered") return sorted.filter(isAI);
    return sorted.filter((c) => domainOf(c) === filter);
  }, [filter]);
  const shown = showAll ? list : list.slice(0, 6);

  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <div className="work-top">
          <div>
            <span className="eyebrow rv">/ selected work</span>
            <h2 className="title rv d1">{caseStudies.length} projects. <span className="grad-text">Pick a lens.</span></h2>
          </div>
        </div>
        <div className="tabs rv d2" style={{ marginTop: 10 }}>
          {FILTERS.map((f) => (
            <button key={f} className={`chip ${f === filter ? "on" : ""}`} onClick={() => { setFilter(f); setShowAll(false); }}>
              {f}
            </button>
          ))}
        </div>
        <div className="cases" key={filter}>
          {shown.map((c, i) => (
            <Link key={c.id} href={`/case-studies/${c.id}`} className="case glass" style={{ animationDelay: `${(i % 6) * 70}ms` }}>
              <div className="art">
                {isAI(c) && <span className="ai-badge">● AI</span>}
                <Image src={c.image} alt={c.title} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 400px" />
              </div>
              <div className="body">
                <div className="cat">{c.category} · {c.duration}</div>
                <h4>{c.title}</h4>
                <p>{c.description}</p>
                <div className="stk">{c.content.technologies.slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div>
                <div className="more">Open case study →</div>
              </div>
            </Link>
          ))}
        </div>
        {list.length > 6 && (
          <div style={{ textAlign: "center", marginTop: 34 }}>
            <button className="btn btn-ghost" onClick={() => setShowAll((s) => !s)}>
              {showAll ? "Show fewer" : `Show all ${list.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
