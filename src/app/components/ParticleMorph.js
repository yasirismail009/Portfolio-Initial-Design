"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

const N = 2200;

/* ---------- shape generators: each returns N points in roughly [-1, 1]^3 ---------- */
const rand = (a, b) => a + Math.random() * (b - a);

function sphere() {
  // Fibonacci sphere shell plus a few inner "neuron" points
  const out = [];
  const shell = Math.floor(N * 0.82), golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < shell; i++) {
    const y = 1 - (i / (shell - 1)) * 2, r = Math.sqrt(1 - y * y), t = golden * i;
    out.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  while (out.length < N) {
    const u = Math.random() * 2 * Math.PI, v = Math.acos(rand(-1, 1)), r = Math.cbrt(Math.random()) * 0.55;
    out.push([r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u)]);
  }
  return out;
}

function galaxy() {
  const out = [], arms = 4;
  for (let i = 0; i < N; i++) {
    if (i < N * 0.15) {
      const r = Math.pow(Math.random(), 2) * 0.3, a = Math.random() * Math.PI * 2;
      out.push([Math.cos(a) * r, rand(-0.12, 0.12), Math.sin(a) * r]);
      continue;
    }
    const arm = i % arms, d = Math.pow(Math.random(), 0.7) * 1.15;
    const a = (arm / arms) * Math.PI * 2 + d * 3.2 + rand(-0.25, 0.25) * (1 - d * 0.4);
    out.push([Math.cos(a) * d, rand(-0.06, 0.06) * (1.3 - d), Math.sin(a) * d]);
  }
  return out;
}

function helix() {
  const out = [], turns = 3.2;
  for (let i = 0; i < N; i++) {
    const t = Math.random(), a = t * Math.PI * 2 * turns, y = t * 1.9 - 0.95;
    const kind = i % 10;
    if (kind < 4) out.push([Math.cos(a) * 0.55 + rand(-0.03, 0.03), y, Math.sin(a) * 0.55 + rand(-0.03, 0.03)]);
    else if (kind < 8) out.push([Math.cos(a + Math.PI) * 0.55 + rand(-0.03, 0.03), y, Math.sin(a + Math.PI) * 0.55 + rand(-0.03, 0.03)]);
    else {
      // rungs between strands
      const ts = Math.round(t * 40) / 40, as = ts * Math.PI * 2 * turns, k = rand(-1, 1);
      out.push([Math.cos(as) * 0.55 * k, ts * 1.9 - 0.95, Math.sin(as) * 0.55 * k]);
    }
  }
  return out;
}

function lattice() {
  // nodes and edges of a 4x4x4 grid: an MCP "tool mesh"
  const out = [], g = 4, s = 0.75, step = (2 * s) / (g - 1);
  const edges = [];
  for (let x = 0; x < g; x++) for (let y = 0; y < g; y++) for (let z = 0; z < g; z++) {
    const p = [-s + x * step, -s + y * step, -s + z * step];
    if (x < g - 1) edges.push([p, [p[0] + step, p[1], p[2]]]);
    if (y < g - 1) edges.push([p, [p[0], p[1] + step, p[2]]]);
    if (z < g - 1) edges.push([p, [p[0], p[1], p[2] + step]]);
  }
  for (let i = 0; i < N; i++) {
    const [a, b] = edges[i % edges.length], t = Math.random();
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
  }
  return out;
}

