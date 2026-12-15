"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Briefcase, FolderKanban, Home, Menu, User, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home", icon: Home },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "About", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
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
          className={`w-[2px] rounded-full bg-current transition-all duration-300 ${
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

  // Ref untuk single sliding pill di desktop
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({
    left: 0,
    width: 0,
    ready: false,
  });

  // Kunci scroll-spy saat smooth scroll dari klik berlangsung
  const isProgrammaticScrollRef = useRef(false);
  const scrollUnlockTimerRef = useRef<number | null>(null);

  // State Background Audio
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const manualPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const syncPill = useCallback((href: string) => {
    const container = navContainerRef.current;
    const activeEl = itemRefs.current[href];
    if (!container || !activeEl) return;

    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;

    setPill((prev) => {
      if (prev.left === left && prev.width === width && prev.ready) {
        return prev;
      }
      return { left, width, ready: true };
    });
  }, []);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => syncPill(activeHref));
    return () => window.cancelAnimationFrame(raf);
  }, [activeHref, syncPill]);

  // Pantau perubahan ukuran container/item agar pill selalu presisi
  useEffect(() => {
    const container = navContainerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      syncPill(activeHref);
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, [activeHref, syncPill]);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash) {
        const isValid = navigation.some((n) => n.href === window.location.hash);
        if (isValid) {
          setActiveHref(window.location.hash);
        }
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  // Scroll-spy akurat memakai posisi absolut dokumen dan diabaikan saat klik scroll berjalan
  useEffect(() => {
    const handleScrollSpy = () => {
      if (isProgrammaticScrollRef.current) return;

      const headerOffset = 140;
      const scrollPos = window.scrollY + headerOffset;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        const lastHref = navigation[navigation.length - 1].href;
        setActiveHref((prev) => (prev === lastHref ? prev : lastHref));
        return;
      }

      let currentHref = navigation[0].href;
      for (const item of navigation) {
        const el = document.getElementById(item.href.slice(1));
        if (!el) continue;

        const sectionTop = el.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= scrollPos) {
          currentHref = item.href;
        }
      }

      setActiveHref((prev) => (prev === currentHref ? prev : currentHref));
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      syncPill(activeHref);
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeHref, syncPill]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.25;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    let cleanupInteractionListeners = () => {};

    const startOnFirstInteraction = () => {
      if (manualPausedRef.current) return;

      audio
        .play()
        .then(() => {
          cleanupInteractionListeners();
        })
        .catch(() => {
          // Masih diblokir, tunggu interaksi berikutnya
        });
    };

    const attachInteractionFallback = () => {
      window.addEventListener("pointerdown", startOnFirstInteraction, {
        passive: true,
      });
      window.addEventListener("keydown", startOnFirstInteraction, {
        passive: true,
      });

      cleanupInteractionListeners = () => {
        window.removeEventListener("pointerdown", startOnFirstInteraction);
        window.removeEventListener("keydown", startOnFirstInteraction);
      };
    };

    audio.play().catch(() => {
      attachInteractionFallback();
    });

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      cleanupInteractionListeners();
    };
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      manualPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      manualPausedRef.current = false;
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

    isProgrammaticScrollRef.current = true;
    if (scrollUnlockTimerRef.current) {
      window.clearTimeout(scrollUnlockTimerRef.current);
    }

    const headerOffset = 96;
    const startPosition = window.scrollY;
    const targetPosition =
      targetElement.getBoundingClientRect().top + window.scrollY - headerOffset;
    const distance = targetPosition - startPosition;
    const duration = Math.min(850, Math.max(480, Math.abs(distance) * 0.32));

    let startTime: number | null = null;

    const step = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);

      window.scrollTo(0, startPosition + distance * easedProgress);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        scrollUnlockTimerRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 80);
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <header className="sticky top-4 z-40 w-full px-4 sm:px-6">
      <nav className="mx-auto flex h-16 max-w-[1150px] items-center justify-between rounded-full border border-white/10 bg-[#09090B]/85 px-4 shadow-xl shadow-black/40 backdrop-blur-md sm:px-6">
        {/* Left: Instagram Link + Inline Audio Wave Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aliep on Instagram"
            className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition-colors duration-200 hover:text-zinc-300"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors duration-200 group-hover:border-white/30 group-hover:text-white">
              <InstagramIcon size={16} />
            </span>
            <span>ALIEP</span>
          </a>

          <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" />

          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isPlaying ? "Pause background music" : "Play background music"}
            title={isPlaying ? "Pause music" : "Play music"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 hover:bg-white/[0.06] active:scale-95 ${
              isPlaying ? "text-white" : "text-zinc-500 hover:text-zinc-200"
            }`}
          >
            <SoundwaveIcon active={isPlaying} />
          </button>
        </div>

        {/* Desktop Navigation dengan Single Sliding Pill */}
        <div
          ref={navContainerRef}
          className="relative hidden items-center gap-1 rounded-full p-1 md:flex"
        >
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${pill.left}px, 0, 0)`,
              width: `${pill.width}px`,
            }}
            className={`pointer-events-none absolute inset-y-1 left-0 rounded-full bg-[#2B6CB0] shadow-sm shadow-blue-500/30 will-change-[transform,width] transition-[transform,width,opacity] duration-350 ease-[cubic-bezier(0.25,1,0.5,1)] ${
              pill.ready ? "opacity-100" : "opacity-0"
            }`}
          />

          {navigation.map((item) => {
            const isActive = activeHref === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                ref={(el) => {
                  itemRefs.current[item.href] = el;
                }}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className={`relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors duration-250 ease-out active:scale-[0.98] ${
                  isActive
                    ? "font-semibold text-white"
                    : "font-medium text-zinc-400 hover:text-white"
                }`}
              >
                <Icon
                  size={16}
                  strokeWidth={isActive ? 2.25 : 1.8}
                  className={`transition-transform duration-250 ease-out ${
                    isActive ? "scale-105 text-white" : "text-zinc-400"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Actions: Mobile Hamburger Button */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white active:scale-95"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Floating Dropdown Navigation */}
      {isMobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-[1150px] rounded-3xl border border-white/10 bg-[#09090B]/95 p-3 shadow-2xl shadow-black/60 backdrop-blur-md md:hidden">
          <div className="flex flex-col space-y-1.5">
            {navigation.map((item) => {
              const isActive = activeHref === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm transition-all duration-250 ${
                    isActive
                      ? "bg-[#2B6CB0] font-semibold text-white shadow-sm shadow-blue-500/25"
                      : "font-medium text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <Icon
                    size={17}
                    strokeWidth={isActive ? 2.25 : 1.8}
                    className={isActive ? "text-white" : "text-zinc-400"}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}