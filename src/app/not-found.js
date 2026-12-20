import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
      <span className="eyebrow">404 · route not found</span>
      <h1 className="title" style={{ fontSize: 64 }}>This page <span className="grad-text">doesn&apos;t exist.</span></h1>
      <p className="lead">The agent looked everywhere. Let&apos;s get you back.</p>
      <Link href="/" className="btn btn-primary" style={{ marginTop: 28 }}>← Back home</Link>
    </main>
  );
}
