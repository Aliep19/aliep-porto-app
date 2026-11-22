import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { TypingText } from "@/components/ui/TypingText";
import { HeroBackgroundSlider } from "@/components/ui/HeroBackgroundSlider";

const HERO_IMAGES = [
  "/images/hero-workspace.webp",
  "/images/pt-kyb.webp",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#09090B]"
    >
      <HeroBackgroundSlider images={HERO_IMAGES} intervalMs={5000} />

      {/* Hero Content Container */}
      <div className="mx-auto w-full max-w-[1200px] px-5 py-24 lg:px-0 lg:py-32">
        <div className="max-w-3xl space-y-8">
          {/* Introduction */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-white" />

            <TypingText
              text="Hello, I'm Aliep Putro Octavian — Information Systems"
              className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-400"
            />
          </div>

          {/* Heading */}
          <div className="space-y-5">
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl lg:text-[76px]">
              Building digital experiences with purpose.
            </h1>

            <p className="max-w-[540px] text-base leading-7 text-zinc-400 sm:text-lg">
              I design and develop modern web applications with a focus on
              performance, clean code, and great user experience.
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="#projects"
              className="group inline-flex h-12 items-center gap-3 rounded-md bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
            >
              Explore My Work
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href="https://rwehdcjokhgomtcjmppr.supabase.co/storage/v1/object/public/portfolio/resume/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="CV-Aliep.pdf"
              className="inline-flex h-12 items-center gap-3 rounded-md border border-white/20 bg-[#09090B]/60 px-5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white/10"
            >
              Download CV
              <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}