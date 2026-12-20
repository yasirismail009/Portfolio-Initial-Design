"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { cv, education, profile } from "../data/profile";

/** Renders **bold** segments from the CV text. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : <span key={i}>{part}</span>
  );
}

export default function ExperienceSection() {
  const [open, setOpen] = useState("lmntrix");
  const list = useRef(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });

  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <div className="exp-head">
          <div>
            <span className="eyebrow rv">/ experience</span>
            <h2 className="title rv d1">7+ years. <span className="grad-text">Agentic AI since 2023.</span></h2>
            <p className="lead rv d2">
              I own the whole path from client discovery to proof of concept to monitored production.
              Click a role to expand it.
            </p>
          </div>
          <div className="hero-cta rv d2" style={{ margin: 0 }}>
            <a className="btn btn-primary magnetic" href={profile.cv} download>↓ Download CV</a>
            <a className="btn btn-ghost magnetic" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <div className="exp-list" ref={list}>
          <div className="exp-rail"><motion.i style={{ scaleY: fill }} /></div>
          {cv.map((r, i) => {
            const isOpen = open === r.id;
            return (
              <div key={r.id} className={`exp-item glass rv d${(i % 3) + 1} ${isOpen ? "open" : ""}`}>
                <button className="exp-top" onClick={() => setOpen(isOpen ? null : r.id)} aria-expanded={isOpen}>
                  <span className="exp-node" />
                  <span className="exp-when">{r.when}<small>{r.where}</small></span>
                  <span className="exp-title">
                    <b>{r.title}</b>
                    <span>{r.org}</span>
                  </span>
                  <span className="exp-toggle">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="stk exp-tags">{r.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="exp-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                      {r.groups.map((g, gi) => (
                        <div key={gi} className="exp-group">
                          {g.name && <h5>{g.name}</h5>}
                          <ul>
                            {g.items.map((it, k) => (
                              <motion.li
                                key={k}
                                initial={{ opacity: 0, x: -14 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.08 + (gi * 3 + k) * 0.035 }}
                              >
                                <Rich text={it} />
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="edu-grid">
          <div className="glass edu rv d1">
            <span className="eyebrow">education</span>
            <h4>{education.degree}</h4>
            <p>{education.school} · {education.years}</p>
          </div>
          <div className="glass edu rv d2">
            <span className="eyebrow">certifications</span>
            <ul>{education.certs.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="glass edu rv d3">
            <span className="eyebrow">languages</span>
            <ul>{education.languages.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
