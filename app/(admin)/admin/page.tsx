import { createClient } from "@/lib/supabase/server";
import {
  FolderKanban,
  Code2,
  Mail,
  Sparkles,
  Database,
  Inbox,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Ambil jumlah project secara langsung dari database
  const { count: projectCount, error: projectCountError } =
    await supabase
      .from("projects")
      .select("*", {
        count: "exact",
        head: true,
      });

  if (projectCountError) {
    console.error(
      "Gagal mengambil jumlah project:",
      projectCountError,
    );
  }

  const totalProjects = projectCount ?? 0;

  return (
    <div className="space-y-6">
      {/* Banner Summary / Welcome */}
      <section className="relative overflow-hidden rounded-lg border border-cyan-900/40 bg-gradient-to-r from-[#171a21] via-[#1b2838] to-[#2a475e]/30 p-5 shadow-xl sm:p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>

            <h2 className="font-mono text-xl font-black uppercase tracking-wide text-white sm:text-2xl">
              Dashboard Overview
            </h2>

            <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-400">
              Selamat datang di Admin Control Panel. Pilih menu di
              sidebar kiri untuk mengelola data portofolio kamu.
            </p>
          </div>
        </div>
      </section>

      {/* Ringkasan Statistik */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          title="Total Projects"
          count={totalProjects}
          icon={
            <FolderKanban className="h-4 w-4 text-emerald-400" />
          }
        />

        <MetricCard
          title="Total Skills"
          count={0}
          icon={
            <Code2 className="h-4 w-4 text-purple-400" />
          }
        />

        <MetricCard
          title="Messages"
          count={0}
          icon={
            <Mail className="h-4 w-4 text-rose-400" />
          }
        />
      </div>

      {/* Area Status Database & Quick Action */}
      <section className="space-y-4 rounded-lg border border-slate-800 bg-[#171a21] p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-cyan-400" />

            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
              Database Connection
            </h3>
          </div>

          <span className="flex items-center gap-1 font-mono text-[11px] text-emerald-400">
            ● Supabase Connected
          </span>
        </div>

        <div className="flex flex-col items-center justify-center space-y-3 py-10 text-center sm:py-12">
          <div className="rounded-full border border-slate-800 bg-[#0e141d] p-3.5 sm:p-4">
            <Inbox className="h-7 w-7 text-slate-600 sm:h-8 sm:w-8" />
          </div>

          <div className="space-y-1">
            <p className="font-mono text-sm font-bold text-slate-300">
              Belum Ada Aktivitas Data
            </p>

            <p className="max-w-sm px-2 text-xs text-slate-500">
              Gunakan menu di sidebar untuk mulai mengisi data
              project, pengalaman kerja, pendidikan, atau skill baru.
            </p>
          </div>

          <Link
            href="/admin/projects"
            className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-cyan-400 transition-colors hover:text-cyan-300"
          >
            <span>Buka Kelola Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function MetricCard({
  title,
  count,
  icon,
}: {
  title: string;
  count: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#171a21] p-4">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
          {title}
        </p>

        <p className="mt-0.5 font-mono text-2xl font-bold text-white">
          {count}
        </p>
      </div>

      <div className="rounded border border-slate-800/80 bg-[#0e141d] p-2">
        {icon}
      </div>
    </div>
  );
}