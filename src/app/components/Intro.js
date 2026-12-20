"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const LINES = [
  "> loading profile: muhammad_yasir_ismail ... ok",
  "> agents: langgraph · mcp · rag ............ ok",
  "> models: qwen · llama · ollama · vllm ..... ok",
  "> status: open to remote work .............. on",
];
const NAME = "MUHAMMAD YASIR";

export function markIntroDone() {
  window.__introDone = true;
  window.dispatchEvent(new Event("intro-done"));
}

/** Cinematic intro: letterbox bars, typed boot log, name reveal. Plays once per session on the home page. */
export default function Intro() {
  const pathname = usePathname();
  const [state, setState] = useState("show"); // show | out | gone
  const [boot, setBoot] = useState("");
  const [logoGo, setLogoGo] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      sessionStorage.setItem("introSeen", "1");
      setState("out");
      markIntroDone();
      setTimeout(() => setState("gone"), 1500);
    };
    // Skip for repeat visits, other pages, and deep links to a section (e.g. /#projects).
    if (reduce || pathname !== "/" || location.hash || sessionStorage.getItem("introSeen")) {
      done.current = true;
      setState("gone");
      markIntroDone();
      return;
    }
    let cancelled = false;
    const key = (e) => (e.key === "Enter" || e.key === "Escape") && finish();
    addEventListener("keydown", key);
    window.__skipIntro = finish;
    (async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      let text = "";
      for (const line of LINES) {
        for (const ch of line) {
          if (cancelled || done.current) return;
          text += ch;
          setBoot(text);
          await wait(12);
        }
        text += "\n";
        await wait(110);
      }
      setLogoGo(true);
      await wait(2000);
      finish();
    })();
    return () => {
      cancelled = true;
      removeEventListener("keydown", key);
    };
  }, [pathname]);

  if (state === "gone") return null;
  return (
    <div className={`intro ${state === "out" ? "out" : ""}`} aria-hidden="true">
      <div className="bar top" />
      <div className="bar bot" />
      <div className="scan" />
      <div className="boot">{boot}</div>
      <div className={`logo ${logoGo ? "go" : ""}`}>
        {NAME.split("").map((c, i) => (
          <span key={i} style={{ transitionDelay: `${i * 60}ms` }}>{c}</span>
        ))}
      </div>
      <div className="tag">FORWARD DEPLOYED · APPLIED AI ENGINEER · AGENTIC AI SYSTEMS</div>
      <button className="skip" onClick={() => window.__skipIntro && window.__skipIntro()}>Skip intro ↵</button>
    </div>
  );
}
