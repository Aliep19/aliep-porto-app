"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const INSTAGRAM_URL = "https://instagram.com/aliep10";
const AUDIO_SRC = "/audio/springs.mp3";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function SoundwaveIcon({ active }: { active: boolean }) {
  const bars = [
    { heightClass: active ? "h-2.5" : "h-1", delay: "0ms" },
    { heightClass: active ? "h-4" : "h-1.5", delay: "120ms" },
    { heightClass: active ? "h-3" : "h-1", delay: "240ms" },
    { heightClass: active ? "h-3.5" : "h-1.5", delay: "80ms" },
  ];

  return (
    <span className="inline-flex h-4 w-4 items-center justify-center gap-[2px]">
      {bars.map((bar, index) => (
        <span
          key={index}
          style={{ animationDelay: active ? bar.delay : "0ms" }}
          className={`w-[2px] rounded-full bg-current transition-all duration-400 ${
            bar.heightClass
          } ${active ? "animate-pulse" : "opacity-60"}`}
        />
      ))}
    </span>
  );
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // State Background Audio
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash) {
        setActiveHref(window.location.hash);
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.25;
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);

    if (!href.startsWith("#")) return;

    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);

    if (!targetElement) return;

    e.preventDefault();
    setActiveHref(href);
    window.history.pushState(null, "", href);

    const headerOffset = 80; // menyesuaikan tinggi sticky navbar + sedikit napas
    const startPosition = window.scrollY;
    const targetPosition =
      targetElement.getBoundingClientRect().top + window.scrollY - headerOffset;
    const distance = targetPosition - startPosition;
    const duration = Math.min(950, Math.max(550, Math.abs(distance) * 0.35));

    let startTime: number | null = null;

    const step = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);

      window.scrollTo(0, startPosition + distance * easedProgress);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#09090B]/90 backdrop-blur-md">
      <nav className="mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-0">
        {/* Left: Instagram Link + Inline Audio Wave Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aliep on Instagram"
            className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-white transition-colors duration-200 hover:text-zinc-300"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-zinc-300 transition-colors duration-200 group-hover:border-white/30 group-hover:text-white">
              <InstagramIcon size={16} />
            </span>
            <span>ALIEP</span>
          </a>

          <audio ref={audioRef} src={AUDIO_SRC} loop preload="none" />

          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isPlaying ? "Pause background music" : "Play background music"}
            title={isPlaying ? "Pause music" : "Play music"}
            className={`inline-flex h-7 items-center justify-center px-1.5 transition-colors duration-200 active:scale-95 ${
              isPlaying ? "text-white" : "text-zinc-500 hover:text-zinc-200"
            }`}
          >
            <SoundwaveIcon active={isPlaying} />
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className={`group relative py-1 text-sm transition-colors duration-200 active:scale-[0.98] ${
                  isActive
                    ? "font-medium text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}

                {/* Garis bawah halus yang melebar saat aktif atau di-hover */}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-white transition-transform duration-300 ease-out ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right Actions: Desktop CTA + Mobile Hamburger Button */}
        <div className="flex items-center gap-2.5">
          <Link
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, "#contact")}
            className="group hidden items-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-black active:scale-[0.98] md:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-zinc-200 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.07] hover:text-white active:scale-95 md:hidden"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {isMobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#09090B]/98 px-4 py-4 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col space-y-1">
            {navigation.map((item) => {
              const isActive = activeHref === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors duration-200 ${
                    isActive
                      ? "bg-white/[0.06] font-medium text-white"
                      : "text-zinc-400 hover:bg-white/[0.03] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-white transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </Link>
              );
            })}

            <div className="pt-3">
              <Link
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-white/30 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-black"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}