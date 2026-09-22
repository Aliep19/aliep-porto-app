import { createClient } from "@/lib/supabase/server";
import WorkExperiencesManager from "@/components/admin/work-experiences/WorkExperiencesManager";

export default async function WorkExperiencesPage() {
  const supabase = await createClient();

  const { data: workExperiences, error } = await supabase
    .from("work_experiences")
    .select("*")
    .order("start_date", { ascending: false });

  if (error) {
    console.error("Gagal mengambil work experiences:", error);
  }

  return (
    <div className="space-y-6">
      <WorkExperiencesManager
        workExperiences={workExperiences ?? []}
      />
    </div>
  );
}