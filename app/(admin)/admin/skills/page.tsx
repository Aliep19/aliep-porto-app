import { createClient } from "@/lib/supabase/server";
import SkillsManager from "@/components/admin/skills/SkillsManager";

export default async function SkillsPage() {
  const supabase = await createClient();

  const { data: skills, error } = await supabase
    .from("skills")
    .select("*")
    .order("category", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("Error fetching skills:", error);
  }

  return <SkillsManager initialSkills={skills ?? []} />;
}