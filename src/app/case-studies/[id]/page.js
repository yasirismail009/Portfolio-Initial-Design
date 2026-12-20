import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { caseStudies } from "../../data/caseStudies";
import { isAI } from "../../data/profile";
import Gallery from "../../components/Gallery";

const find = (id) => caseStudies.find((c) => String(c.id) === String(id));

export function generateStaticParams() {
  return caseStudies.map((c) => ({ id: String(c.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const c = find(id);
  if (!c) return { title: "Case study not found" };
  return {
    title: `${c.title} — Case study`,
    description: c.description,
    alternates: { canonical: `/case-studies/${c.id}` },
    openGraph: { type: "article", title: c.title, description: c.description, url: `/case-studies/${c.id}`, images: c.image ? [c.image] : undefined },
  };
}

export default async function CaseStudyPage({ params }) {
  const { id } = await params;
  const c = find(id);
  if (!c) notFound();

  const idx = caseStudies.indexOf(c);
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const sections = [
    ["Overview", c.content.overview],
    ["Challenge", c.content.challenge],
    ["Solution", c.content.solution],
    ["Outcome", c.content.results],
  ];

  return (
    <main className="wrap" style={{ paddingBottom: 100, position: "relative", zIndex: 2 }}>
      <div className="cs-hero">
        <Link href="/#projects" className="back">← All projects</Link>
        <div className="eyebrow" style={{ marginTop: 26 }}>{isAI(c) ? "● AI-powered · " : ""}{c.category}</div>
        <h1>{c.title}</h1>
        <p className="lead">{c.description}</p>
        <div className="stk" style={{ marginTop: 20 }}>
          {c.content.technologies.map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="cs-meta">
          <div className="glass"><b>CLIENT</b>{c.client}</div>
          <div className="glass"><b>DURATION</b>{c.duration}</div>
          <div className="glass"><b>DOMAIN</b>{c.category}</div>
        </div>
      </div>

      <div className="cs-cover">
        <Image src={c.image} alt={c.title} width={1600} height={1000} sizes="(max-width: 1200px) 100vw, 1150px" priority />
      </div>

      <div className="results">
        {c.results.map((r) => <div key={r} className="glass"><i />{r}</div>)}
      </div>

      <div className="cs-body">
        {sections.map(([h, body]) => (
          <section key={h} className="glass">
            <h2>{h}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>

      {c.detail_images?.length > 0 && (
        <div style={{ marginTop: 60 }}>
          <span className="eyebrow">/ screens</span>
          <h2 className="title" style={{ fontSize: 34 }}>Inside the product</h2>
          <Gallery images={c.detail_images} title={c.title} />
        </div>
      )}

      <div className="cs-nav">
        <Link href={`/case-studies/${prev.id}`} className="glass"><span>← Previous</span>{prev.title}</Link>
        <Link href={`/case-studies/${next.id}`} className="glass" style={{ textAlign: "right" }}><span>Next →</span>{next.title}</Link>
      </div>
    </main>
  );
}
