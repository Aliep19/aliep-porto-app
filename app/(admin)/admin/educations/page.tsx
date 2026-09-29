import { createClient } from "@/lib/supabase/server";
import EducationsManager from "@/components/admin/educations/EducationsManager";

export default async function EducationsPage() {
  const supabase = await createClient();

  const { data: educations, error } = await supabase
    .from("educations")
    .select("*")
    .order("start_date", { ascending: false });

  if (error) {
    console.error("Error fetching educations:", error);
  }

  return (
    <EducationsManager
      initialEducations={educations ?? []}
    />
  );
}