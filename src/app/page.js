import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import AgentSection from "./components/AgentSection";
import ExperienceSection from "./components/ExperienceSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import AIShowcase from "./components/AIShowcase";
import ProcessSection from "./components/ProcessSection";
import InsightsSection from "./components/InsightsSection";
import AskMeSection from "./components/AskMeSection";
import ProductsSection from "./components/ProductsSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main style={{ position: "relative", zIndex: 1 }}>
      <HeroSection />
      <StatsSection />
      <AgentSection />
      <CapabilitiesSection />
      <ExperienceSection />
      <AIShowcase />
      <ProcessSection />
      <InsightsSection />
      <ProductsSection />
      <AskMeSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
