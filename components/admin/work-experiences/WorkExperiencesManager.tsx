"use client";

import { useMemo, useState } from "react";
import { BriefcaseBusiness, Plus, Search, CheckCircle2, Building2, UserCheck, History } from "lucide-react";

import WorkExperienceCard from "./WorkExperienceCard";
import WorkExperienceModal from "./WorkExperienceModal";
import WorkExperienceDeleteModal from "./WorkExperienceDeleteModal";

export type WorkExperience = {
  id: string;
  company_name: string;
  role: string;
  employment_type: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean | null;
  description: string | null;
  created_at: string | null;
};

type Props = {
  workExperiences: WorkExperience[];
};

type ModalType = "create" | "edit" | "delete" | null;

export default function WorkExperiencesManager({
  workExperiences: initialData,
}: Props) {
  const [items, setItems] = useState(initialData);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<ModalType>(null);
  const [selected, setSelected] = useState<WorkExperience | null>(null);
  const [message, setMessage] = useState("");

  const filteredItems = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return items
      .filter((item) =>
        [
          item.company_name,
          item.role,
          item.employment_type ?? "",
        ].some((value) => value.toLowerCase().includes(keyword)),
      )
      .sort(
        (a, b) =>
          new Date(b.start_date).getTime() -
          new Date(a.start_date).getTime(),
      );
  }, [items, search]);

  const currentCount = items.filter(
    (item) => item.is_current,
  ).length;

  function openCreate() {
    setSelected(null);
    setModal("create");
    setMessage("");
  }

  function openEdit(item: WorkExperience) {
    setSelected(item);
    setModal("edit");
    setMessage("");
  }

  function openDelete(item: WorkExperience) {
    setSelected(item);
    setModal("delete");
    setMessage("");
  }

  function closeModal() {
    setModal(null);
    setSelected(null);
  }

  function handleSaved(
    saved: WorkExperience,
    mode: "create" | "edit",
  ) {
    setItems((current) => {
      const exists = current.some((item) => item.id === saved.id);

      return exists
        ? current.map((item) =>
            item.id === saved.id ? saved : item,
          )
        : [saved, ...current];
    });

    closeModal();
    setMessage(
      mode === "create"
        ? "Pengalaman kerja berhasil ditambahkan."
        : "Pengalaman kerja berhasil diperbarui.",
    );
  }

  function handleDeleted(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    closeModal();
    setMessage("Pengalaman kerja berhasil dihapus.");
  }

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end border-b border-slate-800/80 pb-5">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">
            Portfolio Management
          </span>
          <h1 className="mt-1 font-mono text-2xl font-black text-slate-100 sm:text-3xl">
            Work Experiences
          </h1>
          <p className="mt-1 font-mono text-xs text-slate-400">
            Kelola riwayat pekerjaan dan jejak karir profesional kamu.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 font-mono text-xs font-bold text-black shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all hover:opacity-90 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] active:scale-95"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Add Experience</span>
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
          title="Total Experiences"
          value={items.length}
          icon={Building2}
        />
        <MetricCard
          title="Currently Working"
          value={currentCount}
          icon={UserCheck}
          highlight
        />
        <MetricCard
          title="Previous Experiences"
          value={items.length - currentCount}
          icon={History}
        />
      </div>

      {/* Search Input */}
      <div className="relative rounded-xl border border-slate-800/80 bg-[#171a21] p-2 shadow-inner">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Cari posisi, nama perusahaan, tipe pekerjaan..."
          className="w-full rounded-lg border border-transparent bg-[#1b2838] pl-10 pr-4 py-2.5 font-mono text-xs text-slate-200 placeholder-slate-500 outline-none transition focus:border-cyan-500/50 focus:bg-[#1f2f42]"
        />
      </div>

      {/* Experience List - Timeline View */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800/80 bg-[#171a21]/50 py-16 text-center backdrop-blur-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-[#1b2838] text-slate-500">
            <BriefcaseBusiness className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-mono text-sm font-bold text-slate-200">
            {items.length === 0
              ? "Belum ada pengalaman kerja"
              : "Data tidak ditemukan"}
          </h2>

          <p className="mt-1 font-mono text-xs text-slate-500">
            {items.length === 0
              ? "Tambahkan pengalaman kerja pertama kamu untuk membangun timeline."
              : "Coba gunakan kata kunci pencarian yang lain."}
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-0">
          {filteredItems.map((item, index) => (
            <WorkExperienceCard
              key={item.id}
              item={item}
              onEdit={() => openEdit(item)}
              onDelete={() => openDelete(item)}
              isLast={index === filteredItems.length - 1}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {(modal === "create" || modal === "edit") && (
        <WorkExperienceModal
          mode={modal}
          item={selected}
          onClose={closeModal}
          onSaved={handleSaved}
        />
      )}

      {modal === "delete" && selected && (
        <WorkExperienceDeleteModal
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
      className={`relative overflow-hidden rounded-xl border p-4 transition-all ${
        highlight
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