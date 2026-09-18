import { ChangeEvent, FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Project } from "./types";
import InputField from "./InputField";
import NewImagePreview from "./NewImagePreview";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_IMAGE_WIDTH = 1600;
const MAX_IMAGE_HEIGHT = 1200;

type ProjectFormModalProps = {
  mode: "create" | "edit";
  project: Project | null;
  onClose: () => void;
  onSaved: (project: Project) => void;
  setLoading: (value: boolean) => void;
  loading: boolean;
};

export default function ProjectFormModal({
  mode,
  project,
  onClose,
  onSaved,
  setLoading,
  loading,
}: ProjectFormModalProps) {
  const [title, setTitle] = useState(project?.title ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [role, setRole] = useState(project?.role ?? "");
  const [repoUrl, setRepoUrl] = useState(project?.repo_url ?? "");
  const [isFeatured, setIsFeatured] = useState(project?.is_featured ?? false);
  const [sortOrder, setSortOrder] = useState(project?.sort_order ?? 0);

  const [techStackInput, setTechStackInput] = useState(
    project?.tech_stack?.join(", ") ?? "",
  );

  const [keyFeaturesInput, setKeyFeaturesInput] = useState(
    project?.key_features?.join("\n") ?? "",
  );

  const [existingScreenshots, setExistingScreenshots] = useState<string[]>(
    project?.screenshots ?? [],
  );

  const [newImages, setNewImages] = useState<File[]>([]);
  const [error, setError] = useState("");

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const validFiles: File[] = [];

    for (const file of files) {
      if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
        setError("Screenshot hanya boleh PNG, JPG, JPEG, atau WEBP.");
        continue;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        setError(`Ukuran ${file.name} melebihi batas 5 MB.`);
        continue;
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      setNewImages((current) => [...current, ...validFiles]);
      setError("");
    }

    event.target.value = "";
  }

  function removeExistingImage(url: string) {
    setExistingScreenshots((current) =>
      current.filter((item) => item !== url),
    );
  }

  function removeNewImage(index: number) {
    setNewImages((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  async function optimizeImage(file: File): Promise<File> {
    return new Promise((resolve, reject) => {
      const image = new Image();
      const objectUrl = URL.createObjectURL(file);

      image.onload = () => {
        URL.revokeObjectURL(objectUrl);

        let width = image.width;
        let height = image.height;

        if (width > MAX_IMAGE_WIDTH || height > MAX_IMAGE_HEIGHT) {
          const widthRatio = MAX_IMAGE_WIDTH / width;
          const heightRatio = MAX_IMAGE_HEIGHT / height;
          const ratio = Math.min(widthRatio, heightRatio);

          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Browser tidak mendukung image processing."));
          return;
        }

        context.drawImage(image, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error(`Gagal mengoptimalkan ${file.name}.`));
              return;
            }

            resolve(
              new File([blob], "project.webp", {
                type: "image/webp",
              }),
            );
          },
          "image/webp",
          0.82,
        );
      };

      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error(`Gagal membaca gambar ${file.name}.`));
      };

      image.src = objectUrl;
    });
  }

  function getStoragePathFromUrl(url: string) {
    const marker = "/storage/v1/object/public/portfolio/";
    const index = url.indexOf(marker);

    if (index === -1) return null;
    return decodeURIComponent(url.substring(index + marker.length));
  }

  async function uploadImages(
    supabase: ReturnType<typeof createClient>,
    projectId: string,
    files: File[],
  ) {
    const uploadedUrls: string[] = [];
    const uploadedPaths: string[] = [];

    for (const [index, file] of files.entries()) {
      const optimizedFile = await optimizeImage(file);
      const filePath = `projects/${projectId}/${crypto.randomUUID()}.webp`;

      const { error: uploadError } = await supabase.storage
        .from("portfolio")
        .upload(filePath, optimizedFile, {
          cacheControl: "3600",
          contentType: "image/webp",
          upsert: false,
        });

      if (uploadError) {
        if (uploadedPaths.length > 0) {
          await supabase.storage.from("portfolio").remove(uploadedPaths);
        }

        throw new Error(
          `Gagal upload screenshot ke-${index + 1}: ${uploadError.message}`,
        );
      }

      const { data } = supabase.storage.from("portfolio").getPublicUrl(filePath);
      uploadedUrls.push(data.publicUrl);
      uploadedPaths.push(filePath);
    }

    return { uploadedUrls, uploadedPaths };
  }

  async function removeDeletedImages(
    supabase: ReturnType<typeof createClient>,
    oldImages: string[],
    finalImages: string[],
  ) {
    const deletedImages = oldImages.filter(
      (url) => !finalImages.includes(url),
    );

    const paths = deletedImages
      .map(getStoragePathFromUrl)
      .filter((path): path is string => Boolean(path));

    if (paths.length === 0) return;

    await supabase.storage.from("portfolio").remove(paths);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Judul project wajib diisi.");
      return;
    }

    setLoading(true);
    const supabase = createClient();

    let projectId = project?.id ?? null;
    let uploadedPaths: string[] = [];

    try {
      const techStack = techStackInput
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      const keyFeatures = keyFeaturesInput
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

      if (!projectId) {
        projectId = crypto.randomUUID();

        const { error: insertError } = await supabase.from("projects").insert({
          id: projectId,
          title: title.trim(),
          description: description.trim() || null,
          tech_stack: techStack.length > 0 ? techStack : null,
          repo_url: repoUrl.trim() || null,
          is_featured: isFeatured,
          role: role.trim() || null,
          key_features: keyFeatures.length > 0 ? keyFeatures : null,
          screenshots: [],
          sort_order: Number(sortOrder) || 0,
        });

        if (insertError) {
          throw new Error(`Gagal membuat project: ${insertError.message}`);
        }
      }

      if (newImages.length > 0) {
        const uploadResult = await uploadImages(
          supabase,
          projectId,
          newImages,
        );

        uploadedPaths = uploadResult.uploadedPaths;
        setLoading(true);

        const finalScreenshots = [
          ...existingScreenshots,
          ...uploadResult.uploadedUrls,
        ];

        const { data: updatedProject, error: updateError } = await supabase
          .from("projects")
          .update({
            title: title.trim(),
            description: description.trim() || null,
            tech_stack: techStack.length > 0 ? techStack : null,
            repo_url: repoUrl.trim() || null,
            is_featured: isFeatured,
            role: role.trim() || null,
            key_features: keyFeatures.length > 0 ? keyFeatures : null,
            screenshots:
              finalScreenshots.length > 0 ? finalScreenshots : null,
            sort_order: Number(sortOrder) || 0,
            updated_at: new Date().toISOString(),
          })
          .eq("id", projectId)
          .select()
          .single();

        if (updateError) {
          await supabase.storage.from("portfolio").remove(uploadedPaths);
          throw new Error(`Gagal menyimpan project: ${updateError.message}`);
        }

        await removeDeletedImages(
          supabase,
          project?.screenshots ?? [],
          finalScreenshots,
        );

        onSaved(updatedProject);
        return;
      }

      const { data: updatedProject, error: updateError } = await supabase
        .from("projects")
        .update({
          title: title.trim(),
          description: description.trim() || null,
          tech_stack: techStack.length > 0 ? techStack : null,
          repo_url: repoUrl.trim() || null,
          is_featured: isFeatured,
          role: role.trim() || null,
          key_features: keyFeatures.length > 0 ? keyFeatures : null,
          screenshots:
            existingScreenshots.length > 0 ? existingScreenshots : null,
          sort_order: Number(sortOrder) || 0,
          updated_at: new Date().toISOString(),
        })
        .eq("id", projectId)
        .select()
        .single();

      if (updateError) {
        throw new Error(`Gagal menyimpan project: ${updateError.message}`);
      }

      await removeDeletedImages(
        supabase,
        project?.screenshots ?? [],
        existingScreenshots,
      );

      onSaved(updatedProject);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menyimpan project.";

      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 md:p-6 backdrop-blur-md">
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1117] text-slate-100 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-white">
              {mode === "create" ? "Add Project" : "Edit Project"}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {mode === "create"
                ? "Tambahkan project baru ke portfolio."
                : "Perbarui informasi project."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-6 p-5 sm:p-6">
            
            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
                {error}
              </div>
            )}

            {/* Basic Information */}
            <section className="space-y-4">
              <div className="border-b border-slate-800/60 pb-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Basic Information
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="Project Title"
                  value={title}
                  onChange={setTitle}
                  placeholder="Contoh: Sistem Manajemen Risiko"
                  required
                />

                <InputField
                  label="Role"
                  value={role}
                  onChange={setRole}
                  placeholder="Full Stack Developer"
                />

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    placeholder="Jelaskan project secara singkat..."
                    className="w-full resize-y rounded-xl border border-slate-800 bg-[#070a0f] px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
                  />
                </div>
              </div>
            </section>

            {/* Technology & Features */}
            <section className="space-y-4">
              <div className="border-b border-slate-800/60 pb-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Technology & Features
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Tech Stack
                  </label>
                  <input
                    type="text"
                    value={techStackInput}
                    onChange={(e) => setTechStackInput(e.target.value)}
                    placeholder="Next.js, TypeScript, Supabase"
                    className="w-full rounded-xl border border-slate-800 bg-[#070a0f] px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
                  />
                  <p className="mt-1 text-[10px] text-slate-500">
                    Pisahkan dengan koma.
                  </p>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Repository URL
                  </label>
                  <input
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="w-full rounded-xl border border-slate-800 bg-[#070a0f] px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Key Features
                  </label>
                  <textarea
                    value={keyFeaturesInput}
                    onChange={(e) => setKeyFeaturesInput(e.target.value)}
                    rows={4}
                    placeholder={`Authentication\nDashboard\nCRUD Management\nReport Export`}
                    className="w-full resize-y rounded-xl border border-slate-800 bg-[#070a0f] px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
                  />
                  <p className="mt-1 text-[10px] text-slate-500">
                    Satu fitur per baris.
                  </p>
                </div>
              </div>
            </section>

            {/* Screenshots */}
            <section className="space-y-3">
              <div className="border-b border-slate-800/60 pb-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Project Screenshots
                </h3>
              </div>

              {/* Grid Preview */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {existingScreenshots.map((url) => (
                  <div
                    key={url}
                    className="group relative aspect-video overflow-hidden rounded-xl border border-slate-800 bg-[#070a0f]"
                  >
                    <img
                      src={url}
                      alt="Project screenshot"
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(url)}
                      className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-red-600/90 text-white text-xs opacity-0 shadow transition group-hover:opacity-100 hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                ))}

                {newImages.map((file, index) => (
                  <NewImagePreview
                    key={`${file.name}-${index}`}
                    file={file}
                    onRemove={() => removeNewImage(index)}
                  />
                ))}
              </div>

              {/* Upload Drop Area */}
              <label
                htmlFor="project-images"
                className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-[#070a0f]/40 p-4 text-center transition hover:border-slate-600 hover:bg-[#070a0f]"
              >
                <span className="text-lg text-slate-400">+</span>
                <span className="mt-0.5 text-xs font-semibold text-slate-300">
                  Add Screenshots
                </span>
                <span className="mt-0.5 text-[10px] text-slate-500">
                  PNG, JPG, JPEG, WEBP · Maks. 5 MB/file
                </span>
                <input
                  id="project-images"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </section>

            {/* Publishing Settings */}
            <section className="space-y-4">
              <div className="border-b border-slate-800/60 pb-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Publishing Settings
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={sortOrder}
                    onChange={(e) => setSortOrder(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-800 bg-[#070a0f] px-3.5 py-2.5 text-xs text-slate-100 outline-none transition focus:border-slate-600 focus:ring-1 focus:ring-slate-600"
                  />
                  <p className="mt-1 text-[10px] text-slate-500">
                    Angka lebih kecil tampil lebih awal.
                  </p>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-800 bg-[#070a0f] p-3.5">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-slate-100 focus:ring-0 focus:ring-offset-0"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-200">
                      Featured Project
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Tandai sebagai project unggulan.
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-800/80 bg-[#070a0f]/60 px-5 py-3.5 sm:px-6">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-slate-800 bg-transparent px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800/60 disabled:opacity-50 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 transition"
            >
              {loading
                ? "Saving..."
                : mode === "create"
                  ? "Create Project"
                  : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}