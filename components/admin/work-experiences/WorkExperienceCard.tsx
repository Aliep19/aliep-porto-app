import { BriefcaseBusiness, CalendarDays, Edit3, Trash2 } from "lucide-react";
import type { WorkExperience } from "./WorkExperiencesManager";

type Props = {
    item: WorkExperience;
    onEdit: () => void;
    onDelete: () => void;
    isLast?: boolean; // Opsional: untuk menghilangkan garis penghubung di item terakhir
};

function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
        month: "short",
        year: "numeric",
    });
}

export default function WorkExperienceCard({
    item,
    onEdit,
    onDelete,
    isLast = false,
}: Props) {
    const period = `${formatDate(item.start_date)} — ${item.is_current
            ? "Sekarang"
            : item.end_date
                ? formatDate(item.end_date)
                : "Tidak dicantumkan"
        }`;

    return (
        <div className="relative flex gap-6 pl-2 group">
            {/* --- POHON / TIMELINE CONNECTOR --- */}
            <div className="relative flex flex-col items-center">
                {/* Simpul Node (Dot) */}
                <div
                    className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${item.is_current
                            ? "bg-[#171a21] border-cyan-500/80 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)] ring-2 ring-cyan-500/20"
                            : "bg-[#171a21] border-slate-700/80 text-slate-400 group-hover:border-cyan-500/50 group-hover:text-cyan-400"
                        }`}
                >
                    <BriefcaseBusiness className="h-4 w-4" />
                </div>

                {/* Batang / Garis Vertikal Pohon */}
                {!isLast && (
                    <div className="w-[2px] flex-1 bg-gradient-to-b from-slate-800 via-slate-800 to-slate-800/20 my-2 group-hover:from-cyan-900/50 group-hover:to-slate-800 transition-colors" />
                )}
            </div>

            {/* --- KONTEN KARTU TIMELINE --- */}
            <div className="flex-1 pb-8">
                <div className="rounded-xl border border-slate-800/80 bg-[#171a21] p-5 shadow-lg backdrop-blur-md transition-all duration-200 hover:border-cyan-500/30 hover:shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
                    {/* Header Role & Status */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <div className="flex items-center gap-2.5">
                                <h3 className="font-mono text-base font-bold tracking-wide text-slate-100 group-hover:text-cyan-400 transition-colors">
                                    {item.role}
                                </h3>

                                {item.is_current && (
                                    <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        Current
                                    </span>
                                )}
                            </div>

                            <p className="mt-1 text-sm font-medium text-cyan-400/90">
                                {item.company_name}
                            </p>
                        </div>

                        {/* Tombol Aksi (Edit & Delete) */}
                        <div className="flex items-center gap-1.5">
                            <button
                                onClick={onEdit}
                                aria-label="Edit experience"
                                className="flex items-center gap-1 rounded-md border border-slate-700/60 bg-[#1b2838] px-2.5 py-1.5 text-xs font-mono font-medium text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-[#1f2f42]"
                            >
                                <Edit3 className="h-3.5 w-3.5" />
                                <span>Edit</span>
                            </button>

                            <button
                                onClick={onDelete}
                                aria-label="Delete experience"
                                className="flex items-center gap-1 rounded-md border border-red-900/30 bg-red-950/20 px-2.5 py-1.5 text-xs font-mono font-medium text-red-400 transition hover:border-red-500/50 hover:bg-red-950/40"
                            >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Delete</span>
                            </button>
                        </div>
                    </div>

                    {/* Meta Info: Jenis Pekerjaan & Periode */}
                    <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                        {item.employment_type && (
                            <span className="rounded bg-[#1b2838] px-2 py-0.5 text-slate-300 border border-slate-700/50">
                                {item.employment_type}
                            </span>
                        )}

                        <div className="flex items-center gap-1.5 text-slate-400">
                            <CalendarDays className="h-3.5 w-3.5 text-cyan-500/80" />
                            <span>{period}</span>
                        </div>
                    </div>

                    {/* Deskripsi */}
                    {item.description && (
                        <p
                            className="mt-4 line-clamp-2 text-xs leading-relaxed text-slate-300/90 border-t border-slate-800/80 pt-3"
                            title={item.description} // Menampilkan teks lengkap saat hover
                        >
                            {item.description}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}