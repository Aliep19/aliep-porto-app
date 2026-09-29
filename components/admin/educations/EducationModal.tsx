"use client";

import { Edit3, PlusCircle, X } from "lucide-react";
import EducationForm from "./EducationForm";
import type { Education } from "./EducationsManager";

type Props = {
  mode: "create" | "edit";
  item: Education | null;
  onClose: () => void;
  onSaved: (item: Education, mode: "create" | "edit") => void;
};

export default function EducationModal({
  mode,
  item,
  onClose,
  onSaved,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md transition-opacity">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-[#171a21] shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0e141d]/50 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/50 bg-slate-800/80 text-cyan-400 shadow-inner">
              {mode === "create" ? (
                <PlusCircle className="h-5 w-5" />
              ) : (
                <Edit3 className="h-5 w-5" />
              )}
            </div>
            <div>
              <h2 className="font-mono text-base font-bold text-slate-100 sm:text-lg">
                {mode === "create" ? "Add Education" : "Edit Education"}
              </h2>
              <p className="font-mono text-xs text-slate-400">
                Lengkapi informasi riwayat pendidikan kamu.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/60 bg-[#1b2838] text-slate-400 transition hover:border-cyan-500/40 hover:text-cyan-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body / Form Container */}
        <div className="max-h-[calc(100vh-160px)] overflow-y-auto p-6 text-slate-200">
          <EducationForm
            mode={mode}
            item={item}
            onClose={onClose}
            onSaved={onSaved}
          />
        </div>
      </div>
    </div>
  );
}