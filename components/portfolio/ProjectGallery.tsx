"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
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

const INITIAL_LIMIT = 4;

export default function ProjectGallery({
  projects,
}: ProjectGalleryProps) {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const hasHiddenProjects = projects.length > INITIAL_LIMIT && !isExpanded;
  const visibleProjects = hasHiddenProjects
    ? projects.slice(0, INITIAL_LIMIT)
    : projects;
  const hiddenCount = Math.max(0, projects.length - INITIAL_LIMIT);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const screenshots = selectedProject?.screenshots ?? [];

  const nextImage = () => {
    if (screenshots.length === 0) return;
    setActiveImageIndex((current) =>
      (current + 1) % screenshots.length
    );
  };

  const previousImage = () => {
    if (screenshots.length === 0) return;
    setActiveImageIndex((current) =>
      (current - 1 + screenshots.length) % screenshots.length
    );
  };

  return (
    <>
      {/* Project Grid */}
      {projects.length > 0 ? (
        <div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => openProject(project)}
                className="group flex min-w-0 flex-col text-left"
              >
                {/* Compact Thumbnail */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#111113]">
                  {project.screenshots?.[0] ? (
                    <Image
                      src={project.screenshots[0]}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="font-mono text-[11px] text-zinc-600">
                        NO PREVIEW AVAILABLE
                      </span>
                    </div>
                  )}

                  {project.is_featured && (
                    <span className="absolute left-3 top-3 border border-white/20 bg-[#09090B]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                      Featured
                    </span>
                  )}

                  <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-[#09090B]/90 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowUpRight size={15} />
                  </div>
                </div>

                {/* Compact Project Information */}
                <div className="flex flex-1 flex-col justify-between border-x border-b border-white/10 p-4 transition-colors group-hover:border-white/30">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-1 text-base font-semibold text-white">
                        {project.title}
                      </h3>

                      <ArrowUpRight
                        size={16}
                        className="mt-0.5 shrink-0 text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-zinc-400">
                      {project.description ||
                        "Project details available."}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech_stack?.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] text-zinc-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* View More Button: muncul hanya jika ada project ke-5 dst yang tersembunyi */}
          {hasHiddenProjects && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className="group inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.02] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-200 transition-all duration-200 hover:border-white hover:bg-white hover:text-black active:scale-[0.98]"
              >
                <span>View More ({hiddenCount})</span>
                <ChevronDown
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="border border-dashed border-white/15 py-20 text-center">
          <p className="text-sm text-zinc-400">
            No featured projects available yet.
          </p>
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
              max-w-[1024px]!
              max-h-[92vh]
              overflow-y-auto
              overflow-x-hidden
              border-white/10
              bg-[#09090B]
              p-0
              text-white
              gap-0
            "
          >
            {/* Image Slider */}
            <div className="relative min-w-0 border-b border-white/10 bg-[#111113]">
              {screenshots.length > 0 ? (
                <>
                  {/* Main Image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[16/8]">
                    <Image
                      key={screenshots[activeImageIndex]}
                      src={screenshots[activeImageIndex]}
                      alt={`${selectedProject.title} screenshot ${activeImageIndex + 1}`}
                      fill
                      priority
                      sizes="(max-width: 1280px) 100vw, 1024px"
                      className="object-contain"
                    />

                    {/* Image Counter */}
                    <div className="absolute bottom-4 left-4 z-10 border border-white/15 bg-[#09090B]/90 px-3 py-1.5 font-mono text-[11px] text-white sm:bottom-5 sm:left-5">
                      {String(activeImageIndex + 1).padStart(2, "0")}
                      {" / "}
                      {String(screenshots.length).padStart(2, "0")}
                    </div>

                    {/* Slider Controls */}
                    {screenshots.length > 1 && (
                      <div className="absolute bottom-4 right-4 z-10 flex gap-2 sm:bottom-5 sm:right-5">
                        <button
                          type="button"
                          onClick={previousImage}
                          aria-label="Previous screenshot"
                          className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#09090B]/90 text-white transition-colors hover:bg-white hover:text-black"
                        >
                          <ChevronLeft size={19} />
                        </button>

                        <button
                          type="button"
                          onClick={nextImage}
                          aria-label="Next screenshot"
                          className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#09090B]/90 text-white transition-colors hover:bg-white hover:text-black"
                        >
                          <ChevronRight size={19} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Navigation */}
                  {screenshots.length > 1 && (
                    <div className="flex gap-3 overflow-x-auto border-t border-white/10 p-4 sm:p-5">
                      {screenshots.map((image, index) => (
                        <button
                          key={`${image}-${index}`}
                          type="button"
                          onClick={() => setActiveImageIndex(index)}
                          aria-label={`Show screenshot ${index + 1}`}
                          aria-pressed={activeImageIndex === index}
                          className={`
                            relative h-16 w-24 shrink-0 overflow-hidden
                            border transition-colors sm:h-20 sm:w-32
                            ${
                              activeImageIndex === index
                                ? "border-white"
                                : "border-white/10 opacity-50 hover:opacity-100"
                            }
                          `}
                        >
                          <Image
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            fill
                            sizes="128px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex aspect-[16/9] items-center justify-center">
                  <span className="font-mono text-xs text-zinc-600">
                    NO PROJECT SCREENSHOTS
                  </span>
                </div>
              )}
            </div>

            {/* Project Information */}
            <div className="min-w-0 p-6 sm:p-10">
              {/* Header */}
              <DialogHeader className="space-y-4 text-left">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                  <span>Project Details</span>
                  <span>/</span>
                  <span>
                    {selectedProject.screenshots?.length ?? 0} Images
                  </span>
                </div>

                <DialogTitle className="font-sans text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                  {selectedProject.title}
                </DialogTitle>

                <DialogDescription className="font-sans max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                  {selectedProject.description ||
                    "No description available."}
                </DialogDescription>
              </DialogHeader>

              {/* Role and Technologies */}
              <div className="mt-10 grid gap-8 border-y border-white/10 py-7 sm:grid-cols-2">
                {selectedProject.role && (
                  <div className="min-w-0">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                      My Role
                    </p>

                    <p className="text-sm text-white">
                      {selectedProject.role}
                    </p>
                  </div>
                )}

                <div className="min-w-0">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech_stack?.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/15 px-3 py-2 text-xs text-zinc-300"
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
                  <div className="mt-9">
                    <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                      Key Features
                    </p>

                    <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                      {selectedProject.key_features.map(
                        (feature, index) => (
                          <li
                            key={`${index}-${feature}`}
                            className="flex gap-3 text-sm leading-6 text-zinc-300"
                          >
                            <span className="text-zinc-600">—</span>
                            <span className="min-w-0">{feature}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}

              {/* Repository */}
              {selectedProject.repo_url && (
                <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Interested in the implementation?
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Explore the source code of this project.
                    </p>
                  </div>

                  <a
                    href={selectedProject.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-3 bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
                  >
                    View Repository
                    <ExternalLink size={16} />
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