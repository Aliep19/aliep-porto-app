"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Headset, X } from "lucide-react";

import type { Profile } from "@/types/profile";

interface GetInTouchWidgetProps {
  profile: Profile | null;
}

type ChannelId = "whatsapp" | "email" | "linkedin" | "github";

interface ContactChannel {
  id: ChannelId;
  label: string;
  subtitle: string;
  href: string;
  copyValue?: string;
  external: boolean;
  accentClass: string;
  badgeClass: string;
  icon: React.ReactNode;
}

function GitHubBrandIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInBrandIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WhatsAppBrandIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.312-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.328.391-.469.516-.156.156-.312.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

function EmailBrandIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="3" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function formatHandleFromUrl(url: string, fallback: string): string {
  try {
    const parsed = new URL(normalizeUrl(url));
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length === 0) return parsed.hostname.replace(/^www\./, "");
    if (parsed.hostname.includes("github.com")) {
      return `@${segments[0]}`;
    }
    if (parsed.hostname.includes("linkedin.com")) {
      return `/${segments.join("/")}`;
    }
    return parsed.hostname.replace(/^www\./, "") + parsed.pathname;
  } catch {
    return fallback;
  }
}

function buildWhatsAppUrl(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  const internationalDigits = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits;
  const greeting = encodeURIComponent(
    "Halo Aliep, saya mengunjungi portfolio Anda dan ingin terhubung."
  );
  return `https://wa.me/${internationalDigits}?text=${greeting}`;
}

