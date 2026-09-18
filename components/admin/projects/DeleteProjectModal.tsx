import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Project } from "./types";
import { AlertTriangle, X, Loader2 } from "lucide-react";

type DeleteProjectModalProps = {
  project: Project | null;
  onClose: () => void;
  onDeleted: (projectId: string) => void;
  setLoading: (value: boolean) => void;
  loading: boolean;
};

export default function DeleteProjectModal({
  project,
  onClose,
  onDeleted,
  setLoading,
  loading,
}: DeleteProjectModalProps) {
  const [error, setError] = useState("");

  async function handleDelete() {
    if (!project) return;

    setLoading(true);
    setError("");

    const supabase = createClient();

    try {
      const paths =
        project.screenshots
          ?.map((url) => {
            const marker = "/storage/v1/object/public/portfolio/";
            const index = url.indexOf(marker);

            if (index === -1) return null;

            return decodeURIComponent(url.substring(index + marker.length));
          })
          .filter((path): path is string => Boolean(path)) ?? [];

      if (paths.length > 0) {
        const { error: storageError } = await supabase.storage
          .from("portfolio")
          .remove(paths);

        if (storageError) {
          throw new Error(
            `Gagal menghapus screenshot: ${storageError.message}`
          );
        }
      }

      const { error: deleteError } = await supabase
        .from("projects")
        .delete()
        .eq("id", project.id);

      if (deleteError) {
        throw new Error(`Gagal menghapus project: ${deleteError.message}`);
      }

      onDeleted(project.id);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal menghapus project."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-[#0d1117] p-6 shadow-xl">
        {/* Tombol Close */}
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 disabled:opacity-50"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header Icon + Judul */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500">
            <AlertTriangle className="h-5 w-5" />
          </div>

          <div className="pr-6">
            <h3 className="text-base font-semibold text-slate-100">
              Hapus Project
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Apakah Anda yakin ingin menghapus{" "}
              <span className="font-medium text-slate-200">
                "{project?.title}"
              </span>
              ? Tindakan ini akan menghapus proyek beserta screenshot terkait secara permanen.
            </p>
          </div>
        </div>

        {/* Pesan Error */}
        {error && (
          <div className="mt-4 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-xs text-rose-400">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white disabled:opacity-50"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-rose-500 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Menghapus...</span>
              </>
            ) : (
              <span>Hapus Project</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}