function torus() {
  const out = [], R = 0.78, r = 0.32;
  for (let i = 0; i < N; i++) {
    const u = Math.random() * Math.PI * 2, v = Math.random() * Math.PI * 2;
    out.push([(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]);
  }
  return out;
}

export const SHAPES = [sphere, galaxy, helix, lattice, torus];

/**
 * 3D particle sculpture rendered to a 2D canvas with additive glow.
 * - morphs between SHAPES via ref.morph(index)
 * - rotates with the cursor, explodes on click, flies in on start
 */
const ParticleMorph = forwardRef(function ParticleMorph({ className }, ref) {
  const canvas = useRef(null);
  const api = useRef({});

  useImperativeHandle(ref, () => ({
    morph: (i) => api.current.morph?.(i),
    burst: () => api.current.burst?.(),
  }));

  useEffect(() => {
    const c = canvas.current, ctx = c.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = SHAPES.map((f) => f());
    // particles: position, target, velocity, hue offset
    const P = Array.from({ length: N }, () => {
      const a = Math.random() * Math.PI * 2, d = rand(3, 6);
      return { x: Math.cos(a) * d, y: rand(-3, 3), z: Math.sin(a) * d, vx: 0, vy: 0, vz: 0, h: Math.random(), s: rand(0.6, 1.4) };
    });
    let shape = 0, W = 0, H = 0, dpr = 1, raf = 0, visible = true, t = 0;
    let rotY = 0, rotX = 0.35, tRotY = 0, tRotX = 0.35, spin = 0.0025;
    const mouse = { x: 0, y: 0, inside: false, px: 0, py: 0 };

    // glow sprites for 3 hues, drawn once
    const sprite = (r, g, b) => {
      const s = document.createElement("canvas"); s.width = s.height = 32;
      const x = s.getContext("2d"), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, `rgba(255,255,255,1)`);
      gr.addColorStop(0.18, `rgba(${r},${g},${b},.95)`);
      gr.addColorStop(0.5, `rgba(${r},${g},${b},.25)`);
      gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
      x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
      return s;
    };
    const SPR = [sprite(34, 211, 238), sprite(139, 92, 246), sprite(244, 114, 182)];

    const resize = () => {
      dpr = Math.min(devicePixelRatio, 2);
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    api.current.morph = (i) => {
      shape = ((i % shapes.length) + shapes.length) % shapes.length;
      // a small outward kick makes the transition feel physical
      for (const p of P) { p.vx += rand(-0.02, 0.02); p.vy += rand(-0.02, 0.02); p.vz += rand(-0.02, 0.02); }
    };
    api.current.burst = () => {
      for (const p of P) {
        const d = Math.hypot(p.x, p.y, p.z) || 1, f = rand(0.08, 0.22);
        p.vx += (p.x / d) * f; p.vy += (p.y / d) * f; p.vz += (p.z / d) * f;
      }
      spin = 0.03;
    };

    const onMove = (e) => {
      const b = c.getBoundingClientRect();
      mouse.x = (e.clientX - b.left) / b.width - 0.5;
      mouse.y = (e.clientY - b.top) / b.height - 0.5;
      mouse.px = e.clientX - b.left; mouse.py = e.clientY - b.top;
      mouse.inside = true;
    };
    const onLeave = () => { mouse.inside = false; };
    const onClick = () => api.current.burst();
    addEventListener("resize", resize);
    c.addEventListener("mousemove", onMove);
    c.addEventListener("mouseleave", onLeave);
    c.addEventListener("click", onClick);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); });
    io.observe(c);

    function frame() {
      t += 1;
      const target = shapes[shape];
      // rotation follows the cursor with easing, plus a slow idle spin
      tRotY += spin; spin += (0.0025 - spin) * 0.03;
      const goalX = 0.35 + (mouse.inside ? mouse.y * 0.9 : Math.sin(t * 0.004) * 0.15);
      const goalY = tRotY + (mouse.inside ? mouse.x * 1.4 : 0);
      rotX += (goalX - rotX) * 0.05; rotY += (goalY - rotY) * 0.05;
      const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      const scale = Math.min(W, H) * 0.33, fov = 3.2, ox = W / 2, oy = H / 2;
      const breathe = 1 + Math.sin(t * 0.02) * 0.015;
      for (let i = 0; i < N; i++) {
        const p = P[i], g = target[i];
        // spring toward target + velocity damping
        p.vx += (g[0] * breathe - p.x) * 0.012; p.vy += (g[1] * breathe - p.y) * 0.012; p.vz += (g[2] * breathe - p.z) * 0.012;
        p.vx *= 0.9; p.vy *= 0.9; p.vz *= 0.9;
        p.x += p.vx; p.y += p.vy; p.z += p.vz;

        // rotate (Y then X)
        let x = p.x * cy - p.z * sy, z = p.x * sy + p.z * cy, y = p.y;
        const y2 = y * cx - z * sx; z = y * sx + z * cx; y = y2;
        const k = fov / (fov + z), X = ox + x * scale * k, Y = oy + y * scale * k;

        // cursor repulsion in screen space
        let dx = 0, dy = 0;
        if (mouse.inside) {
          const mx = X - mouse.px, my = Y - mouse.py, md = Math.hypot(mx, my);
          if (md < 90) { const f = (1 - md / 90) * 26; dx = (mx / (md || 1)) * f; dy = (my / (md || 1)) * f; }
        }
        const depth = (k - 0.6) / 0.9; // ~0 back, ~1 front
        const size = Math.max(1.2, (2.2 + depth * 5) * p.s);
        ctx.globalAlpha = Math.max(0.12, Math.min(1, 0.25 + depth * 0.85));
        const hue = (p.h + (y + 1) * 0.3 + t * 0.0008) % 1;
        ctx.drawImage(SPR[hue < 0.4 ? 0 : hue < 0.75 ? 1 : 2], X + dx - size, Y + dy - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;
    }
    function loop() {
      cancelAnimationFrame(raf);
      const step = () => { if (!visible) return; frame(); raf = requestAnimationFrame(step); };
      if (reduce) { for (let i = 0; i < 200; i++) frame(); return; }
      step();
    }
    loop();

    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      removeEventListener("resize", resize);
      c.removeEventListener("mousemove", onMove);
      c.removeEventListener("mouseleave", onLeave);
      c.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
});

export default ParticleMorph;
