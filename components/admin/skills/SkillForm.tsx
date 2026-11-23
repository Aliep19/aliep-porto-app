"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

export type Skill = {
    id: string;
    name: string;
    category: string;
    proficiency_level: string | null;
};

type SkillFormProps = {
    skill?: Skill | null;
    onSuccess: () => void;
    onCancel: () => void;
};

const BUCKET_NAME = "portfolio";
const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1 MB
const CATEGORIES = [
    "Frontend",
    "Backend",
    "Database",
    "Tools",
    "Data Analytic",
];

export default function SkillForm({
    skill,
    onSuccess,
    onCancel,
}: SkillFormProps) {
    const supabase = useMemo(() => createClient(), []);

    const [name, setName] = useState(skill?.name ?? "");
    const [category, setCategory] = useState(skill?.category ?? "");
    const [iconFile, setIconFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Preview icon lama saat mode edit
    useEffect(() => {
        if (skill?.proficiency_level) {
            const { data } = supabase.storage
                .from(BUCKET_NAME)
                .getPublicUrl(skill.proficiency_level);

            setPreview(data.publicUrl);
        }
    }, [skill, supabase]);

    // Membuat preview ketika admin memilih gambar baru
    useEffect(() => {
        if (!iconFile) return;

        const objectUrl = URL.createObjectURL(iconFile);
        setPreview(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [iconFile]);

    const handleFileChange = (file: File | null) => {
        setError("");

        if (!file) {
            setIconFile(null);
            if (skill?.proficiency_level) {
                const { data } = supabase.storage
                    .from(BUCKET_NAME)
                    .getPublicUrl(skill.proficiency_level);

                setPreview(data.publicUrl);
            } else {
                setPreview(null);
            }
            return;
        }

        const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            setError("Format gambar harus PNG, JPG, atau WebP.");
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setError("Ukuran gambar maksimal 1 MB.");
            return;
        }

        setIconFile(file);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!name.trim() || !category.trim()) {
            setError("Nama skill dan kategori wajib diisi.");
            return;
        }

        if (!skill && !iconFile) {
            setError("Silakan upload icon untuk skill ini.");
            return;
        }

        setLoading(true);

        let uploadedPath: string | null = null;

        try {
            let iconPath = skill?.proficiency_level ?? null;

            // Upload hanya dilakukan jika admin memilih gambar baru
            if (iconFile) {
                const extension = iconFile.name.split(".").pop()?.toLowerCase() ?? "webp";
                const fileName = `${crypto.randomUUID()}.${extension}`;
                uploadedPath = `skills/${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from(BUCKET_NAME)
                    .upload(uploadedPath, iconFile, {
                        cacheControl: "3600",
                        upsert: false,
                        contentType: iconFile.type,
                    });

                if (uploadError) throw uploadError;

                iconPath = uploadedPath;
            }

            const payload = {
                name: name.trim(),
                category: category.trim(),
                proficiency_level: iconPath,
            };

            const { error: saveError } = skill
                ? await supabase
                    .from("skills")
                    .update(payload)
                    .eq("id", skill.id)
                : await supabase.from("skills").insert(payload);

            if (saveError) throw saveError;

            // Hapus icon lama setelah data berhasil diperbarui
            if (
                skill?.proficiency_level &&
                uploadedPath &&
                skill.proficiency_level !== uploadedPath
            ) {
                await supabase.storage
                    .from(BUCKET_NAME)
                    .remove([skill.proficiency_level]);
            }

            onSuccess();
        } catch (err) {
            // Jika upload berhasil tetapi penyimpanan data gagal,
            // hapus file baru agar tidak meninggalkan file yatim.
            if (uploadedPath) {
                await supabase.storage.from(BUCKET_NAME).remove([uploadedPath]);
            }

            setError(
                err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan skill."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Nama Skill
                </label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: React"
                    className="w-full rounded-lg border border-white/10 bg-[#111820] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                    required
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Kategori
                </label>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#111820] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                    required
                >
                    <option value="" disabled className="bg-[#111820]">
                        Pilih kategori skill
                    </option>

                    {CATEGORIES.map((item) => (
                        <option
                            key={item}
                            value={item}
                            className="bg-[#111820] text-white"
                        >
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    Icon Skill
                </label>

                <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-[#111820] p-5 transition hover:border-cyan-400/60">
                    {preview ? (
                        <div className="flex flex-col items-center gap-3">
                            <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-white p-2">
                                <Image
                                    src={preview}
                                    alt="Preview icon skill"
                                    fill
                                    unoptimized
                                    className="object-contain p-2"
                                />
                            </div>
                            <span className="text-xs text-cyan-400">
                                Klik untuk mengganti icon
                            </span>
                        </div>
                    ) : (
                        <>
                            <span className="text-sm font-medium text-slate-300">
                                Upload icon skill
                            </span>
                            <span className="mt-1 text-xs text-slate-500">
                                PNG, JPG, atau WebP · Maksimal 1 MB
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

                {iconFile && (
                    <p className="mt-2 text-xs text-slate-400">
                        File dipilih: {iconFile.name}
                    </p>
                )}
            </div>

            {error && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                    {error}
                </p>
            )}

            <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
                >
                    Batal
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "Menyimpan..." : skill ? "Simpan Perubahan" : "Tambah Skill"}
                </button>
            </div>
        </form>
    );
}