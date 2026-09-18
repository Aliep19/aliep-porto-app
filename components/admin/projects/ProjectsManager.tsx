"use client";

import { useMemo, useState } from "react";
import type { ModalMode, Project } from "./types";
import StatCard from "./StatCard";
import ProjectCard from "./ProjectCard";
import EmptyState from "./EmptyState";
import ProjectModal from "./ProjectModal";
import {
  FolderKanban,
  Plus,
  Search,
  Star,
  CheckCircle2,
  AlertCircle,
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type ProjectsManagerProps = {
  projects: Project[];
};

export default function ProjectsManager({
  projects: initialProjects,
}: ProjectsManagerProps) {
  const [projects, setProjects] = useState(initialProjects);

  const [search, setSearch] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  // State pagination/slider untuk kartu proyek
  const [currentPage, setCurrentPage] = useState(0);
  const PROJECTS_PER_SLIDE = 3;

  const [modalMode, setModalMode] = useState<ModalMode | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const filteredProjects = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return [...projects]
      .filter((project) => {
        if (!keyword) return true;

        return (
          project.title.toLowerCase().includes(keyword) ||
          project.description?.toLowerCase().includes(keyword) ||
          project.role?.toLowerCase().includes(keyword) ||
          project.tech_stack?.some((tech) =>
            tech.toLowerCase().includes(keyword)
          )
        );
      })
      .filter((project) => {
        if (!featuredOnly) return true;

        return project.is_featured === true;
      })
      .sort((a, b) => {
        if (a.sort_order !== b.sort_order) {
          return a.sort_order - b.sort_order;
        }

        return (
          new Date(b.created_at ?? 0).getTime() -
          new Date(a.created_at ?? 0).getTime()
        );
      });
  }, [projects, search, featuredOnly]);

  // Hitung jumlah total slide yang dibutuhkan
  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_SLIDE);

  // Potong array data sesuai slide aktif
  const displayedProjects = useMemo(() => {
    const start = currentPage * PROJECTS_PER_SLIDE;
    return filteredProjects.slice(start, start + PROJECTS_PER_SLIDE);
  }, [filteredProjects, currentPage]);

  const handleNextSlide = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  function openCreateModal() {
    setSelectedProject(null);
    setModalMode("create");
    setError("");
    setMessage("");
  }

  function openEditModal(project: Project) {
    setSelectedProject(project);
    setModalMode("edit");
    setError("");
    setMessage("");
  }

  function openDeleteModal(project: Project) {
    setSelectedProject(project);
    setModalMode("delete");
    setError("");
    setMessage("");
  }

  function closeModal() {
    if (loading) return;

    setModalMode(null);
    setSelectedProject(null);
  }

  function handleSaved(project: Project) {
    setProjects((current) => {
      const exists = current.some((item) => item.id === project.id);

      if (exists) {
        return current.map((item) => (item.id === project.id ? project : item));
      }

      return [project, ...current];
    });

    setModalMode(null);
    setSelectedProject(null);
    setMessage(
      selectedProject
        ? "Project berhasil diperbarui."
        : "Project berhasil ditambahkan."
    );
  }

  function handleDeleted(projectId: string) {
    setProjects((current) =>
      current.filter((project) => project.id !== projectId)
    );

    setModalMode(null);
    setSelectedProject(null);
    setMessage("Project berhasil dihapus.");
  }

  return (
    <div className="w-full space-y-8 rounded-3xl border border-slate-800/60 bg-[#0d1117] p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
      {/* Header Dashboard */}
      <div className="flex flex-col gap-4 border-b border-slate-800/60 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/40 px-3 py-1 font-mono text-xs text-cyan-400 mb-2">
            <FolderKanban className="h-3.5 w-3.5" />
            <span>Console / Projects</span>
          </div>

          <h1 className="font-mono text-2xl font-bold tracking-tight text-slate-100 uppercase">
            Projects Portfolio
          </h1>

          <p className="mt-1 font-mono text-xs text-slate-400">
            Kelola repositori karya, teknologi pendukung, urutan prioritas, dan tayangan publik.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Alert Banners */}
      {message && (
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4 font-mono text-xs text-emerald-400 animate-in fade-in duration-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-950/30 p-4 font-mono text-xs text-rose-400 animate-in fade-in duration-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total Projects"
          value={projects.length}
          icon={Layers}
        />
        <StatCard
          label="Featured Projects"
          value={projects.filter((project) => project.is_featured).length}
          icon={Star}
          accent
        />
        <StatCard
          label="Filtered Results"
          value={filteredProjects.length}
          icon={Sparkles}
        />
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#161b22]/60 p-4 shadow-inner">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(0); // Reset slide ke awal saat mengetik pencarian
              }}
              placeholder="Search by title, tech stack, or role..."
              className="w-full rounded-xl border border-slate-800 bg-[#0d1117] py-2.5 pl-10 pr-4 font-mono text-xs text-slate-200 placeholder-slate-500 outline-none transition duration-200 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/60"
            />
          </div>

          {/* Featured Toggle Button */}
          <button
            type="button"
            onClick={() => {
              setFeaturedOnly((value) => !value);
              setCurrentPage(0); // Reset slide ke awal saat toggle filter
            }}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-semibold transition duration-200 ${
              featuredOnly
                ? "border-cyan-500/50 bg-cyan-950/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                : "border-slate-800 bg-[#0d1117] text-slate-400 hover:border-slate-700 hover:text-slate-200"
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                featuredOnly ? "fill-cyan-400 text-cyan-400" : "text-slate-500"
              }`}
            />
            <span>{featuredOnly ? "Featured Only" : "All Projects"}</span>
          </button>
        </div>
      </div>

      {/* Project Grid / Slider Navigation */}
      {filteredProjects.length === 0 ? (
        <EmptyState onAddProject={openCreateModal} />
      ) : (
        <div className="space-y-4">
          {/* Grid Konten Terbatas (Max 3 Item) */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {displayedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={() => openEditModal(project)}
                onDelete={() => openDeleteModal(project)}
              />
            ))}
          </div>

          {/* Navigasi Control Slide (Otomatis Tampil Jika Proyek > 3) */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-800/80 pt-4">
              <span className="font-mono text-xs text-slate-400">
                Slide {currentPage + 1} of {totalPages}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  disabled={currentPage === 0}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#070a0f] text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 disabled:opacity-40 disabled:hover:border-slate-800 disabled:hover:bg-[#070a0f]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Dot Indicators */}
                <div className="flex gap-1.5 px-2">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentPage(index)}
                      className={`h-2 rounded-full transition-all ${
                        currentPage === index
                          ? "w-6 bg-cyan-500"
                          : "w-2 bg-slate-800 hover:bg-slate-700"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  disabled={currentPage === totalPages - 1}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#070a0f] text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 disabled:opacity-40 disabled:hover:border-slate-800 disabled:hover:bg-[#070a0f]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal Container */}
      {modalMode && (
        <ProjectModal
          mode={modalMode}
          project={selectedProject}
          onClose={closeModal}
          onSaved={handleSaved}
          onDeleted={handleDeleted}
          setLoading={setLoading}
          loading={loading}
        />
      )}
    </div>
  );
}