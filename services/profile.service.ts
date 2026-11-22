import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/profile";

const BUCKET_NAME = "portfolio";

function getStoragePublicUrl(
  supabase: Awaited<ReturnType<typeof createClient>>,
  path: string | null
): string | null {
  if (!path) return null;

  // Jika sudah berupa URL lengkap, gunakan langsung.
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  return data.publicUrl;
}

export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profile")
    .select("*")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Failed to fetch profile:", error);
    return null;
  }

  if (!data) return null;

  return {
    ...data,
    avatar_url: getStoragePublicUrl(
      supabase,
      data.avatar_url
    ),
  } as Profile;
}