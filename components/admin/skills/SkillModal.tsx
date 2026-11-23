
"use client";

import { X } from "lucide-react";
import SkillForm, { type Skill } from "./SkillForm";

type SkillModalProps = {
  isOpen: boolean;
  skill: Skill | null;
  onClose: () => void;
  onSuccess: () => void;
};

export default function SkillModal({
  isOpen,
  skill,
  onClose,
  onSuccess,
}: SkillModalProps) {
  if (!isOpen) return null;

  const isEdit = Boolean(skill);

  const handleSuccess = () => {
    onSuccess();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#151e27] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {isEdit ? "Edit Skill" : "Tambah Skill"}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {isEdit
                ? "Perbarui informasi dan icon skill."
                : "Tambahkan skill baru ke portfolio kamu."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
            aria-label="Tutup modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="max-h-[75vh] overflow-y-auto p-6">
          <SkillForm
            skill={skill}
            onSuccess={handleSuccess}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}
