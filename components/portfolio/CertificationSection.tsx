"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";

import "swiper/css";

import { createClient } from "@/lib/supabase/client";

type Certification = {
    id: string;
    title: string;
    issuer: string;
    issue_date: string;
    credential_url: string | null;
};

function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
    });
}

function getCredentialUrl(
    id: string,
    path: string | null
) {
    if (!path) return null;

    // URL eksternal tetap menggunakan URL aslinya
    if (/^https?:\/\//i.test(path)) {
        const url = new URL(path);
        const supabaseOrigin = process.env.NEXT_PUBLIC_SUPABASE_URL;

        if (
            url.origin !== supabaseOrigin ||
            !url.pathname.startsWith(
                "/storage/v1/object/public/portfolio/"
            )
        ) {
            return path;
        }
    }

    // File Supabase menggunakan proxy Next.js
    return `/credentials/${id}`;
}

function useIsDesktop() {
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 1024px)");
        const updateMatch = () => setIsDesktop(mediaQuery.matches);

        updateMatch();
        mediaQuery.addEventListener("change", updateMatch);
        return () => mediaQuery.removeEventListener("change", updateMatch);
    }, []);

    return isDesktop;
}

export default function CertificationSection() {
    const [certifications, setCertifications] = useState<Certification[]>([]);
    const [loading, setLoading] = useState(true);

    const supabase = useMemo(() => createClient(), []);
    const isDesktop = useIsDesktop();

    useEffect(() => {
        let active = true;

        async function fetchCertifications() {
            const { data, error } = await supabase
                .from("awards_certifications")
                .select("id, title, issuer, issue_date, credential_url")
                .eq("type", "certification")
                .order("issue_date", { ascending: false });

            if (!active) return;

            if (error) {
                console.error("Failed to fetch certifications:", error);
                setLoading(false);
                return;
            }

            setCertifications(data ?? []);
            setLoading(false);
        }

        fetchCertifications();

        return () => {
            active = false;
        };
    }, [supabase]);

    if (loading || certifications.length === 0) {
        return null;
    }

    // Di mobile (< 1024px) slidesPerView ~1.1, jadi > 1 sudah bisa slide/loop.
    // Di desktop (>= 1024px) slidesPerView 3, jadi butuh > 3 agar tidak menumpuk/duplikasi aneh.
    const visibleSlides = isDesktop ? 3 : 1;
    const shouldSlide = certifications.length > visibleSlides;

    return (
        <section
            id="certifications"
            className="overflow-x-clip border-t border-white/10 px-5 py-5 sm:px-5 lg:px-5 lg:py-5"
        >
            <div className="mx-auto max-w-7xl">
                <Swiper
                    key={`${shouldSlide}-${certifications.length}`}
                    modules={[A11y, Autoplay]}
                    spaceBetween={16}
                    slidesPerView={1.1}
                    loop={shouldSlide}
                    speed={1200}
                    autoplay={
                        shouldSlide
                            ? {
                                delay: 3500,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }
                            : false
                    }
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 18,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                    }}
                    className="!overflow-visible"
                >
                    {certifications.map((item, index) => {
                        const credentialUrl = getCredentialUrl(
                            item.id,
                            item.credential_url
                        );

                        return (
                            <SwiperSlide key={item.id} className="!h-auto">
                                <article className="group relative flex h-full min-h-[270px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101012] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-[#131316]">
                                    <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-400/[0.04] blur-3xl transition-colors duration-500 group-hover:bg-cyan-400/[0.09]" />

                                    <div className="relative mb-9 flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-400 transition-colors duration-300 group-hover:border-cyan-400/20 group-hover:bg-cyan-400/10">
                                            <Award size={20} strokeWidth={1.7} />
                                        </div>

                                        <span className="font-mono text-[11px] tracking-wider text-zinc-600">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <div className="relative flex flex-1 flex-col">
                                        <h3 className="text-lg font-medium leading-snug tracking-tight text-zinc-100 transition-colors duration-300 group-hover:text-cyan-100">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                                            {item.issuer}
                                        </p>

                                        <div className="mt-auto flex items-center justify-between gap-3 pt-8">
                                            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-600">
                                                {formatDate(item.issue_date)}
                                            </span>

                                            {credentialUrl ? (
                                                <Link
                                                    href={credentialUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`View ${item.title} credential`}
                                                    className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-zinc-400 transition-colors duration-300 hover:text-cyan-400"
                                                >
                                                    Credential
                                                    <ArrowUpRight
                                                        size={14}
                                                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                    />
                                                </Link>
                                            ) : (
                                                <span className="text-xs text-zinc-700">
                                                    No link
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </section>
    );
}