"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { WorkExperience } from "./WorkExperiencesManager";

type Props = {
  item: WorkExperience;
  onClose: () => void;
  onDeleted: (id: string) => void;
};

export default function WorkExperienceDeleteModal({
  item,
  onClose,
  onDeleted,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error: deleteError } = await supabase
      .from("work_experiences")
      .delete()
      .eq("id", item.id);

    if (deleteError) {
      setError(deleteError.message);
      setLoading(false);
      return;
    }

    onDeleted(item.id);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-xl font-bold text-red-600">
          !
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Delete Experience?
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Apakah kamu yakin ingin menghapus pengalaman sebagai{" "}
          <strong className="text-gray-800">{item.role}</strong> di{" "}
          <strong className="text-gray-800">{item.company_name}</strong>?
          Tindakan ini tidak dapat dibatalkan.
        </p>

        {error && (
          <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            Gagal menghapus data: {error}
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-xl border px-5 py-2.5 text-sm font-medium text-gray-700"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={loading}
            className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}