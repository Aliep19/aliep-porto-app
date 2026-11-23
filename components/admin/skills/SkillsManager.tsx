
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  X,
  Code2,
  Layers,
  FolderKanban,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import SkillCard from "./SkillCard";
import SkillModal from "./SkillModal";
import SkillDeleteModal from "./SkillDeleteModal";

export type Skill = {
  id: string;
  name: string;
  category: string;
  proficiency_level: string | null;
};

type Props = {
  initialSkills: Skill[];
};

type ModalType = "create" | "edit" | "delete" | null;

export default function SkillsManager({ initialSkills }: Props) {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<ModalType>(null);
  const [selected, setSelected] = useState<Skill | null>(null);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const supabase = useMemo(() => createClient(), []);

  // =====================================================
  // REFRESH DATA
  // =====================================================

  async function refreshSkills() {
    setRefreshing(true);
    setErrorMessage("");

    try {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .order("category", { ascending: true })
        .order("name", { ascending: true });

      if (error) throw error;

      setSkills(data ?? []);
    } catch (error) {
      console.error("Gagal mengambil data skills:", error);

      setErrorMessage("Gagal memperbarui data skills.");
    } finally {
      setRefreshing(false);
    }
  }

  // =====================================================
  // FILTER & GROUP SKILLS
  // =====================================================

  const filteredSkills = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return skills
      .filter((skill) =>
        [skill.name, skill.category].some((value) =>
          value.toLowerCase().includes(keyword)
        )
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [skills, search]);

  const categories = useMemo(
    () => [...new Set(skills.map((skill) => skill.category))],
    [skills]
  );

  const groupedSkills = useMemo(() => {
    return filteredSkills.reduce<Record<string, Skill[]>>(
      (groups, skill) => {
        if (!groups[skill.category]) {
          groups[skill.category] = [];
        }

        groups[skill.category].push(skill);

        return groups;
      },
      {}
    );
  }, [filteredSkills]);

  // =====================================================
  // MODAL HANDLERS
  // =====================================================

  function openCreate() {
    setSelected(null);
    setMessage("");
    setErrorMessage("");
    setModal("create");
  }

  function openEdit(skill: Skill) {
    setSelected(skill);
    setMessage("");
    setErrorMessage("");
    setModal("edit");
  }

  function openDelete(skill: Skill) {
    setSelected(skill);
    setMessage("");
    setErrorMessage("");
    setModal("delete");
  }

  function closeModal() {
    setModal(null);
    setSelected(null);
  }

  // =====================================================
  // CRUD SUCCESS HANDLERS
  // =====================================================

  async function handleSaved() {
    await refreshSkills();

    setMessage(
      modal === "create"
        ? "Skill berhasil ditambahkan."
        : "Skill berhasil diperbarui."
    );

    closeModal();
  }

  async function handleDeleted() {
    await refreshSkills();

    setMessage("Skill berhasil dihapus.");

    closeModal();
  }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            Portfolio Management
          </span>

          <h1 className="mt-1 font-mono text-2xl font-black text-slate-100 sm:text-3xl">
            Skills
          </h1>

          <p className="mt-1 font-mono text-xs text-slate-400">
            Kelola keahlian, kategori, dan icon teknologi yang kamu kuasai.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 font-mono text-xs font-bold text-black shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all hover:opacity-90 active:scale-95"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          Add Skill
        </button>
      </div>

      {/* Notification Success */}
      {message && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />

          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
            className="ml-auto text-emerald-400/70 hover:text-emerald-300"
            aria-label="Tutup notifikasi"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Notification Error */}
      {errorMessage && (
        <div className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />

          <span>{errorMessage}</span>

          <button
            type="button"
            onClick={() => setErrorMessage("")}
            className="ml-auto text-red-400/70 hover:text-red-300"
            aria-label="Tutup notifikasi"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search */}
      <div className="relative rounded-xl border border-slate-800/80 bg-[#171a21] p-2 shadow-inner">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Cari nama skill atau kategori..."
          className="w-full rounded-lg border border-transparent bg-[#1b2838] py-2.5 pl-10 pr-10 font-mono text-xs text-slate-200 outline-none transition placeholder:text-slate-500 focus:border-cyan-500/50 focus:bg-[#1f2f42]"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-200"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Skill List */}
      {refreshing ? (
        <div className="rounded-xl border border-slate-800/80 bg-[#171a21] py-12 text-center">
          <p className="font-mono text-xs text-slate-400">
            Memperbarui data skills...
          </p>
        </div>
      ) : filteredSkills.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800/80 bg-[#171a21]/50 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-[#1b2838] text-slate-500">
            <Code2 className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-mono text-sm font-bold text-slate-200">
            {skills.length === 0
              ? "Belum ada skill"
              : "Skill tidak ditemukan"}
          </h2>

          <p className="mt-1 font-mono text-xs text-slate-500">
            {skills.length === 0
              ? "Tambahkan skill pertama untuk melengkapi portfolio."
              : "Coba gunakan kata kunci pencarian lainnya."}
          </p>

          {skills.length === 0 && (
            <button
              type="button"
              onClick={openCreate}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 font-mono text-xs font-bold text-black"
            >
              <Plus className="h-4 w-4" />
              Tambah Skill Pertama
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-7">
          {Object.entries(groupedSkills).map(([category, items]) => (
            <section key={category}>
              <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-cyan-500" />

                  <h2 className="font-mono text-sm font-bold text-slate-200">
                    {category}
                  </h2>
                </div>

                <span className="rounded-md border border-slate-700/60 bg-[#1b2838] px-2 py-1 font-mono text-[10px] text-slate-400">
                  {items.length} SKILLS
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    onEdit={openEdit}
                    onDelete={openDelete}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <SkillModal
        isOpen={modal === "create" || modal === "edit"}
        skill={selected}
        onClose={closeModal}
        onSuccess={handleSaved}
      />

      {/* Delete Modal */}
      <SkillDeleteModal
        isOpen={modal === "delete"}
        skill={selected}
        onClose={closeModal}
        onSuccess={handleDeleted}
      />
    </div>
  );
}

// =====================================================
// METRIC CARD
// =====================================================

function MetricCard({
  title,
  value,
  icon: Icon,
  highlight = false,
}: {
  title: string;
  value: number;
  icon: LucideIcon;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 transition ${
        highlight
          ? "border-cyan-500/30 bg-[#171a21] shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          : "border-slate-800/80 bg-[#171a21]"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-slate-400">{title}</p>

        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/50 bg-[#1b2838] text-cyan-400">
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <p className="mt-2 font-mono text-2xl font-black text-slate-100">
        {value}
      </p>
    </div>
  );
}
