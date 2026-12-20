"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useVelocity, useSpring, useTransform } from "framer-motion";

const COMPANIES = ["LMNTRIX", "Kampalo", "Lyca", "Daleel", "TerraSkyAI", "HeyIris.ai", "Pligence", "Generate Intel", "Oric Business"];

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current, card = el.closest(".rv");
    const run = () => {
      const t0 = performance.now();
      const f = (t) => {
        const p = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(to * e).toLocaleString("en-US") + suffix;
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
    if (card?.classList.contains("in")) run();
    else card?.addEventListener("reveal", run, { once: true });
    return () => card?.removeEventListener("reveal", run);
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

const SKILL_ROW = ["Agent orchestration", "✦", "Agent harness", "✦", "MCP servers", "✦", "RAG", "✦", "vLLM", "✦", "Fine-tuning", "✦", "Computer vision", "✦", "Evals", "✦"];

/** Two marquee rows moving in opposite directions that skew with scroll velocity. */
function VelocityMarquee() {
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 40 });
  const skew = useTransform(v, [-2500, 0, 2500], [10, 0, -10]);
  return (
    <div className="marquee">
      <div className="lbl">COMPANIES & PRODUCTS I&apos;VE BUILT FOR</div>
      <motion.div style={{ skewX: skew }}>
        <div className="track">{[...COMPANIES, ...COMPANIES].map((c, i) => <span key={i}>{c}</span>)}</div>
        <div className="track rev outline">{[...SKILL_ROW, ...SKILL_ROW].map((c, i) => <span key={i}>{c}</span>)}</div>
      </motion.div>
    </div>
  );
}

export default function StatsSection() {
  const stats = [
    [7, "+", "Years in software engineering, agentic AI since 2023"],
    [11, "", "Production frontend apps deployed for Lyca (KSA)"],
    [66800, "", "Acre-scans a season processed on TerraSkyAI"],
    [40, "%", "Faster loads after the Next.js SSR migration"],
  ];
  return (
    <>
      <VelocityMarquee />
      <section className="sec" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <span className="eyebrow rv">/ track record</span>
          <h2 className="title rv d1">Shipped, not <span className="grad-text">prototyped.</span></h2>
          <div className="stats">
            {stats.map(([n, s, label], i) => (
              <div key={label} className={`stat glass rv d${i + 1}`}>
                <div className="n"><Counter to={n} suffix={s} /></div>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
