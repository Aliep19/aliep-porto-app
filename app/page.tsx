import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import ProjectSection from "@/components/portfolio/ProjectSection";
import AboutSection from "@/components/portfolio/AboutSection";
import JourneySection from "@/components/portfolio/JourneySection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <Navbar />
      <Hero />
      <ProjectSection />
      <AboutSection />
      <JourneySection />
    </main>
  );
}