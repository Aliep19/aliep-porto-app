
"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Skill } from "./SkillForm";

type SkillDeleteModalProps = {
  isOpen: boolean;
  skill: Skill | null;
  onClose: () => void;
  onSuccess: () => void;
};

const BUCKET_NAME = "portfolio";

export default function SkillDeleteModal({
  isOpen,
  skill,
  onClose,
  onSuccess,
}: SkillDeleteModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen || !skill) return null;

  const handleDelete = async () => {
    if (!skill) return;

    setLoading(true);
    setError("");

    const supabase = createClient();

    try {
      // 1. Hapus data skill dari database
      const { error: deleteError } = await supabase
        .from("skills")
        .delete()
        .eq("id", skill.id);

      if (deleteError) {
        throw deleteError;
      }

      // 2. Hapus icon dari Supabase Storage
      if (skill.proficiency_level) {
        const { error: storageError } = await supabase.storage
          .from(BUCKET_NAME)
          .remove([skill.proficiency_level]);

        if (storageError) {
          console.error(
            "Gagal menghapus icon dari Supabase Storage:",
            storageError
          );
        }
      }

      // 3. Tutup modal dan refresh data
      onSuccess();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menghapus skill."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#151e27] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Hapus Skill
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Konfirmasi penghapusan data skill.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Tutup modal"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10">
              <AlertTriangle
                size={22}
                className="text-red-400"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">
                Apakah kamu yakin?
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Skill{" "}
                <span className="font-semibold text-white">
                  {skill.name}
                </span>{" "}
                akan dihapus secara permanen dari portfolio.
                File icon yang terkait juga akan dihapus dari Storage.
              </p>
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="mt-7 flex justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Batal
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Menghapus...
                </>
              ) : (
                <>
                  <Trash2 size={16} />
                  Hapus Skill
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
