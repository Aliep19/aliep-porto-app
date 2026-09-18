"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

import ProfileOverview from "./ProfileOverview";
import ProfilePersonalInfo from "./ProfilePersonalInfo";
import ProfileMedia from "./ProfileMedia";
import ProfileSocialLinks from "./ProfileSocialLinks";

type Profile = {
  id: string;
  full_name: string;
  headline: string | null;
  bio: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  avatar_url: string | null;
  resume_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  updated_at: string | null;
};

type ProfileFormProps = {
  profile: Profile | null;
};

const MAX_AVATAR_SIZE = 2 * 1024 * 1024; // 2 MB
const MAX_RESUME_SIZE = 5 * 1024 * 1024; // 5 MB

export default function ProfileForm({ profile }: ProfileFormProps) {
  const [fullName, setFullName] = useState(profile?.full_name ?? "");
  const [headline, setHeadline] = useState(profile?.headline ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [email, setEmail] = useState(profile?.email ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [location, setLocation] = useState(profile?.location ?? "");

  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url ?? "");
  const [resumeUrl, setResumeUrl] = useState(profile?.resume_url ?? "");

  const [githubUrl, setGithubUrl] = useState(profile?.github_url ?? "");
  const [linkedinUrl, setLinkedinUrl] = useState(
    profile?.linkedin_url ?? "",
  );
  const [instagramUrl, setInstagramUrl] = useState(
    profile?.instagram_url ?? "",
  );

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function handleAvatarChange(file: File | null) {
    setError("");
    setAvatarFile(file);
  }

  function handleResumeChange(file: File | null) {
    setError("");
    setResumeFile(file);
  }

  async function optimizeAvatar(file: File): Promise<File> {
    return new Promise((resolve, reject) => {
      const image = new Image();
      const objectUrl = URL.createObjectURL(file);

      image.onload = () => {
        URL.revokeObjectURL(objectUrl);

        const MAX_SIZE = 800;

        let width = image.width;
        let height = image.height;

        if (width > height) {
          if (width > MAX_SIZE) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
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
              reject(new Error("Gagal mengoptimalkan avatar."));
              return;
            }

            const optimizedFile = new File(
              [blob],
              "profile.webp",
              {
                type: "image/webp",
              },
            );

            resolve(optimizedFile);
          },
          "image/webp",
          0.8,
        );
      };

      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Gagal membaca file avatar."));
      };

      image.src = objectUrl;
    });
  }

  async function uploadAvatar(
    supabase: ReturnType<typeof createClient>,
    file: File,
  ) {
    const optimizedFile = await optimizeAvatar(file);

    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload("avatar/profile.webp", optimizedFile, {
        cacheControl: "3600",
        contentType: "image/webp",
        upsert: true,
      });

    if (uploadError) {
      throw new Error(`Gagal upload avatar: ${uploadError.message}`);
    }

    const { data } = supabase.storage
      .from("portfolio")
      .getPublicUrl("avatar/profile.webp");

    return data.publicUrl;
  }

  async function uploadResume(
    supabase: ReturnType<typeof createClient>,
    file: File,
  ) {
    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload("resume/resume.pdf", file, {
        cacheControl: "3600",
        contentType: "application/pdf",
        upsert: true,
      });

    if (uploadError) {
      throw new Error(`Gagal upload resume: ${uploadError.message}`);
    }

    const { data } = supabase.storage
      .from("portfolio")
      .getPublicUrl("resume/resume.pdf");

    return data.publicUrl;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!fullName.trim()) {
      setError("Nama lengkap wajib diisi.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      let newAvatarUrl = avatarUrl;
      let newResumeUrl = resumeUrl;

      /*
       * Upload avatar jika user memilih file baru.
       */
      if (avatarFile) {
        if (!["image/png", "image/webp"].includes(avatarFile.type)) {
          throw new Error("Avatar harus berupa PNG atau WEBP.");
        }

        if (avatarFile.size > MAX_AVATAR_SIZE) {
          throw new Error("Ukuran avatar maksimal 2 MB.");
        }

        newAvatarUrl = await uploadAvatar(supabase, avatarFile);
      }

      /*
       * Upload resume jika user memilih file baru.
       */
      if (resumeFile) {
        if (resumeFile.type !== "application/pdf") {
          throw new Error("Resume harus berupa file PDF.");
        }

        if (resumeFile.size > MAX_RESUME_SIZE) {
          throw new Error("Ukuran resume maksimal 5 MB.");
        }

        newResumeUrl = await uploadResume(supabase, resumeFile);
      }

      const profileData = {
        full_name: fullName.trim(),
        headline: headline.trim() || null,
        bio: bio.trim() || null,
        email: email.trim() || null,
        phone: phone.trim() || null,
        location: location.trim() || null,
        avatar_url: newAvatarUrl || null,
        resume_url: newResumeUrl || null,
        github_url: githubUrl.trim() || null,
        linkedin_url: linkedinUrl.trim() || null,
        instagram_url: instagramUrl.trim() || null,
        updated_at: new Date().toISOString(),
      };

      if (profile?.id) {
        const { error: updateError } = await supabase
          .from("profile")
          .update(profileData)
          .eq("id", profile.id);

        if (updateError) {
          throw new Error(
            `Gagal menyimpan profile: ${updateError.message}`,
          );
        }
      } else {
        const { error: insertError } = await supabase
          .from("profile")
          .insert(profileData);

        if (insertError) {
          throw new Error(
            `Gagal membuat profile: ${insertError.message}`,
          );
        }
      }

      setAvatarUrl(newAvatarUrl);
      setResumeUrl(newResumeUrl);

      setAvatarFile(null);
      setResumeFile(null);

      setSuccess("Profile berhasil disimpan.");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menyimpan profile.";

      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ProfileOverview
        fullName={fullName}
        headline={headline}
        email={email}
        location={location}
        avatarUrl={avatarUrl}
      />

      <ProfilePersonalInfo
        fullName={fullName}
        headline={headline}
        bio={bio}
        email={email}
        phone={phone}
        location={location}
        setFullName={setFullName}
        setHeadline={setHeadline}
        setBio={setBio}
        setEmail={setEmail}
        setPhone={setPhone}
        setLocation={setLocation}
      />

      <ProfileMedia
        avatarUrl={avatarUrl}
        resumeUrl={resumeUrl}
        avatarFile={avatarFile}
        resumeFile={resumeFile}
        onAvatarChange={handleAvatarChange}
        onResumeChange={handleResumeChange}
      />

      <ProfileSocialLinks
        githubUrl={githubUrl}
        linkedinUrl={linkedinUrl}
        instagramUrl={instagramUrl}
        setGithubUrl={setGithubUrl}
        setLinkedinUrl={setLinkedinUrl}
        setInstagramUrl={setInstagramUrl}
      />

      {(error || success) && (
        <div
          className={`rounded-lg p-4 text-sm ${
            error
              ? "bg-red-50 text-red-600"
              : "bg-green-50 text-green-600"
          }`}
        >
          {error || success}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}