export default function GetInTouchWidget({ profile }: GetInTouchWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("pointerdown", handlePointerDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const channels: ContactChannel[] = [];

  if (profile?.phone?.trim()) {
    const waHref = buildWhatsAppUrl(profile.phone);
    if (waHref) {
      channels.push({
        id: "whatsapp",
        label: "WhatsApp",
        subtitle: profile.phone.trim(),
        href: waHref,
        copyValue: profile.phone.trim(),
        external: true,
        accentClass:
          "hover:border-emerald-500/40 hover:bg-emerald-500/[0.06]",
        badgeClass:
          "border-emerald-500/30 bg-emerald-500/15 text-[#25D366] shadow-[0_0_20px_rgba(37,211,102,0.18)]",
        icon: <WhatsAppBrandIcon />,
      });
    }
  }

  if (profile?.email?.trim()) {
    const cleanEmail = profile.email.trim();
    channels.push({
      id: "email",
      label: "Email",
      subtitle: cleanEmail,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cleanEmail)}`,
      copyValue: cleanEmail,
      external: true,
      accentClass: "hover:border-sky-500/40 hover:bg-sky-500/[0.06]",
      badgeClass:
        "border-sky-500/30 bg-sky-500/15 text-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.18)]",
      icon: <EmailBrandIcon />,
    });
  }

  if (profile?.linkedin_url?.trim()) {
    const cleanLinkedin = normalizeUrl(profile.linkedin_url);
    channels.push({
      id: "linkedin",
      label: "LinkedIn",
      subtitle: formatHandleFromUrl(cleanLinkedin, "Connect professionally"),
      href: cleanLinkedin,
      external: true,
      accentClass: "hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/[0.08]",
      badgeClass:
        "border-[#0A66C2]/40 bg-[#0A66C2]/20 text-[#5CA9F8] shadow-[0_0_20px_rgba(10,102,194,0.22)]",
      icon: <LinkedInBrandIcon />,
    });
  }

  if (profile?.github_url?.trim()) {
    const cleanGithub = normalizeUrl(profile.github_url);
    channels.push({
      id: "github",
      label: "GitHub",
      subtitle: formatHandleFromUrl(cleanGithub, "Explore repositories"),
      href: cleanGithub,
      external: true,
      accentClass: "hover:border-white/30 hover:bg-white/[0.06]",
      badgeClass:
        "border-white/20 bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.1)]",
      icon: <GitHubBrandIcon />,
    });
  }

  if (channels.length === 0) {
    return null;
  }

  const displayName = profile?.full_name?.trim() || "Aliep Putro Octavian";

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end sm:bottom-7 sm:right-7"
    >
      {/* Interactive Popover Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="get-in-touch-panel"
            role="dialog"
            aria-label="Get in touch"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.94 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.95 }
            }
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 28,
            }}
            className="w-[calc(100vw-2.5rem)] max-w-[360px] origin-bottom-right overflow-hidden rounded-2xl border border-white/12 bg-[#09090B]/95 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            {/* Subtle Top Accent Bar */}
            <div
              className="h-[2px] w-full bg-gradient-to-r from-[#2B6CB0] via-sky-400 to-emerald-400"
              aria-hidden="true"
            />

            {/* Call-Center Header */}
            <div className="relative border-b border-white/10 px-4 py-4 sm:px-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0">
                    {profile?.avatar_url ? (
                      <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/20 bg-[#141418]">
                        <Image
                          src={profile.avatar_url}
                          alt={displayName}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B6CB0]/50 bg-[#2B6CB0]/20 text-sky-300">
                        <Headset size={20} />
                      </div>
                    )}

                    {/* Online Status Dot */}
                    <span className="absolute bottom-0 right-0 flex h-3 w-3">
                      {!prefersReducedMotion && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      )}
                      <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#09090B] bg-emerald-400" />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate text-sm font-semibold tracking-tight text-white">
                        Get in Touch
                      </h2>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-zinc-400">
                      {displayName}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close contact menu"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white active:scale-95"
                >
                  <X size={15} />
                </button>
              </div>

            </div>

            {/* Contact Channels */}
            <div className="max-h-[calc(100dvh-16rem)] space-y-2 overflow-y-auto p-3.5 sm:p-4">
              {channels.map((channel) => (
                <div
                  key={channel.id}
                  className={`group flex items-center gap-2 rounded-xl border border-white/10 bg-[#111114]/90 p-2 transition-all duration-200 ${channel.accentClass}`}
                >
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 outline-none focus-visible:ring-2 focus-visible:ring-[#2B6CB0]"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${channel.badgeClass}`}
                    >
                      {channel.icon}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold tracking-tight text-white">
                        {channel.label}
                      </p>
                    </div>

                    {!channel.copyValue && (
                      <ArrowUpRight
                        size={16}
                        className="mr-1 shrink-0 text-zinc-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    )}
                  </a>

                  {channel.copyValue ? (
                    <div className="flex shrink-0 items-center gap-1 pr-1">
                      <a
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={
                          channel.external ? "noopener noreferrer" : undefined
                        }
                        aria-label={`Open ${channel.label}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2.5 sm:px-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                Direct Support
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                Fast Response
              </span>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Call-Center Floating Action Button (only shown when closed) */}
      <AnimatePresence initial={false}>
        {!isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={false}
            aria-controls="get-in-touch-panel"
            aria-label="Open get in touch menu"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 8 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 8 }
            }
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="group relative flex items-center gap-3 rounded-full border border-white/15 bg-[#09090B]/90 px-4 py-3 text-white shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-colors duration-300 hover:border-[#2B6CB0]/60 hover:bg-[#0f172a]/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B6CB0]"
          >
            {/* Subtle Ambient Halo */}
            {!prefersReducedMotion && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-0.5 -z-10 rounded-full bg-gradient-to-r from-[#2B6CB0]/40 via-sky-500/20 to-emerald-400/30 opacity-60 blur-md transition-opacity duration-300 group-hover:opacity-100"
              />
            )}

            {/* Icon Badge */}
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#2B6CB0] text-white shadow-sm shadow-blue-500/40 transition-colors duration-300">
              <Headset size={18} />

              <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                )}
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#09090B] bg-emerald-400" />
              </span>
            </span>

            {/* Label */}
            <span className="pr-1 text-left">
              <span className="block text-xs font-semibold tracking-tight text-white sm:text-sm">
                Get in Touch
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-400 sm:block">
                Let&apos;s connect
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
