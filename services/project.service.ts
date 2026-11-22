import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/types/project";

const BUCKET_NAME = "portfolio";

export async function getFeaturedProjects(): Promise<Project[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("is_featured", { ascending: false })
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch featured projects:", error);
    return [];
  }

  return (data ?? []).map((project) => ({
    ...project,
    screenshots: (project.screenshots ?? []).map((path: string) => {
      if (path.startsWith("http")) {
        return path;
      }

      const { data: publicUrlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(path);

      return publicUrlData.publicUrl;
    }),
  }));
}