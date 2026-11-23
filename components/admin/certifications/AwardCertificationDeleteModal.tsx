"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AwardCertification } from "./AwardCertificationForm";

type Props = {
  isOpen: boolean;
  item: AwardCertification | null;
  onClose: () => void;
  onSuccess: () => void;
};

const BUCKET_NAME = "portfolio";

function isStoragePath(value: string | null) {
  return Boolean(value && !/^https?:\/\//i.test(value));
}

export default function AwardCertificationDeleteModal({
  isOpen,
  item,
  onClose,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen || !item) return null;

  const handleDelete = async () => {
    setLoading(true);
    setError("");

    const supabase = createClient();

    try {
      const { error: deleteError } = await supabase
        .from("awards_certifications")
        .delete()
        .eq("id", item.id);

      if (deleteError) throw deleteError;

      // Hapus file jika credential disimpan di Storage.
      if (isStoragePath(item.credential_url)) {
        const { error: storageError } = await supabase.storage
          .from(BUCKET_NAME)
          .remove([item.credential_url!]);

        if (storageError) {
          console.error("Gagal menghapus file Storage:", storageError);
        }
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menghapus data."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#151d26] p-6 shadow-2xl">
        <div className="mb-5 flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
            <AlertTriangle size={21} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <h2 className="text-lg font-semibold text-white">
          Hapus Credential?
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Apakah kamu yakin ingin menghapus{" "}
          <span className="font-medium text-white">{item.title}</span>?
          Data ini tidak dapat dikembalikan.
        </p>

        {error && (
          <p className="mt-4 rounded-lg border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-300">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400 disabled:opacity-50"
          >
            {loading && <Loader2 size={15} className="animate-spin" />}
            {loading ? "Menghapus..." : "Ya, Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}