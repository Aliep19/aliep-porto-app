"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { FolderUp, FileText, Image as ImageIcon, Upload, ExternalLink, CheckCircle2, AlertCircle } from "lucide-react";

type ProfileMediaProps = {
  avatarUrl: string;
  resumeUrl: string;
  avatarFile: File | null;
  resumeFile: File | null;
  onAvatarChange: (file: File | null) => void;
  onResumeChange: (file: File | null) => void;
};

export default function ProfileMedia({
  avatarUrl,
  resumeUrl,
  avatarFile,
  resumeFile,
  onAvatarChange,
  onResumeChange,
}: ProfileMediaProps) {
  const [avatarPreview, setAvatarPreview] = useState(avatarUrl);

  useEffect(() => {
    if (avatarFile) {
      const objectUrl = URL.createObjectURL(avatarFile);
      setAvatarPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }

    setAvatarPreview(avatarUrl);
  }, [avatarFile, avatarUrl]);

  function handleAvatarInput(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      return;
    }

    if (!["image/png", "image/webp"].includes(file.type)) {
      alert("Avatar hanya boleh PNG atau WEBP.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Ukuran avatar maksimal 2 MB.");
      event.target.value = "";
      return;
    }

    onAvatarChange(file);
  }

  function handleResumeInput(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      return;
    }

    if (file.type !== "application/pdf") {
      alert("Resume harus berupa file PDF.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Ukuran resume maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    onResumeChange(file);
  }

  return (
    <section className="relative w-full min-w-0 overflow-hidden rounded-xl border border-cyan-900/40 bg-[#171a21]/90 p-4 xs:p-5 sm:p-6 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-md">
      {/* Visual Retro Grid Accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#2a475e_1px,transparent_1px)] [background-size:16px_16px]"
        aria-hidden="true"
      />

      {/* Section Header */}
      <div className="relative z-10 mb-4 sm:mb-6 border-b border-slate-800/80 pb-3 sm:pb-4">
        <h2 className="flex items-center gap-2 font-mono text-sm sm:text-lg font-bold uppercase tracking-wider text-cyan-400 truncate">
          <FolderUp className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>Media Management</span>
        </h2>
        <p className="mt-0.5 font-mono text-[11px] sm:text-xs leading-tight sm:leading-relaxed text-slate-400">
          Kelola avatar dan resume yang digunakan pada portfolio.
        </p>
      </div>

      <div className="relative z-10 grid min-w-0 gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Avatar Section */}
        <div className="flex min-w-0 flex-col space-y-3 sm:space-y-4 rounded-lg border border-slate-800/80 bg-[#0e141d]/60 p-3.5 sm:p-5">
          <h3 className="flex items-center gap-2 border-b border-slate-800/60 pb-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
            <ImageIcon className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span>Profile Avatar</span>
          </h3>

          <div className="flex flex-col items-center gap-3.5 xs:flex-row xs:items-start sm:gap-5 pt-1">
            {/* Avatar Preview Ring */}
            <div className="relative group shrink-0">
              <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 opacity-50 blur-xs transition duration-300 group-hover:opacity-100" />
              <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0e141d] border-2 border-slate-800">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Profile avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-[10px] sm:text-xs text-slate-500">No Avatar</span>
                )}
              </div>
            </div>

            <div className="flex min-w-0 w-full flex-1 flex-col items-center text-center xs:items-start xs:text-left">
              <label
                htmlFor="avatar"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-2 font-mono text-xs font-bold text-black shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all hover:brightness-110 active:scale-95 xs:w-auto"
              >
                <Upload className="h-3.5 w-3.5 text-black shrink-0" />
                <span>Choose Avatar</span>
              </label>

              <input
                id="avatar"
                type="file"
                accept="image/png,image/webp"
                onChange={handleAvatarInput}
                className="hidden"
              />

              <p className="mt-1.5 font-mono text-[10px] sm:text-[11px] text-slate-500">
                PNG / WEBP · Maks. 2 MB
              </p>

              {avatarFile && (
                <div className="mt-2 flex max-w-full items-center gap-1.5 rounded border border-cyan-800/60 bg-cyan-950/50 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] text-cyan-300">
                  <CheckCircle2 className="h-3 w-3 text-cyan-400 shrink-0" />
                  <span className="min-w-0 truncate">{avatarFile.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Resume Section */}
        <div className="flex min-w-0 flex-col space-y-3 sm:space-y-4 rounded-lg border border-slate-800/80 bg-[#0e141d]/60 p-3.5 sm:p-5">
          <h3 className="flex items-center gap-2 border-b border-slate-800/60 pb-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
            <FileText className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span>Resume / CV</span>
          </h3>

          <div className="flex flex-1 flex-col justify-between min-w-0 rounded-lg border border-dashed border-slate-700/80 bg-[#0e141d] p-3 text-center sm:p-4">
            <div>
              {resumeFile ? (
                <div className="mb-3 flex min-w-0 items-center justify-center gap-1.5 sm:gap-2 rounded border border-cyan-800/60 bg-cyan-950/60 p-2 sm:p-2.5 font-mono text-[11px] sm:text-xs text-cyan-300">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan-400 shrink-0" />
                  <span className="min-w-0 truncate">File baru: {resumeFile.name}</span>
                </div>
              ) : resumeUrl ? (
                <div className="mb-3 flex min-w-0 items-center justify-center gap-1.5 sm:gap-2 rounded border border-slate-700/50 bg-slate-800/50 p-2 sm:p-2.5 font-mono text-[11px] sm:text-xs text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-400 shrink-0" />
                  <span className="truncate">Resume sudah diunggah</span>
                </div>
              ) : (
                <div className="mb-3 flex min-w-0 items-center justify-center gap-1.5 sm:gap-2 rounded border border-slate-800/80 bg-slate-900/50 p-2 sm:p-2.5 font-mono text-[11px] sm:text-xs text-slate-500">
                  <AlertCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-500 shrink-0" />
                  <span className="truncate">Belum ada resume terpasang</span>
                </div>
              )}
            </div>

            <div className="flex flex-col items-center gap-1.5 sm:gap-2">
              <label
                htmlFor="resume"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded border border-slate-700 bg-slate-800 px-3.5 py-2 font-mono text-xs font-semibold text-slate-200 transition-all hover:bg-slate-700 active:scale-95 xs:w-auto"
              >
                <Upload className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span>Choose Resume</span>
              </label>

              <input
                id="resume"
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleResumeInput}
                className="hidden"
              />

              <p className="font-mono text-[10px] sm:text-[11px] text-slate-500">
                PDF · Maks. 5 MB
              </p>
            </div>

            {resumeUrl && (
              <div className="mt-3 border-t border-slate-800/80 pt-2.5 sm:pt-3">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center justify-center gap-1.5 font-mono text-[11px] sm:text-xs text-cyan-400 hover:text-cyan-300 hover:underline transition-colors truncate"
                >
                  <span className="truncate">Lihat resume saat ini</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}