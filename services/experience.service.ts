import { createClient } from "@/lib/supabase/server";
import type { Experience } from "@/types/experience";

export async function getExperiences(): Promise<Experience[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("work_experiences")
    .select("*")
    .order("start_date", { ascending: false });

  if (error) {
    console.error("Failed to fetch experiences:", error);
    return [];
  }

  return (data ?? []) as Experience[];
}