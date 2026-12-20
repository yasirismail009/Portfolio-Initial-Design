import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Intro from "./components/Intro";
import SiteNav from "./components/SiteNav";
import SiteFooter from "./components/SiteFooter";
import Effects from "./components/Effects";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata = {
  title: "Muhammad Yasir Ismail | Forward Deployed & Applied AI Engineer",
  description:
    "Applied AI engineer who ships production agentic systems: LangGraph supervisor agents, MCP servers, RAG over enterprise documents and self-hosted LLMs. 7+ years in software engineering.",
  openGraph: {
    title: "Muhammad Yasir Ismail | Applied AI Engineer",
    description: "I ship production agentic AI systems inside client organisations.",
    images: ["/yasir.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <Intro />
        <Effects />
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
