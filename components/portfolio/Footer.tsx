"use client";

import { ArrowUp } from "lucide-react";

import type { Profile } from "@/types/profile";

interface FooterProps {
  profile: Profile | null;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export default function Footer({ profile }: FooterProps) {
  const fullName = profile?.full_name?.trim() || "Aliep Putro Octavian";
  const headline = profile?.headline?.trim() || "Full Stack Developer";
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-white/10 bg-[#09090B]/60 px-6 pt-12 pb-24 backdrop-blur-sm sm:px-10 sm:pt-14 sm:pb-20 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand & Short Tagline */}
          <div className="space-y-1.5">
            <p className="text-base font-semibold tracking-tight text-white">
              {fullName}
            </p>
            <p className="font-mono text-xs text-zinc-500">{headline}</p>
          </div>

          {/* Section Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top Button */}
          <div className="flex items-start md:items-center">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs uppercase tracking-wider text-zinc-300 transition-all duration-200 hover:border-[#2B6CB0]/60 hover:bg-[#2B6CB0]/15 hover:text-white active:scale-95"
            >
              <span>Back to Top</span>
              <ArrowUp
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-zinc-500">
            &copy; {currentYear} {fullName}. All rights reserved.
          </p>

          {profile?.location && (
            <p className="font-mono text-[11px] text-zinc-600">
              {profile.location}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
