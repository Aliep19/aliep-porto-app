import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import ProjectSection from "@/components/portfolio/ProjectSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import JourneySection from "@/components/portfolio/JourneySection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <Navbar />
      <Hero />
      <ProjectSection />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
    </main>
  );
}