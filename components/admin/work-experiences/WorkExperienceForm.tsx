"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { AlertCircle, Calendar, Briefcase, Building, FileText, Loader2, Save } from "lucide-react";
import type { WorkExperience } from "./WorkExperiencesManager";

type Props = {
  mode: "create" | "edit";
  item: WorkExperience | null;
  onClose: () => void;
  onSaved: (
    item: WorkExperience,
    mode: "create" | "edit",
  ) => void;
};

export default function WorkExperienceForm({
  mode,
  item,
  onClose,
  onSaved,
}: Props) {
  const [companyName, setCompanyName] = useState(item?.company_name ?? "");
  const [role, setRole] = useState(item?.role ?? "");
  const [employmentType, setEmploymentType] = useState(
    item?.employment_type ?? "",
  );
  const [startDate, setStartDate] = useState(item?.start_date ?? "");
  const [endDate, setEndDate] = useState(item?.end_date ?? "");
  const [isCurrent, setIsCurrent] = useState(item?.is_current ?? false);
  const [description, setDescription] = useState(item?.description ?? "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!companyName.trim() || !role.trim() || !startDate) {
      setError("Perusahaan, posisi, dan tanggal mulai wajib diisi.");
      return;
    }

    if (!isCurrent && endDate && endDate < startDate) {
      setError("Tanggal selesai tidak boleh sebelum tanggal mulai.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const payload = {
      company_name: companyName.trim(),
      role: role.trim(),
      employment_type: employmentType || null,
      start_date: startDate,
      end_date: isCurrent ? null : endDate || null,
      is_current: isCurrent,
      description: description.trim() || null,
    };

    try {
      if (mode === "create") {
        const { data, error: insertError } = await supabase
          .from("work_experiences")
          .insert(payload)
          .select()
          .single();

        if (insertError) throw insertError;

        onSaved(data as WorkExperience, "create");
      } else {
        if (!item?.id) throw new Error("ID pengalaman kerja tidak ditemukan.");

        const { data, error: updateError } = await supabase
          .from("work_experiences")
          .update(payload)
          .eq("id", item.id)
          .select()
          .single();

        if (updateError) throw updateError;

        onSaved(data as WorkExperience, "edit");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menyimpan pengalaman kerja.",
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

      {/* Company & Role Information */}
      <section className="space-y-4">
        <SectionTitle icon={Building}>Employment Information</SectionTitle>

        <div className="grid gap-4 sm:grid-cols-2">
          <InputField
            label="Company Name"
            value={companyName}
            onChange={setCompanyName}
            placeholder="e.g. PT. Kayaba Indonesia"
            required
          />

          <InputField
            label="Job Title / Role"
            value={role}
            onChange={setRole}
            placeholder="e.g. Fullstack Web Developer"
            required
          />

          <div className="sm:col-span-2">
            <label className="mb-1.5 block font-mono text-xs font-semibold text-slate-300">
              Employment Type
            </label>

            <select
              value={employmentType}
              onChange={(event) => setEmploymentType(event.target.value)}
              className="w-full rounded-lg border border-slate-700/80 bg-[#1b2838] px-3.5 py-2.5 font-mono text-xs text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
            >
              <option value="" className="bg-[#171a21] text-slate-400">
                Pilih tipe pekerjaan
              </option>
              <option value="Full-time" className="bg-[#171a21]">Full-time</option>
              <option value="Part-time" className="bg-[#171a21]">Part-time</option>
              <option value="Internship" className="bg-[#171a21]">Internship</option>
              <option value="Freelance" className="bg-[#171a21]">Freelance</option>
              <option value="Contract" className="bg-[#171a21]">Contract</option>
              <option value="Self-employed" className="bg-[#171a21]">Self-employed</option>
            </select>
          </div>
        </div>
      </section>

      {/* Employment Period */}
      <section className="space-y-4 border-t border-slate-800/80 pt-5">
        <SectionTitle icon={Calendar}>Employment Period</SectionTitle>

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

        {/* Checkbox Current Job */}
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
              I currently work here
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Centang jika Anda masih aktif bekerja di posisi ini.
            </p>
          </div>
        </label>
      </section>

      {/* Description */}
      <section className="space-y-4 border-t border-slate-800/80 pt-5">
        <SectionTitle icon={FileText}>Description & Responsibilities</SectionTitle>

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={4}
          placeholder="Jelaskan peran, tanggung jawab, serta proyek yang pernah Anda selesaikan..."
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
              <span>{mode === "create" ? "Create Experience" : "Save Changes"}</span>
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