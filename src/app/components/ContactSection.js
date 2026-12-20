"use client";
import { useState } from "react";
import { profile } from "../data/profile";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="sec cta" id="contact">
      <div className="orb" />
      <div className="wrap">
        <h2 className="rv">Have an AI problem?<br /><span className="grad-text">Let&apos;s ship it.</span></h2>
        <p className="rv d1">Agents, RAG, MCP integrations or self-hosted LLMs, from discovery to monitored production. {profile.availability}.</p>
        <div className="hero-cta rv d2">
          <a className="btn btn-primary" href={`mailto:${profile.email}?subject=Project%20enquiry`}>Email me →</a>
          <button className="btn btn-ghost" onClick={copy}>{copied ? "✓ Copied" : profile.email}</button>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="btn btn-ghost" href={profile.cv} download>↓ Download CV</a>
        </div>
      </div>
    </section>
  );
}
