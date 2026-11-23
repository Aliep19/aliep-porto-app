import { createClient } from "@/lib/supabase/server";
import AwardsCertificationsManager from "@/components/admin/certifications/AwardsCertificationsManager";

export default async function AwardsCertificationsPage() {
  const supabase = await createClient();

  const { data: items, error } = await supabase
    .from("awards_certifications")
    .select("*")
    .order("issue_date", { ascending: false });

  if (error) {
    throw new Error("Gagal mengambil data awards & certifications.");
  }

  return (
    <AwardsCertificationsManager initialItems={items ?? []} />
  );
}