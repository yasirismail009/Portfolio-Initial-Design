"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Global motion layer:
 * - Lenis inertial smooth scrolling
 * - custom cursor (dot + lagging ring that reacts to links, buttons and [data-cursor])
 * - magnetic `.magnetic` buttons
 * - reveal-on-scroll for every `.rv`, including elements added later
 * - scroll progress bar
 */
export default function Effects() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;

    /* smooth scroll */
    let lenis, raf = 0;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, anchors: { offset: -40 } });
      window.__lenis = lenis;
      const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    /* cursor */
    let cx = innerWidth / 2, cy = innerHeight / 2, rx = cx, ry = cy, craf = 0;
    const onMove = (e) => { cx = e.clientX; cy = e.clientY; };
    const onOver = (e) => {
      const t = e.target.closest?.("a, button, [data-cursor]");
      const r = ring.current; if (!r) return;
      r.classList.toggle("hover", !!t);
      const txt = t?.getAttribute?.("data-cursor") || "";
      r.classList.toggle("labeled", !!txt);
      if (label.current) label.current.textContent = txt;
    };
    const onDown = () => ring.current?.classList.add("down");
    const onUp = () => ring.current?.classList.remove("down");
    if (fine) {
      document.documentElement.classList.add("has-cursor");
      addEventListener("mousemove", onMove);
      addEventListener("mouseover", onOver);
      addEventListener("mousedown", onDown);
      addEventListener("mouseup", onUp);
      const tick = () => {
        rx += (cx - rx) * 0.16; ry += (cy - ry) * 0.16;
        if (dot.current) dot.current.style.transform = `translate3d(${cx}px,${cy}px,0)`;
        if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
        craf = requestAnimationFrame(tick);
      };
      craf = requestAnimationFrame(tick);
    }

    /* magnetic buttons (event delegation) */
    const onMag = (e) => {
      if (reduce) return;
      const m = e.target.closest?.(".magnetic");
      document.querySelectorAll(".magnetic.pulled").forEach((el) => {
        if (el !== m) { el.style.transform = ""; el.classList.remove("pulled"); }
      });
      if (!m) return;
      const b = m.getBoundingClientRect();
      m.classList.add("pulled");
      m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.3}px, ${(e.clientY - b.top - b.height / 2) * 0.4}px)`;
    };
    addEventListener("mousemove", onMag);

    /* reveal */
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        e.target.dispatchEvent(new CustomEvent("reveal"));
        io.unobserve(e.target);
      }),
      { threshold: 0.12 }
    );
    const observeAll = (root) => {
      if (root.nodeType !== 1) return;
      if (root.matches(".rv:not(.in)")) io.observe(root);
      root.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    };
    observeAll(document.body);
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(observeAll)));
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(craf);
      lenis?.destroy(); window.__lenis = undefined;
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("mousemove", onMove);
      removeEventListener("mouseover", onOver);
      removeEventListener("mousedown", onDown);
      removeEventListener("mouseup", onUp);
      removeEventListener("mousemove", onMag);
      io.disconnect(); mo.disconnect();
    };
  }, []);

  return (
    <>
      <motion.div className="progress-bar" style={{ scaleX: progress }} />
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
    </>
  );
}
