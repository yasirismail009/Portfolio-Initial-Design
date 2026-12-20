"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import ParticleMorph from "./ParticleMorph";
import { profile } from "../data/profile";

const PHASES = [
  { word: "agent orchestration.", shape: "Neural sphere" },
  { word: "agent harnesses.", shape: "Token galaxy" },
  { word: "vLLM inference.", shape: "Retrieval helix" },
  { word: "fine-tuned models.", shape: "Tool lattice" },
  { word: "vision models.", shape: "Production loop" },
];
const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ABCDEFXYZ";
const CHIPS = [
  { t: "LangGraph · MCP", x: "62%", y: "16%", d: 1.4 },
  { t: "Agent harness", x: "86%", y: "26%", d: 0.8 },
  { t: "vLLM · Ollama", x: "90%", y: "62%", d: 1.2 },
  { t: "Fine-tuning", x: "56%", y: "78%", d: 1.6 },
  { t: "Qwen · Llama · OpenAI", x: "86%", y: "46%", d: 0.9 },
  { t: "Computer vision", x: "64%", y: "64%", d: 0.6 },
];
const FIRST = "Muhammad", LAST = "Yasir";

/** Decode/scramble text effect between phrases. */
function useScramble(text) {
  const [out, setOut] = useState(text);
  const prev = useRef(text);
  useEffect(() => {
    const from = prev.current, to = text, len = Math.max(from.length, to.length);
    const q = Array.from({ length: len }, (_, i) => ({ from: from[i] || "", to: to[i] || "", start: Math.floor(Math.random() * 14), end: 14 + Math.floor(Math.random() * 18) }));
    let frame = 0, raf;
    const tick = () => {
      let done = 0, s = "";
      for (const c of q) {
        if (frame >= c.end) { done++; s += c.to; }
        else if (frame >= c.start) s += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        else s += c.from;
      }
      setOut(s);
      if (done < q.length) { frame++; raf = requestAnimationFrame(tick); } else prev.current = to;
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [text]);
  return out;
}

function Chip({ c, i, mx, my, opacity }) {
  const x = useTransform(mx, (v) => v * -46 * c.d);
  const y = useTransform(my, (v) => v * -46 * c.d);
  return (
    <motion.span className="float-chip" style={{ left: c.x, top: c.y, opacity, x, y }}>
      <span className="fc-in" style={{ transitionDelay: `${1.2 + i * 0.12}s` }}><i />{c.t}</span>
    </motion.span>
  );
}

export default function HeroSection() {
  const section = useRef(null);
  const pm = useRef(null);
  const [go, setGo] = useState(false);
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const mxRaw = useMotionValue(0), myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 18 }), my = useSpring(myRaw, { stiffness: 60, damping: 18 });
  const word = useScramble(PHASES[phase].word);

  // scroll-linked cinematic exit
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const textY = useTransform(p, [0, 1], [0, -220]);
  const textO = useTransform(p, [0, 0.6], [1, 0]);
  const canvasScale = useTransform(p, [0, 1], [1, 1.45]);
  const canvasO = useTransform(p, [0, 0.9], [1, 0.15]);
  const hudO = useTransform(p, [0, 0.3], [1, 0]);

  useEffect(() => {
    const start = () => setGo(true);
    if (window.__introDone) start();
    else addEventListener("intro-done", start, { once: true });
    return () => removeEventListener("intro-done", start);
  }, []);

  const goTo = useCallback((i) => { setPhase(i); pm.current?.morph(i); }, []);
  useEffect(() => {
    if (!go || paused) return;
    const id = setInterval(() => setPhase((p) => { const n = (p + 1) % PHASES.length; pm.current?.morph(n); return n; }), 3600);
    return () => clearInterval(id);
  }, [go, paused]);

  const onMove = (e) => {
    const b = section.current.getBoundingClientRect();
    mxRaw.set((e.clientX - b.left) / b.width - 0.5);
    myRaw.set((e.clientY - b.top) / b.height - 0.5);
  };

  let li = 0;
  const letters = (word, cls = "") =>
    word.split("").map((ch) => {
      const i = li++;
      return <span key={i} className={`ch ${cls}`} style={{ transitionDelay: `${0.15 + i * 0.045}s` }}>{ch}</span>;
    });

  return (
    <section className={`hero2 ${go ? "go" : ""}`} ref={section} onMouseMove={onMove} id="top">
      <motion.div className="pm-wrap" style={{ scale: canvasScale, opacity: canvasO }} data-cursor="click">
        <ParticleMorph ref={pm} className="pm" />
      </motion.div>

      {CHIPS.map((c, i) => <Chip key={c.t} c={c} i={i} mx={mx} my={my} opacity={hudO} />)}

      <motion.div className="wrap hero2-inner" style={{ y: textY, opacity: textO }}>
        <div className="kicker"><span className="live"><b />available</span><span>{"// "}{profile.roles.slice(0, 2).join(" · ")} · {profile.location}</span></div>
        <h1 className="mega" aria-label={`${FIRST} ${LAST}`}>
          <span className="line">{letters(FIRST)}</span>
          <span className="line">{letters(LAST, "grad-ch")}<span className="ch dot" style={{ transitionDelay: `${0.15 + (li + 1) * 0.045}s` }}>.</span></span>
        </h1>
        <div className="builds">
          <span className="pre">I build</span>
          <span className="scr">{word}</span>
          <span className="caret" />
        </div>
        <p className="hero2-sub">
          7+ years in software engineering, and since 2023 focused on multi-agent LLM systems: agent orchestration
          and harnesses, MCP tool servers, RAG, self-hosted LLMs on vLLM, fine-tuning and computer vision.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary magnetic" href="#contact">Work with me →</a>
          <a className="btn btn-ghost magnetic" href="#agent">▶ Watch an agent work</a>
          <a className="btn btn-ghost magnetic" href={profile.cv} download data-cursor="download">↓ Download CV</a>
        </div>
      </motion.div>

      <motion.div className="hud" style={{ opacity: hudO }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="hud-label">
          <span className="hud-num">0{phase + 1}<small>/0{PHASES.length}</small></span>
          <span>{PHASES[phase].shape}<em>click the sculpture to explode it</em></span>
        </div>
        <div className="hud-dots">
          {PHASES.map((ph, i) => (
            <button key={ph.shape} className={i === phase ? "on" : ""} onClick={() => goTo(i)} aria-label={`Morph to ${ph.shape}`}>
              <i style={{ animationDuration: paused ? "0s" : "3.6s" }} key={`${i}-${phase}`} />
            </button>
          ))}
        </div>
      </motion.div>

      <motion.a href="#agent" className="scroll-cue" style={{ opacity: hudO }} aria-label="Scroll down">
        <span>scroll</span><i />
      </motion.a>
    </section>
  );
}
