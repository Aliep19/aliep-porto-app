"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

export type AwardCertification = {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url: string | null;
  type: string;
};

type CredentialMode = "link" | "upload";

type AwardCertificationFormProps = {
  item?: AwardCertification | null;
  onSuccess: () => void;
  onCancel: () => void;
};

const BUCKET_NAME = "portfolio";
const STORAGE_FOLDER = "awards-certifications";
const MAX_FILE_SIZE = 2 * 1024 * 1024;

const TYPES = [
  { value: "certification", label: "Certification" },
  { value: "award", label: "Award" },
];

const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

function isExternalUrl(value: string | null | undefined) {
  return Boolean(value && /^https?:\/\//i.test(value));
}

export default function AwardCertificationForm({
  item,
  onSuccess,
  onCancel,
}: AwardCertificationFormProps) {
  const supabase = useMemo(() => createClient(), []);

  const [title, setTitle] = useState(item?.title ?? "");
  const [issuer, setIssuer] = useState(item?.issuer ?? "");
  const [issueDate, setIssueDate] = useState(item?.issue_date ?? "");
  const [type, setType] = useState(item?.type ?? "certification");

  const [credentialMode, setCredentialMode] = useState<CredentialMode>(
    item?.credential_url && !isExternalUrl(item.credential_url)
      ? "upload"
      : "link"
  );

  const [credentialLink, setCredentialLink] = useState(
    isExternalUrl(item?.credential_url) ? item?.credential_url ?? "" : ""
  );

  const [credentialFile, setCredentialFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Ambil preview gambar lama dari Storage ketika sedang edit.
  useEffect(() => {
    if (
      item?.credential_url &&
      !isExternalUrl(item.credential_url)
    ) {
      const { data } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(item.credential_url);

      setPreview(data.publicUrl);
    } else {
      setPreview(null);
    }
  }, [item, supabase]);

  // Preview gambar baru yang dipilih.
  useEffect(() => {
    if (!credentialFile) return;

    const objectUrl = URL.createObjectURL(credentialFile);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [credentialFile]);

  const handleFileChange = (file: File | null) => {
    setError("");

    if (!file) {
      setCredentialFile(null);

      if (
        item?.credential_url &&
        !isExternalUrl(item.credential_url)
      ) {
        const { data } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(item.credential_url);

        setPreview(data.publicUrl);
      } else {
        setPreview(null);
      }

      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Format gambar harus PNG, JPG, atau WebP.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Ukuran gambar maksimal 2 MB.");
      return;
    }

    setCredentialFile(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !issuer.trim() || !issueDate || !type) {
      setError("Mohon lengkapi semua field wajib.");
      return;
    }

    if (credentialMode === "link" && credentialLink.trim()) {
      try {
        const parsedUrl = new URL(credentialLink.trim());

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          setError("Link harus menggunakan HTTP atau HTTPS.");
          return;
        }
      } catch {
        setError("Format link credential tidak valid.");
        return;
      }
    }

    if (
      credentialMode === "upload" &&
      !credentialFile &&
      !(item?.credential_url && !isExternalUrl(item.credential_url))
    ) {
      setError("Silakan upload gambar sertifikat terlebih dahulu.");
      return;
    }

    setLoading(true);

    let uploadedPath: string | null = null;

    try {
      let credentialValue: string | null = null;

      if (credentialMode === "link") {
        credentialValue = credentialLink.trim() || null;
      }

      if (credentialMode === "upload") {
        if (credentialFile) {
          const extension =
            credentialFile.name.split(".").pop()?.toLowerCase() || "webp";

          const filePath = `${STORAGE_FOLDER}/${crypto.randomUUID()}.${extension}`;

          const { error: uploadError } = await supabase.storage
            .from(BUCKET_NAME)
            .upload(filePath, credentialFile, {
              cacheControl: "3600",
              upsert: false,
              contentType: credentialFile.type,
            });

          if (uploadError) throw uploadError;

          uploadedPath = filePath;
          credentialValue = filePath;
        } else {
          credentialValue = item?.credential_url ?? null;
        }
      }

      const payload = {
        title: title.trim(),
        issuer: issuer.trim(),
        issue_date: issueDate,
        type,
        credential_url: credentialValue,
      };

      const { error: saveError } = item
        ? await supabase
            .from("awards_certifications")
            .update(payload)
            .eq("id", item.id)
        : await supabase
            .from("awards_certifications")
            .insert(payload);

      if (saveError) throw saveError;

      // Hapus file lama jika credential diganti atau diubah menjadi link.
      const oldCredential = item?.credential_url;

      if (
        oldCredential &&
        !isExternalUrl(oldCredential) &&
        oldCredential !== credentialValue
      ) {
        const { error: removeError } = await supabase.storage
          .from(BUCKET_NAME)
          .remove([oldCredential]);

        if (removeError) {
          console.error("Gagal menghapus file credential lama:", removeError);
        }
      }

      onSuccess();
    } catch (err) {
      // Bersihkan file baru jika proses penyimpanan database gagal.
      if (uploadedPath) {
        await supabase.storage.from(BUCKET_NAME).remove([uploadedPath]);
      }

      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menyimpan data."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Title <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Contoh: AWS Cloud Practitioner"
          className="w-full rounded-lg border border-white/10 bg-[#111820] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
          required
        />
      </div>

      {/* Issuer */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Issuer / Penerbit <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={issuer}
          onChange={(e) => setIssuer(e.target.value)}
          placeholder="Contoh: Amazon Web Services"
          className="w-full rounded-lg border border-white/10 bg-[#111820] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
          required
        />
      </div>

      {/* Type and Date */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Type <span className="text-rose-400">*</span>
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#111820] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
          >
            {TYPES.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-[#111820]"
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Issue Date <span className="text-rose-400">*</span>
          </label>
          <input
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#111820] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            required
          />
        </div>
      </div>

      {/* Credential mode */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Credential
        </label>

        <div className="grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-[#111820] p-1">
          <button
            type="button"
            onClick={() => {
              setCredentialMode("link");
              setError("");
            }}
            className={`rounded-md px-3 py-2.5 text-sm font-medium transition ${
              credentialMode === "link"
                ? "bg-cyan-400/15 text-cyan-300"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Masukkan Link
          </button>

          <button
            type="button"
            onClick={() => {
              setCredentialMode("upload");
              setError("");
            }}
            className={`rounded-md px-3 py-2.5 text-sm font-medium transition ${
              credentialMode === "upload"
                ? "bg-cyan-400/15 text-cyan-300"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Upload Gambar
          </button>
        </div>
      </div>

      {credentialMode === "link" ? (
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Credential URL
          </label>
          <input
            type="url"
            value={credentialLink}
            onChange={(e) => setCredentialLink(e.target.value)}
            placeholder="https://example.com/credential/..."
            className="w-full rounded-lg border border-white/10 bg-[#111820] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
          />
          <p className="mt-2 text-xs text-slate-500">
            Masukkan link untuk melihat atau memverifikasi sertifikat.
          </p>
        </div>
      ) : (
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Gambar Sertifikat
          </label>

          <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#111820] p-5 text-center transition hover:border-cyan-400/50">
            {preview ? (
              <div className="relative h-44 w-full overflow-hidden rounded-lg">
                <Image
                  src={preview}
                  alt="Preview sertifikat"
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
            ) : (
              <>
                <span className="mb-2 text-2xl text-cyan-400">+</span>
                <span className="text-sm font-medium text-slate-300">
                  Klik untuk memilih gambar
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  PNG, JPG, WebP · Maksimal 2 MB
                </span>
              </>
            )}

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) =>
                handleFileChange(e.target.files?.[0] ?? null)
              }
            />
          </label>

          {credentialFile && (
            <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-400">
              <span className="truncate">{credentialFile.name}</span>
              <button
                type="button"
                onClick={() => handleFileChange(null)}
                className="shrink-0 text-rose-400 hover:text-rose-300"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
        >
          Batal
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Menyimpan..." : item ? "Simpan Perubahan" : "Tambah Data"}
        </button>
      </div>
    </form>
  );
}