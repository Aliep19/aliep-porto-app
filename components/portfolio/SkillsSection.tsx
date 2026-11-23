import { createClient } from "@/lib/supabase/server";
import SkillsShowcase from "./SkillsShowcase";

export type Skill = {
  id: string;
  name: string;
  category: string;
  proficiency_level: string | null;
  icon_url: string | null;
};

export default async function SkillsSection() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("skills")
    .select("id, name, category, proficiency_level")
    .order("name", { ascending: true });

  if (error) {
    console.error("Skills fetch error:", error.message);
    return null;
  }

  if (!data || data.length === 0) {
    return null;
  }

  // Remove duplicate skill names.
  // Database should still contain only one record per skill.
  const uniqueSkills = new Map<string, (typeof data)[number]>();

  for (const skill of data) {
    const normalizedName = skill.name.trim().toLowerCase();

    if (!uniqueSkills.has(normalizedName)) {
      uniqueSkills.set(normalizedName, skill);
    }
  }

  const skills: Skill[] = Array.from(uniqueSkills.values()).map(
    (skill) => {
      let iconUrl: string | null = null;

      if (skill.proficiency_level) {
        const iconPath = skill.proficiency_level.trim();

        // Support both public URL and Storage file path.
        if (/^https?:\/\//i.test(iconPath)) {
          iconUrl = iconPath;
        } else {
          const { data: storageData } = supabase.storage
            .from("portfolio")
            .getPublicUrl(iconPath);

          iconUrl = storageData.publicUrl;
        }
      }

      return {
        ...skill,
        name: skill.name.trim(),
        icon_url: iconUrl,
      };
    }
  );

  return <SkillsShowcase skills={skills} />;
}