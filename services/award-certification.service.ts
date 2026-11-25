
import { createClient } from "@/lib/supabase/server";

export type AwardCertification = {
    id: string;
    title: string;
    issuer: string;
    issue_date: string;
    credential_url: string | null;
    type: string;
};

export async function getCertifications(): Promise<AwardCertification[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("awards_certifications")
        .select("*")
        .eq("type", "certification")
        .order("issue_date", { ascending: false });

    if (error) {
        console.error("Failed to fetch certifications:", error);
        return [];
    }

    return data ?? [];
}
