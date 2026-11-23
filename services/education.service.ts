import { createClient } from "@/lib/supabase/server";
import type { Education } from "@/types/education";

export async function getEducations(): Promise<Education[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("educations")
    .select("*")
    .order("start_date", { ascending: false });

  if (error) {
    console.error("Failed to fetch educations:", error);
    return [];
  }

  return (data ?? []) as Education[];
}