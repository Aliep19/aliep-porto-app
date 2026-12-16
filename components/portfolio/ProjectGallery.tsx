"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import type { Project } from "@/types/project";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ProjectGalleryProps {
  projects: Project[];
}

const PROJECTS_PER_SLIDE = 3;
const SLIDES_PER_PAGE = 3;

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 48 : -48,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -48 : 48,
    scale: 0.96,
  }),
};

export default function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const quickTechTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.tech_stack ?? []) {
        const clean = tech.trim();
        if (!clean) continue;
        counts.set(clean, (counts.get(clean) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([name]) => name);
  }, [projects]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Search strictly by tech_stack
  const filteredProjects = useMemo(() => {
    if (!normalizedQuery) return projects;
    return projects.filter((project) =>
      (project.tech_stack ?? []).some((tech) =>
        tech.toLowerCase().includes(normalizedQuery)
      )
    );
  }, [projects, normalizedQuery]);

  // Chunk filtered projects into slides of 3 projects
  const slides = useMemo(() => {
    const chunked: Project[][] = [];
    for (let i = 0; i < filteredProjects.length; i += PROJECTS_PER_SLIDE) {
      chunked.push(filteredProjects.slice(i, i + PROJECTS_PER_SLIDE));
    }
    return chunked;
  }, [filteredProjects]);

  const totalSlides = slides.length;
  const totalPages = Math.max(1, Math.ceil(totalSlides / SLIDES_PER_PAGE));

  const safeSlideIndex = Math.min(
    activeSlideIndex,
    Math.max(0, totalSlides - 1)
  );
  const currentPage = Math.floor(safeSlideIndex / SLIDES_PER_PAGE);
  const pageStartSlide = currentPage * SLIDES_PER_PAGE;
  const pageSlides = slides.slice(
    pageStartSlide,
    pageStartSlide + SLIDES_PER_PAGE
  );
  const slideIndexInPage = safeSlideIndex - pageStartSlide;
  const currentSlideProjects = slides[safeSlideIndex] ?? [];

  const showSliderAndPagination = filteredProjects.length > PROJECTS_PER_SLIDE;
  const remainingSlidesInPage = Math.max(
    0,
    pageSlides.length - 1 - slideIndexInPage
  );
  const remainingTotalSlides = Math.max(0, totalSlides - 1 - safeSlideIndex);
  const stackedLayerCount = Math.min(
    2,
    Math.max(remainingSlidesInPage, remainingTotalSlides)
  );

  const goToSlide = (targetIndex: number) => {
    if (totalSlides === 0) return;
    const clamped = Math.max(0, Math.min(targetIndex, totalSlides - 1));
    if (clamped === safeSlideIndex) return;
    setSlideDirection(clamped > safeSlideIndex ? 1 : -1);
    setActiveSlideIndex(clamped);
  };

  const goToPage = (pageIndex: number) => {
    const clampedPage = Math.max(0, Math.min(pageIndex, totalPages - 1));
    const targetSlide = clampedPage * SLIDES_PER_PAGE;
    goToSlide(targetSlide);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setSlideDirection(-1);
    setActiveSlideIndex(0);
  };

  const handleQuickTagClick = (tag: string) => {
    const isSame = searchQuery.trim().toLowerCase() === tag.toLowerCase();
    handleSearchChange(isSame ? "" : tag);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || !showSliderAndPagination) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0 && safeSlideIndex < totalSlides - 1) {
        goToSlide(safeSlideIndex + 1);
      } else if (deltaX > 0 && safeSlideIndex > 0) {
        goToSlide(safeSlideIndex - 1);
      }
    }
  };

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const screenshots = selectedProject?.screenshots ?? [];

  const nextImage = () => {
    if (screenshots.length === 0) return;
    setActiveImageIndex((current) => (current + 1) % screenshots.length);
  };

  const previousImage = () => {
    if (screenshots.length === 0) return;
    setActiveImageIndex(
      (current) => (current - 1 + screenshots.length) % screenshots.length
    );
  };

  return (
    <>
      {/* Tech Stack Search & Quick Filter Bar */}
      {projects.length > 0 && (
        <div className="mb-8 space-y-3.5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Search by tech stack (e.g. Next.js, Laravel, TypeScript)..."
                aria-label="Search projects by tech stack"
                className="h-11 w-full rounded-xl border border-white/12 bg-[#101014]/90 pl-10 pr-10 text-sm text-white placeholder-zinc-500 outline-none backdrop-blur-md transition-all duration-200 focus:border-[#2B6CB0] focus:bg-[#121218] focus:ring-2 focus:ring-[#2B6CB0]/25"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Clear tech stack search"
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              <Layers size={14} className="text-sky-400" />
              <span>
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "Project" : "Projects"}
                {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ""}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Stacked Card-Deck Slider */}
      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 py-20 text-center">
          <p className="text-sm text-zinc-400">
            No featured projects available yet.
          </p>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0D0D10]/70 px-6 py-16 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            No Matching Stack
          </p>
          <p className="mt-2 text-sm text-zinc-300">
            Tidak ada project dengan tech stack{" "}
            <span className="font-mono text-sky-400">
              &ldquo;{searchQuery.trim()}&rdquo;
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => handleSearchChange("")}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-white/35 hover:bg-white/10"
          >
            <X size={13} />
            Reset Search
          </button>
        </div>
      ) : (
        <div>
          {/* Stacked Card-Deck Stage */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`relative ${stackedLayerCount === 2
                ? "pb-7 sm:pb-9"
                : stackedLayerCount === 1
                  ? "pb-4 sm:pb-5"
                  : ""
              }`}
          >
            {/* Background Stacked Deck Layers */}
            {stackedLayerCount >= 2 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-0 top-6 z-10 rounded-2xl border border-white/8 bg-[#121217]/80 shadow-xl transition-all duration-300 sm:inset-x-8"
              />
            )}

            {stackedLayerCount >= 1 && (
              <button
                type="button"
                onClick={() => goToSlide(safeSlideIndex + 1)}
                aria-label="Go to next slide"
                tabIndex={-1}
                className="group/peek absolute inset-x-3 bottom-3 top-3 z-20 rounded-2xl border border-white/12 bg-[#101015]/90 shadow-2xl transition-all duration-300 hover:border-sky-400/30 sm:inset-x-4 sm:bottom-4"
              />
            )}

            {/* Active Front Slide Deck */}
            <div className="relative z-30 overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0E]/95 p-3.5 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-5">
              {/* Top Deck Strip */}
              <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    Slide {String(safeSlideIndex + 1).padStart(2, "0")}
                    {totalSlides > 1
                      ? ` / ${String(totalSlides).padStart(2, "0")}`
                      : ""}
                  </span>
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  {totalPages > 1
                    ? `Page ${String(currentPage + 1).padStart(2, "0")} • `
                    : ""}
                  {currentSlideProjects.length}{" "}
                  {currentSlideProjects.length === 1 ? "Card" : "Cards"}
                </span>
              </div>

              <AnimatePresence
                mode="wait"
                initial={false}
                custom={slideDirection}
              >
                <motion.div
                  key={`${normalizedQuery}-${safeSlideIndex}`}
                  custom={slideDirection}
                  variants={prefersReducedMotion ? undefined : slideVariants}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : "enter"
                  }
                  animate={
                    prefersReducedMotion ? { opacity: 1 } : "center"
                  }
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : "exit"
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.12 : 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid grid-cols-1 gap-5 md:grid-cols-3"
                >
                  {currentSlideProjects.map((project) => {
                    const stackList = project.tech_stack ?? [];
                    const orderedStack = normalizedQuery
                      ? [
                        ...stackList.filter((t) =>
                          t.toLowerCase().includes(normalizedQuery)
                        ),
                        ...stackList.filter(
                          (t) => !t.toLowerCase().includes(normalizedQuery)
                        ),
                      ]
                      : stackList;
                    const visibleStack = orderedStack.slice(0, 3);
                    const extraStackCount = Math.max(
                      0,
                      orderedStack.length - 3
                    );

                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => openProject(project)}
                        className="group relative flex min-w-0 flex-col rounded-xl border border-white/10 bg-[#121216] p-2 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/40 hover:bg-[#15151b] hover:shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
                      >
                        {/* Thumbnail Layer */}
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10 bg-[#09090B]">
                          {project.screenshots?.[0] ? (
                            <Image
                              src={project.screenshots[0]}
                              alt={`${project.title} preview`}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <span className="font-mono text-[11px] text-zinc-600">
                                NO PREVIEW AVAILABLE
                              </span>
                            </div>
                          )}

                          {project.is_featured && (
                            <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-white/20 bg-[#09090B]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-xs">
                              <Sparkles size={10} className="text-sky-400" />
                              Featured
                            </span>
                          )}

                          <div className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-md border border-white/20 bg-[#09090B]/90 text-white opacity-0 transition-all duration-200 group-hover:opacity-100">
                            <ArrowUpRight size={14} />
                          </div>
                        </div>

                        {/* Overlapping Card Body ("Card Nimpa" look) */}
                        <div className="relative z-10 mx-1.5 -mt-5 flex flex-1 flex-col justify-between rounded-xl border border-white/12 bg-[#0B0B0E]/95 p-4 shadow-[0_-10px_28px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors duration-300 group-hover:border-white/25">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-white">
                                {project.title}
                              </h3>

                              <ArrowUpRight
                                size={15}
                                className="mt-0.5 shrink-0 text-zinc-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
                              />
                            </div>

                            <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-zinc-400">
                              {project.description ||
                                "Project details available."}
                            </p>
                          </div>

                          {/* Tech Stack Badges */}
                          <div className="mt-4 flex flex-wrap items-center gap-1.5">
                            {visibleStack.map((tech) => {
                              const isMatch =
                                normalizedQuery.length > 0 &&
                                tech.toLowerCase().includes(normalizedQuery);
                              return (
                                <span
                                  key={tech}
                                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors ${isMatch
                                      ? "border-sky-400/50 bg-sky-500/15 text-sky-300"
                                      : "border-white/10 bg-white/[0.03] text-zinc-400"
                                    }`}
                                >
                                  {tech}
                                </span>
                              );
                            })}
                            {extraStackCount > 0 && (
                              <span className="font-mono text-[10px] text-zinc-500">
                                +{extraStackCount}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Slider & Pagination UI (shown when > 3 projects) */}
          {showSliderAndPagination && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B0B0E]/90 p-3.5 shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5 sm:py-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                {/* Left: Progress Info */}
                <div className="flex items-center justify-between gap-4 md:justify-start">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Page {currentPage + 1} of {totalPages}
                    </span>
                  </div>

                  {/* Thin Progress Track */}
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10 sm:w-28">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#2B6CB0] to-sky-400"
                      initial={false}
                      animate={{
                        width: `${((safeSlideIndex + 1) / totalSlides) * 100}%`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 28,
                      }}
                    />
                  </div>
                </div>

                {/* Center: Smooth Slide Controls (3 slides per page) */}
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIndex - 1)}
                    disabled={safeSlideIndex === 0}
                    aria-label="Previous slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/30 hover:bg-white/[0.08] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#121216] p-1">
                    {pageSlides.map((_, indexInPage) => {
                      const globalSlideIndex = pageStartSlide + indexInPage;
                      const isActive = globalSlideIndex === safeSlideIndex;

                      return (
                        <button
                          key={globalSlideIndex}
                          type="button"
                          onClick={() => goToSlide(globalSlideIndex)}
                          aria-label={`Go to slide ${globalSlideIndex + 1}`}
                          aria-current={isActive ? "true" : undefined}
                          className={`relative flex h-7 items-center justify-center rounded-full px-3 font-mono text-[11px] transition-colors duration-200 ${isActive
                              ? "font-semibold text-white"
                              : "text-zinc-400 hover:text-white"
                            }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="active-project-slide-pill"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 28,
                              }}
                              className="absolute inset-0 rounded-full bg-[#2B6CB0] shadow-sm shadow-blue-500/35"
                            />
                          )}
                          <span className="relative z-10">
                            {String(globalSlideIndex + 1).padStart(2, "0")}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIndex + 1)}
                    disabled={safeSlideIndex >= totalSlides - 1}
                    aria-label="Next slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/30 hover:bg-white/[0.08] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Project Detail Dialog */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProject(null);
            setActiveImageIndex(0);
          }
        }}
      >
        {selectedProject && (
          <DialogContent
            className="
      w-[calc(100vw-1.5rem)]!
      sm:w-[calc(100vw-3rem)]!
      max-w-[850px]!
      max-h-[85dvh]
      sm:max-h-[88dvh]
      overflow-y-auto
      overflow-x-hidden
      border-white/10
      bg-[#09090B]
      p-0
      text-white
      gap-0
      rounded-lg
    "
          >
            {/* Image Slider */}
            <div className="relative min-w-0 border-b border-white/10 bg-[#111113]">
              {screenshots.length > 0 ? (
                <>
                  {/* Main Image */}
                  <div className="
            relative
            h-[190px]
            xs:h-[220px]
            sm:h-[300px]
            md:h-[360px]
            w-full
            overflow-hidden
          ">
                    <Image
                      key={screenshots[activeImageIndex]}
                      src={screenshots[activeImageIndex]}
                      alt={`${selectedProject.title} screenshot ${activeImageIndex + 1}`}
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 850px"
                      className="object-contain"
                    />

                    {/* Image Counter */}
                    <div className="
              absolute bottom-3 left-3 z-10
              border border-white/15
              bg-[#09090B]/90
              px-2.5 py-1
              font-mono text-[10px] text-white
            ">
                      {String(activeImageIndex + 1).padStart(2, "0")}
                      {" / "}
                      {String(screenshots.length).padStart(2, "0")}
                    </div>

                    {/* Slider Controls */}
                    {screenshots.length > 1 && (
                      <div className="absolute bottom-3 right-3 z-10 flex gap-1.5">
                        <button
                          type="button"
                          onClick={previousImage}
                          aria-label="Previous screenshot"
                          className="
                    flex h-8 w-8 sm:h-9 sm:w-9
                    items-center justify-center
                    border border-white/20
                    bg-[#09090B]/90 text-white
                    transition-colors
                    hover:bg-white hover:text-black
                  "
                        >
                          <ChevronLeft size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={nextImage}
                          aria-label="Next screenshot"
                          className="
                    flex h-8 w-8 sm:h-9 sm:w-9
                    items-center justify-center
                    border border-white/20
                    bg-[#09090B]/90 text-white
                    transition-colors
                    hover:bg-white hover:text-black
                  "
                        >
                          <ChevronRight size={17} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Navigation */}
                  {screenshots.length > 1 && (
                    <div className="
              flex gap-2
              overflow-x-auto
              border-t border-white/10
              p-3 sm:p-4
            ">
                      {screenshots.map((image, index) => (
                        <button
                          key={`${image}-${index}`}
                          type="button"
                          onClick={() => setActiveImageIndex(index)}
                          aria-label={`Show screenshot ${index + 1}`}
                          aria-pressed={activeImageIndex === index}
                          className={`
                    relative h-12 w-20 sm:h-16 sm:w-28
                    shrink-0 overflow-hidden
                    border transition-colors
                    ${activeImageIndex === index
                              ? "border-white"
                              : "border-white/10 opacity-50 hover:opacity-100"
                            }
                  `}
                        >
                          <Image
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="
          flex h-[190px] sm:h-[280px]
          items-center justify-center
        ">
                  <span className="font-mono text-xs text-zinc-600">
                    NO PROJECT SCREENSHOTS
                  </span>
                </div>
              )}
            </div>

            {/* Project Information */}
            <div className="min-w-0 p-4 sm:p-7 md:p-8">

              {/* Header */}
              <DialogHeader className="space-y-3 text-left">
                <div className="
          flex items-center gap-2
          font-mono text-[9px] sm:text-[10px]
          uppercase tracking-[0.15em]
          text-zinc-500
        ">
                  <span>Project Details</span>
                  <span>/</span>
                  <span>
                    {selectedProject.screenshots?.length ?? 0} Images
                  </span>
                </div>

                <DialogTitle className="
          font-sans text-xl sm:text-2xl md:text-3xl
          font-semibold leading-tight tracking-tight
          text-white
        ">
                  {selectedProject.title}
                </DialogTitle>

                <DialogDescription className="
          max-w-3xl font-sans
          text-xs sm:text-sm
          leading-6 sm:leading-7
          text-zinc-400
        ">
                  {selectedProject.description ||
                    "No description available."}
                </DialogDescription>
              </DialogHeader>

              {/* Role and Technologies */}
              <div className="
        mt-6 sm:mt-7
        grid gap-5 sm:gap-6
        border-y border-white/10
        py-5 sm:py-6
        sm:grid-cols-2
      ">
                {selectedProject.role && (
                  <div className="min-w-0">
                    <p className="
              mb-2 font-mono text-[10px]
              uppercase tracking-[0.15em]
              text-zinc-500
            ">
                      My Role
                    </p>

                    <p className="text-xs sm:text-sm text-white">
                      {selectedProject.role}
                    </p>
                  </div>
                )}

                <div className="min-w-0">
                  <p className="
            mb-2 font-mono text-[10px]
            uppercase tracking-[0.15em]
            text-zinc-500
          ">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech_stack?.map((tech) => (
                      <span
                        key={tech}
                        className="
                  border border-white/15
                  px-2.5 py-1.5
                  text-[10px] sm:text-xs
                  text-zinc-300
                "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Key Features */}
              {selectedProject.key_features &&
                selectedProject.key_features.length > 0 && (
                  <div className="mt-6 sm:mt-7">
                    <p className="
              mb-4 font-mono text-[10px]
              uppercase tracking-[0.15em]
              text-zinc-500
            ">
                      Key Features
                    </p>

                    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {selectedProject.key_features.map((feature, index) => (
                        <li
                          key={`${index}-${feature}`}
                          className="
                    flex gap-2.5
                    text-xs sm:text-sm
                    leading-6 text-zinc-300
                  "
                        >
                          <span className="text-zinc-600">—</span>
                          <span className="min-w-0">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Repository */}
              {selectedProject.repo_url && (
                <div className="
          mt-7 sm:mt-8
          flex flex-col gap-3
          border-t border-white/10
          pt-5 sm:pt-6
          sm:flex-row sm:items-center sm:justify-between
        ">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-white">
                      Interested in the implementation?
                    </p>

                    <p className="mt-1 text-[10px] sm:text-xs text-zinc-500">
                      Explore the source code of this project.
                    </p>
                  </div>

                  <a
                    href={selectedProject.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
              inline-flex h-10 sm:h-11
              w-full sm:w-auto
              items-center justify-center gap-2.5
              bg-white px-5
              text-xs sm:text-sm font-semibold text-black
              transition-colors hover:bg-zinc-200
            "
                  >
                    View Repository
                    <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
