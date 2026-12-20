"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  ["Agent demo", "/#agent"],
  ["Capabilities", "/#capabilities"],
  ["Experience", "/#experience"],
  ["AI work", "/#ai-work"],
  ["Insights", "/#insights"],
  ["Ask me", "/#ask"],
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 30);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <Link href="/" className="brand" aria-label="Muhammad Yasir Ismail, home"><i>MY</i><span>Muhammad Yasir Ismail<small>Applied AI Engineer</small></span></Link>
      <ul>
        {LINKS.map(([label, href]) => (
          <li key={href}><Link href={href}>{label}</Link></li>
        ))}
      </ul>
      <Link href="/#contact" className="btn btn-primary">Hire me →</Link>
    </nav>
  );
}
