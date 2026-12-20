import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Intro from "./components/Intro";
import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
import Effects from "./components/Effects";
import { profile } from "./data/profile";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, KEYWORDS } from "./data/site";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${profile.name}` },
  description: SITE_DESCRIPTION,
  applicationName: profile.name,
  keywords: KEYWORDS,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: profile.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    firstName: "Muhammad Yasir",
    lastName: "Ismail",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "technology",
};

export const viewport = { themeColor: "#0b0d12", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Forward Deployed & Applied AI Engineer",
  url: SITE_URL,
  image: `${SITE_URL}/yasir.jpg`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  worksFor: { "@type": "Organization", name: "LMNTRIX" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Quaid-i-Azam University" },
  knowsAbout: ["Agentic AI", "LangGraph", "Model Context Protocol", "Retrieval-augmented generation", "Large language models", "Ollama", "vLLM", "FastAPI", "Next.js"],
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Intro />
        <Effects />
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
