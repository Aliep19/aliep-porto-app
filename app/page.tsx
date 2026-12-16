import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import ProjectSection from "@/components/portfolio/ProjectSection";
import AboutSection from "@/components/portfolio/AboutSection";
import CertificationSection from "@/components/portfolio/CertificationSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import JourneySection from "@/components/portfolio/JourneySection";
import Footer from "@/components/portfolio/Footer";
import GetInTouchWidget from "@/components/portfolio/GetInTouchWidget";
import { getProfile } from "@/services/profile.service";

export default async function HomePage() {
  const profile = await getProfile();

  return (
    <main className="min-h-screen bg-transparent text-white">
      <Navbar />
      <Hero />
      <ProjectSection />
      <AboutSection />
      <CertificationSection />
      <SkillsSection />
      <JourneySection />
      <Footer profile={profile} />
      <GetInTouchWidget profile={profile} />
    </main>
  );
}