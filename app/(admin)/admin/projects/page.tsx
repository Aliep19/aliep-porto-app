import { createClient } from "@/lib/supabase/server";
import ProjectsManager from "@/components/admin/projects/ProjectsManager";

export default async function ProjectsPage() {
  const supabase = await createClient();

  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching projects:", error);
  }

  return (
    <main className="relative min-h-screen bg-[#0e141d] p-4 sm:p-8 font-sans text-slate-200 selection:bg-cyan-500 selection:text-black overflow-hidden">
      {/* Visual Retro Grid Accent */}
      
      <div className="mx-auto max-w-7xl">
        <ProjectsManager projects={projects ?? []} />
      </div>
    </main>
  );
}