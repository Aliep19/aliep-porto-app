"use client";

import { Award, CalendarDays, Edit3, GraduationCap, Trash2 } from "lucide-react";
import type { Education } from "./EducationsManager";

type EducationCardProps = {
  education: Education;
  onEdit: (education: Education) => void;
  onDelete: (education: Education) => void;
  isLast?: boolean;
};

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
    month: "short",
    year: "numeric",
  });
}

export default function EducationCard({
  education,
  onEdit,
  onDelete,
  isLast = false,
}: EducationCardProps) {
  const isOngoing = !education.end_date;

  const period = `${formatDate(education.start_date)} — ${
    isOngoing
      ? "Sekarang"
      : education.end_date
      ? formatDate(education.end_date)
      : "Tidak dicantumkan"
  }`;

  const handleEdit = () => onEdit(education);
  const handleDelete = () => onDelete(education);

  return (
    <div className="group relative flex gap-6 pl-2">
      {/* --- POHON / TIMELINE CONNECTOR --- */}
      <div className="relative flex flex-col items-center shrink-0">
        {/* Simpul Node (Dot) */}
        <div
          className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
            isOngoing
              ? "border-cyan-500/80 bg-[#171a21] text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)] ring-2 ring-cyan-500/20"
              : "border-slate-700/80 bg-[#171a21] text-slate-400 group-hover:border-cyan-500/50 group-hover:text-cyan-400"
          }`}
        >
          <GraduationCap className="h-4 w-4" />
        </div>

        {/* Batang / Garis Vertikal Pohon (Menyambung Penuh ke Bawah) */}
        {!isLast && (
          <div className="w-[2px] flex-1 bg-gradient-to-b from-slate-800 via-slate-800 to-slate-800/20 transition-colors group-hover:from-cyan-900/50 group-hover:to-slate-800" />
        )}
      </div>

      {/* --- KONTEN KARTU TIMELINE --- */}
      <div className="flex-1 pb-8">
        <div className="rounded-xl border border-slate-800/80 bg-[#171a21] p-5 shadow-lg backdrop-blur-md transition-all duration-200 hover:border-cyan-500/30 hover:shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
          {/* Header Degree & Institution */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="font-mono text-base font-bold tracking-wide text-slate-100 transition-colors group-hover:text-cyan-400">
                  {education.degree}
                </h3>

                {isOngoing && (
                  <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Ongoing
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm font-medium text-cyan-400/90">
                {education.institution}
              </p>
            </div>

            {/* Tombol Aksi (Edit & Delete) */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleEdit}
                aria-label="Edit education"
                className="flex items-center gap-1 rounded-md border border-slate-700/60 bg-[#1b2838] px-2.5 py-1.5 font-mono text-xs font-medium text-slate-300 transition hover:border-cyan-500/50 hover:bg-[#1f2f42] hover:text-cyan-400"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>

              <button
                onClick={handleDelete}
                aria-label="Delete education"
                className="flex items-center gap-1 rounded-md border border-red-900/30 bg-red-950/20 px-2.5 py-1.5 font-mono text-xs font-medium text-red-400 transition hover:border-red-500/50 hover:bg-red-950/40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>

          {/* Meta Info: IPK/GPA Badge & Periode */}
          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
            {education.gpa && (
              <span className="flex items-center gap-1.5 rounded border border-slate-700/50 bg-[#1b2838] px-2 py-0.5 text-slate-300">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                <span>IPK / GPA: {education.gpa}</span>
              </span>
            )}

            <div className="flex items-center gap-1.5 text-slate-400">
              <CalendarDays className="h-3.5 w-3.5 text-cyan-500/80" />
              <span>{period}</span>
            </div>
          </div>

          {/* Deskripsi / Catatan Tambahan */}
          {education.description && (
            <p
              className="mt-4 line-clamp-2 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-slate-300/90"
              title={education.description}
            >
              {education.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}