"use client";

import { X } from "lucide-react";
import AwardCertificationForm, {
  AwardCertification,
} from "./AwardCertificationForm";

type Props = {
  isOpen: boolean;
  item: AwardCertification | null;
  onClose: () => void;
  onSuccess: () => void;
};

export default function AwardCertificationModal({
  isOpen,
  item,
  onClose,
  onSuccess,
}: Props) {
  if (!isOpen) return null;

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
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#151d26] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#151d26] px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {item ? "Edit Credential" : "Tambah Credential"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Kelola data penghargaan dan sertifikasi.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          <AwardCertificationForm
            item={item}
            onSuccess={handleSuccess}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}