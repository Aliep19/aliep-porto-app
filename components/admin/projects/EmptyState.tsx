import { FolderKanban, Plus } from "lucide-react";

type EmptyStateProps = {
  onAddProject?: () => void;
  hasProjects?: boolean;
};

export default function EmptyState({
  onAddProject,
  hasProjects = false,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-800/80 bg-[#171a21]/50 px-6 py-16 text-center backdrop-blur-sm">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-[#1b2838] text-slate-500">
        <FolderKanban className="h-6 w-6" />
      </div>

      <h2 className="mt-4 font-mono text-sm font-bold text-slate-200">
        {hasProjects ? "Data tidak ditemukan" : "Belum ada project"}
      </h2>

      <p className="mx-auto mt-1 max-w-md font-mono text-xs text-slate-500">
        {hasProjects
          ? "Coba gunakan kata kunci pencarian yang lain."
          : "Tambahkan project pertama untuk mulai membangun portfolio kamu."}
      </p>
    </div>
  );
}
