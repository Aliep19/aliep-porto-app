"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  GraduationCap,
  X,
  BookOpen,
  Award,
  CheckCircle2,
} from "lucide-react";

import EducationCard from "./EducationCard";
import EducationModal from "./EducationModal";
import EducationDeleteModal from "./EducationDeleteModal";

export type Education = {
  id: string;
  institution: string;
  degree: string;
  start_date: string;
  end_date: string | null;
  gpa: string | null;
  description: string | null;
};

type EducationsManagerProps = {
  initialEducations: Education[];
};

type ModalType = "create" | "edit" | "delete" | null;

export default function EducationsManager({
  initialEducations,
}: EducationsManagerProps) {
  const [educations, setEducations] =
    useState<Education[]>(initialEducations);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<ModalType>(null);
  const [selected, setSelected] = useState<Education | null>(null);
  const [message, setMessage] = useState("");

  const filteredEducations = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return educations
      .filter((item) =>
        [
          item.institution,
          item.degree,
          item.description ?? "",
        ].some((value) => value.toLowerCase().includes(keyword))
      )
      .sort(
        (a, b) =>
          new Date(b.start_date).getTime() -
          new Date(a.start_date).getTime()
      );
  }, [educations, search]);

  const ongoingCount = educations.filter((item) => !item.end_date).length;
  const gpaCount = educations.filter(
    (item) => item.gpa && item.gpa.trim() !== ""
  ).length;

  function openCreate() {
    setSelected(null);
    setModal("create");
    setMessage("");
  }

  function openEdit(education: Education) {
    setSelected(education);
    setModal("edit");
    setMessage("");
  }

  function openDelete(education: Education) {
    setSelected(education);
    setModal("delete");
    setMessage("");
  }

  function closeModal() {
    setModal(null);
    setSelected(null);
  }

  function handleSaved(saved: Education, mode: "create" | "edit") {
    setEducations((current) => {
      const exists = current.some((item) => item.id === saved.id);

      return exists
        ? current.map((item) => (item.id === saved.id ? saved : item))
        : [saved, ...current];
    });

    closeModal();
    setMessage(
      mode === "create"
        ? "Riwayat pendidikan berhasil ditambahkan."
        : "Riwayat pendidikan berhasil diperbarui."
    );
  }

  function handleDeleted(id: string) {
    setEducations((current) => current.filter((item) => item.id !== id));
    closeModal();
    setMessage("Riwayat pendidikan berhasil dihapus.");
  }

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            Portfolio Management
          </span>
          <h1 className="mt-1 font-mono text-2xl font-black text-slate-100 sm:text-3xl">
            Educations
          </h1>
          <p className="mt-1 font-mono text-xs text-slate-400">
            Kelola riwayat pendidikan formal, gelar, institusi, dan IPK/GPA.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 font-mono text-xs font-bold text-black shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all hover:opacity-90 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] active:scale-95"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Add Education</span>
        </button>
      </div>

      {/* Success Notification */}
      {message && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-400 backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{message}</span>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          title="Total Educations"
          value={educations.length}
          icon={GraduationCap}
        />
        <MetricCard
          title="Ongoing Studies"
          value={ongoingCount}
          icon={BookOpen}
          highlight
        />
        <MetricCard
          title="With GPA / IPK"
          value={gpaCount}
          icon={Award}
        />
      </div>

      {/* Search Input */}
      <div className="relative rounded-xl border border-slate-800/80 bg-[#171a21] p-2 shadow-inner">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama institusi, gelar, atau jurusan..."
          className="w-full rounded-lg border border-transparent bg-[#1b2838] pl-10 pr-10 py-2.5 font-mono text-xs text-slate-200 placeholder-slate-500 outline-none transition focus:border-cyan-500/50 focus:bg-[#1f2f42]"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-[#1f2f42] hover:text-slate-200"
            title="Hapus pencarian"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Education List / Empty State */}
      {filteredEducations.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800/80 bg-[#171a21]/50 py-16 text-center backdrop-blur-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-[#1b2838] text-slate-500">
            <GraduationCap className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-mono text-sm font-bold text-slate-200">
            {educations.length === 0
              ? "Belum ada riwayat pendidikan"
              : "Data tidak ditemukan"}
          </h2>

          <p className="mt-1 font-mono text-xs text-slate-500">
            {educations.length === 0
              ? "Tambahkan riwayat pendidikan pertama kamu untuk membangun portofolio."
              : "Coba gunakan kata kunci pencarian yang lain."}
          </p>

          {educations.length === 0 && (
            <button
              type="button"
              onClick={openCreate}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 font-mono text-xs font-bold text-black shadow-[0_0_15px_rgba(6,182,212,0.3)] transition hover:opacity-90"
            >
              <Plus className="h-4 w-4 stroke-[3]" />
              <span>Tambah Pendidikan Pertama</span>
            </button>
          )}
        </div>
      ) : (
        <div className="mt-6 flex flex-col space-y-0 max-w-7xl">
          {filteredEducations.map((education, index) => (
            <EducationCard
              key={education.id}
              education={education}
              onEdit={openEdit}
              onDelete={openDelete}
              isLast={index === filteredEducations.length - 1}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {(modal === "create" || modal === "edit") && (
        <EducationModal
          mode={modal === "create" ? "create" : "edit"}
          item={selected}
          onClose={closeModal}
          onSaved={(saved, mode) => handleSaved(saved, mode)}
        />
      )}

      {modal === "delete" && selected && (
        <EducationDeleteModal
          item={selected}
          onClose={closeModal}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  );
}

function MetricCard({
  title,
  value,
  icon: Icon,
  highlight = false,
}: {
  title: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border p-4 transition-all ${highlight
          ? "border-cyan-500/30 bg-[#171a21] shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          : "border-slate-800/80 bg-[#171a21]"
        }`}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs font-medium text-slate-400">{title}</p>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/50 bg-[#1b2838] text-cyan-400">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-2 font-mono text-2xl font-black tracking-tight text-slate-100">
        {value}
      </p>
    </div>
  );
}