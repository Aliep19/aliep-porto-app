import { createClient } from "@/lib/supabase/server";
import ProfileForm from "@/components/admin/profile/ProfileForm";
import { User, Monitor, Terminal } from "lucide-react";

export default async function ProfilePage() {
  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from("profile")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Error fetching profile:", error);
  }

  return (
    <main className="relative min-h-screen bg-[#0e141d] p-4 sm:p-8 font-sans text-slate-200 selection:bg-cyan-500 selection:text-black overflow-hidden">
      {/* Visual Retro Grid Accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#2a475e_1px,transparent_1px)] [background-size:24px_24px]"
        aria-hidden="true"
      />

      {/* Ambient Glow Effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse [animation-delay:1s]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">
        {/* Header Console */}
        <div className="rounded-xl border border-cyan-900/40 bg-[#171a21]/90 p-6 shadow-[0_0_50px_rgba(0,0,0,0.6)] backdrop-blur-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-cyan-500 to-blue-600 font-mono font-black text-black shadow-[0_0_12px_rgba(6,182,212,0.35)] shrink-0">
                <User className="h-5 w-5 text-black" />
              </div>
              <div>
                <h1 className="font-mono text-xl font-bold tracking-wider text-cyan-400 uppercase">
                  Profile Management
                </h1>
                <p className="font-mono text-xs text-slate-400">
                  Kelola informasi profile yang ditampilkan pada portfolio.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto rounded bg-[#1b2838] px-3 py-1.5 border border-slate-700/50 text-xs font-mono text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-emerald-400">System Ready</span>
            </div>
          </div>
        </div>

        {/* Content Section / Form Wrapper */}
        <div className="rounded-xl border border-cyan-900/30 bg-[#171a21]/80 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          <ProfileForm profile={profile} />
        </div>
      </div>
    </main>
  );
}