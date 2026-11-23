import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";

import { getProfile } from "@/services/profile.service";

function GithubIcon({ size = 16 }: { size?: number }) {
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
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
    );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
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
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
        </svg>
    );
}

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

export default async function AboutSection() {
    const profile = await getProfile();

    if (!profile) {
        return null;
    }

    const socialLinks = [
        {
            label: "GitHub",
            href: profile.github_url,
            icon: GithubIcon,
        },
        {
            label: "LinkedIn",
            href: profile.linkedin_url,
            icon: LinkedinIcon,
        },
        {
            label: "Instagram",
            href: profile.instagram_url,
            icon: InstagramIcon,
        },
    ].filter((item) => Boolean(item.href));

    return (
        <section
            id="about"
            className="border-t border-white/10 bg-[#09090B] px-6 pt-24 pb-12 sm:px-10 lg:px-16 lg:pt-32 lg:pb-16"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                            03 / About Me
                        </p>

                        <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            A little about
                            <br />
                            <span className="text-zinc-500">who I am.</span>
                        </h2>
                    </div>

                    <p className="max-w-xs text-sm leading-7 text-zinc-500">
                        Beyond the code, here is a closer look at my background, interests,
                        and journey.
                    </p>
                </div>

                {/* About Content */}
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    {/* Profile Image */}
                    <div className="flex flex-col items-center lg:items-start">
                        <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-full border border-white/15 bg-[#111113] sm:max-w-[360px]">
                            {profile.avatar_url ? (
                                <Image
                                    src={profile.avatar_url}
                                    alt={`${profile.full_name} profile`}
                                    fill
                                    sizes="(max-width: 640px) 320px, 360px"
                                    className="object-cover object-center transition-all duration-700 hover:scale-[1.03] hover:grayscale-0"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center">
                                    <span className="font-mono text-xs tracking-widest text-zinc-600">
                                        NO PROFILE IMAGE
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Location */}
                        {profile.location && (
                            <div className="mt-5 flex items-center gap-2 text-sm text-zinc-500">
                                <MapPin size={15} />
                                <span>{profile.location}</span>
                            </div>
                        )}
                    </div>

                    {/* Profile Information */}
                    <div className="flex flex-col justify-center">
                        <div className="mb-8">
                            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                Introduction
                            </p>

                            <h3 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                                {profile.full_name}
                            </h3>

                            {profile.headline && (
                                <p className="mt-4 text-lg leading-8 text-zinc-400">
                                    {profile.headline}
                                </p>
                            )}
                        </div>

                        <div className="max-w-2xl">
                            <p className="whitespace-pre-line text-sm leading-8 text-zinc-400 sm:text-base">
                                {profile.bio || "More about me coming soon."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}