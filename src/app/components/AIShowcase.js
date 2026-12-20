"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { caseStudies } from "../data/caseStudies";

const FEATURED = [14, 12, 5, 8, 17, 21];

function Card({ c, i, progress, total }) {
  // each image drifts slightly against the scroll for depth
  const imgX = useTransform(progress, [0, 1], ["-8%", "8%"]);
  return (
    <Link href={`/case-studies/${c.id}`} className="show-card" data-cursor="open">
      <div className="show-img">
        <motion.div className="show-img-in" style={{ x: imgX }}>
          <Image src={c.image} alt={c.title} fill sizes="(max-width: 800px) 85vw, 900px" />
        </motion.div>
        <span className="show-idx">0{i + 1}<small>/0{total}</small></span>
      </div>
      <div className="show-meta">
        <span className="eyebrow">{c.category}</span>
        <h3>{c.title}</h3>
        <p>{c.description}</p>
        <div className="stk">{c.content.technologies.slice(0, 5).map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </Link>
  );
}

/** Pinned section that converts vertical scroll into a horizontal ride through AI projects. */
export default function AIShowcase() {
  const ref = useRef(null);
  const items = FEATURED.map((id) => caseStudies.find((c) => c.id === id)).filter(Boolean);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  // cards are 72vw wide with a 4vw gap and 8vw lead-in (see .show-track in globals.css)
  const shift = 8 + items.length * 76 - 100;
  const x = useTransform(p, [0, 1], ["0vw", `-${shift}vw`]);
  const bar = useTransform(p, [0, 1], [0, 1]);

  return (
    <section className="showcase" ref={ref} style={{ height: `${items.length * 75 + 60}vh` }} id="ai-work">
      <div className="show-sticky">
        <div className="wrap show-head">
          <div>
            <span className="eyebrow">/ AI work</span>
            <h2 className="title" style={{ margin: "8px 0 0" }}>AI in <span className="grad-text">production.</span></h2>
          </div>
          <div className="show-bar"><motion.i style={{ scaleX: bar }} /></div>
        </div>
        <motion.div className="show-track" style={{ x }}>
          {items.map((c, i) => <Card key={c.id} c={c} i={i} progress={p} total={items.length} />)}
        </motion.div>
      </div>
    </section>
  );
}
