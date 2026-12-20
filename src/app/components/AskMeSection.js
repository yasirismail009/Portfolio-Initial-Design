"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";

// Every answer is taken from the CV.
const QA = [
  ["What do you do?", "I'm a forward deployed, applied AI engineer. I ship production agentic systems inside client organisations, and own the whole path from discovery to proof of concept to monitored production."],
  ["Tell me about Kampalo", "Kampalo is an AI marketing companion I built at LMNTRIX. Its agents plan, generate and optimise multi-channel campaigns, and its MCP server exposes Google Ads, Meta, GA4, Search Console, Shopify, TikTok and WordPress so outside agents can read metrics and act safely. Nothing goes live without a propose → approve step."],
  ["Can you self-host LLMs?", "Yes. For audit clients in KSA I run a fully self-hosted agent (Ollama → Qwen ~27B) behind the client's firewall with no external AI APIs. I validated it on dummy data first, then sized an on-prem server for 10–40 users. I also deploy vLLM with evaluation pipelines that reduce hallucination."],
  ["Do you train models?", "Yes. I build LLM training pipelines (dataset cleaning, domain fine-tuning for compliance automation and enterprise QA) and serve the results on vLLM or Ollama. At TerraSkyAI I built the computer-vision pipeline for drone imagery: detection models behind FastAPI /detect/, Celery/Redis GPU workers, ~66,800 acre-scans a season."],
  ["What's your stack?", "Agents: LangGraph, MCP, LangChain. Models: Qwen, Llama, Mistral, DeepSeek, OpenAI, Azure OpenAI, Hugging Face. Backend: Python, FastAPI, Django, Node.js, Celery, Redis, Kafka, Postgres, Pinecone, FAISS. Frontend & cloud: TypeScript, React, Next.js, Docker, Kubernetes, Azure, AWS."],
  ["Are you available?", `Yes. I'm open to remote work: full-time, contract or consulting. Email ${profile.email} or message me on LinkedIn.`],
];

export default function AskMeSection() {
  const [msgs, setMsgs] = useState([{ who: "a", text: "Hi, I'm Yasir's AI twin. Pick a question and I'll answer from his CV." }]);
  const [busy, setBusy] = useState(false);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);

  const ask = async ([q, a]) => {
    if (busy) return;
    setBusy(true);
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    setMsgs((m) => [...m.slice(-3), { who: "u", text: q }]);
    await sleep(300);
    setMsgs((m) => [...m, { who: "a", typing: true }]);
    await sleep(1000);
    let text = "";
    for (const w of a.split(" ")) {
      if (!alive.current) return;
      text += w + " ";
      const t = text;
      setMsgs((m) => [...m.slice(0, -1), { who: "a", text: t }]);
      await sleep(28);
    }
    setBusy(false);
  };

  return (
    <section className="sec" id="ask">
      <div className="wrap ask-grid">
        <div>
          <span className="eyebrow rv">/ ask me anything</span>
          <h2 className="title rv d1">Talk to my <span className="grad-text">AI twin.</span></h2>
          <p className="lead rv d2">
            A small taste of the conversational interfaces I build: streaming, typed responses and suggested follow-ups.
            Every answer comes from my CV.
          </p>
        </div>
        <div className="chat glass rv d2">
          <div className="console-head">
            <div className="dots"><i /><i /><i /></div>
            <span>{busy ? "yasir-twin · typing…" : "yasir-twin · online"}</span>
          </div>
          <div className="chat-body">
            {msgs.map((m, i) =>
              m.who === "u" ? (
                <div key={i} className="msg u">{m.text}</div>
              ) : m.typing ? (
                <div key={i} className="msg a typing"><span /><span /><span /></div>
              ) : (
                <div key={i} className="msg a"><b>YASIR · AI</b>{m.text}</div>
              )
            )}
          </div>
          <div className="qs">
            {QA.map((q) => (
              <button key={q[0]} className="chip" disabled={busy} onClick={() => ask(q)}>{q[0]}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
