"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  AlertCircle,
  Award,
  Calendar,
  FileText,
  GraduationCap,
  Loader2,
  Save,
} from "lucide-react";
import type { Education } from "./EducationsManager";

type Props = {
  mode: "create" | "edit";
  item: Education | null;
  onClose: () => void;
  onSaved: (item: Education, mode: "create" | "edit") => void;
};

export default function EducationForm({
  mode,
  item,
  onClose,
  onSaved,
}: Props) {
  const [institution, setInstitution] = useState(item?.institution ?? "");
  const [degree, setDegree] = useState(item?.degree ?? "");
  const [gpa, setGpa] = useState(item?.gpa ?? "");
  const [startDate, setStartDate] = useState(item?.start_date ?? "");
  const [endDate, setEndDate] = useState(item?.end_date ?? "");
  const [isCurrent, setIsCurrent] = useState(item ? !item.end_date : false);
  const [description, setDescription] = useState(item?.description ?? "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!institution.trim() || !degree.trim() || !startDate) {
      setError("Institusi, gelar/jurusan, dan tanggal mulai wajib diisi.");
      return;
    }

    if (!isCurrent && endDate && endDate < startDate) {
      setError("Tanggal selesai tidak boleh sebelum tanggal mulai.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const payload = {
      institution: institution.trim(),
      degree: degree.trim(),
      gpa: gpa.trim() || null,
      start_date: startDate,
      end_date: isCurrent ? null : endDate || null,
      description: description.trim() || null,
    };

    try {
      if (mode === "create") {
        const { data, error: insertError } = await supabase
          .from("educations")
          .insert(payload)
          .select()
          .single();

        if (insertError) throw insertError;

        onSaved(data as Education, "create");
      } else {
        if (!item?.id) throw new Error("ID pendidikan tidak ditemukan.");

        const { data, error: updateError } = await supabase
          .from("educations")
          .update(payload)
          .eq("id", item.id)
          .select()
          .single();

        if (updateError) throw updateError;

        onSaved(data as Education, "edit");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal menyimpan data pendidikan."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-900/40 bg-red-950/30 px-4 py-3 font-mono text-xs text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Academic Information */}
      <section className="space-y-4">
        <SectionTitle icon={GraduationCap}>Academic Information</SectionTitle>

        <div className="grid gap-4 sm:grid-cols-2">
          <InputField
            label="Institution / University"
            value={institution}
            onChange={setInstitution}
            placeholder="e.g. Universitas Indonesia"
            required
          />

          <InputField
            label="Degree / Major"
            value={degree}
            onChange={setDegree}
            placeholder="e.g. Bachelor of Computer Science"
            required
          />

          <div className="sm:col-span-2">
            <InputField
              label="IPK / GPA (Optional)"
              value={gpa}
              onChange={setGpa}
              placeholder="e.g. 3.85 / 4.00"
            />
          </div>
        </div>
      </section>

      {/* Education Period */}
      <section className="space-y-4 border-t border-slate-800/80 pt-5">
        <SectionTitle icon={Calendar}>Education Period</SectionTitle>

        <div className="grid gap-4 sm:grid-cols-2">
          <InputField
            label="Start Date"
            type="date"
            value={startDate}
            onChange={setStartDate}
            required
          />

          <InputField
            label="End Date"
            type="date"
            value={endDate}
            onChange={setEndDate}
            disabled={isCurrent}
            min={startDate || undefined}
          />
        </div>

        {/* Checkbox Currently Studying */}
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-800 bg-[#1b2838]/60 p-3.5 transition hover:border-slate-700">
          <input
            type="checkbox"
            checked={isCurrent}
            onChange={(event) => {
              setIsCurrent(event.target.checked);
              if (event.target.checked) setEndDate("");
            }}
            className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-[#171a21] text-cyan-500 focus:ring-cyan-500/20 focus:ring-offset-0"
          />

          <div className="font-mono">
            <p className="text-xs font-bold text-slate-200">
              I currently study here
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Centang jika Anda masih aktif menempuh pendidikan di sini.
            </p>
          </div>
        </label>
      </section>

      {/* Description & Achievements */}
      <section className="space-y-4 border-t border-slate-800/80 pt-5">
        <SectionTitle icon={FileText}>Description & Achievements</SectionTitle>

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={4}
          placeholder="Jelaskan prestasi, kegiatan organisasi, publikasi, atau fokus studi Anda..."
          className="w-full rounded-lg border border-slate-700/80 bg-[#1b2838] p-3 font-mono text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
        />
      </section>

      {/* Modal Actions / Footer */}
      <div className="flex items-center justify-end gap-3 border-t border-slate-800/80 pt-5">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="rounded-lg border border-slate-700/80 bg-[#1b2838] px-4 py-2 font-mono text-xs font-semibold text-slate-300 transition hover:bg-[#233348] hover:text-slate-100 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 font-mono text-xs font-bold text-black shadow-[0_0_12px_rgba(6,182,212,0.3)] transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-3.5 w-3.5" />
              <span>
                {mode === "create" ? "Create Education" : "Save Changes"}
              </span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function SectionTitle({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
      <Icon className="h-4 w-4 text-cyan-500" />
      <h3>{children}</h3>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  disabled = false,
  min,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  min?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-xs font-semibold text-slate-300">
        {label}
        {required && <span className="ml-1 text-cyan-400">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        min={min}
        className="w-full rounded-lg border border-slate-700/80 bg-[#1b2838] px-3.5 py-2.5 font-mono text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-40 [color-scheme:dark]"
      />
    </div>
  );
}