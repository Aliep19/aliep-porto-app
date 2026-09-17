import { createClient } from "@/lib/supabase/server";
import { 
  FolderKanban, 
  Code2, 
  Mail, 
  Sparkles, 
  Database,
  Inbox,
  ArrowUpRight
} from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="space-y-6">
      {/* Banner Summary / Welcome */}
      <section className="relative overflow-hidden rounded-lg border border-cyan-900/40 bg-gradient-to-r from-[#171a21] via-[#1b2838] to-[#2a475e]/30 p-5 sm:p-6 shadow-xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded bg-cyan-950/60 border border-cyan-800/40 px-2 py-0.5 font-mono text-[11px] text-cyan-300 mb-2">
              <Sparkles className="h-3 w-3 text-amber-400" />
              Logged as: {user?.email}
            </div>
            <h2 className="font-mono text-xl sm:text-2xl font-black text-white tracking-wide uppercase">
              Dashboard Overview
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-xl leading-relaxed">
              Selamat datang di Admin Control Panel. Pilih menu di sidebar kiri untuk mengelola data portofolio kamu.
            </p>
          </div>
        </div>
      </section>

      {/* Ringkasan Statistik Singkat - Auto Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Total Projects" count="0" icon={<FolderKanban className="h-4 w-4 text-emerald-400" />} />
        <MetricCard title="Total Skills" count="0" icon={<Code2 className="h-4 w-4 text-purple-400" />} />
        <MetricCard title="Messages" count="0" icon={<Mail className="h-4 w-4 text-rose-400" />} />
      </div>

      {/* Area Status Database & Quick Action */}
      <section className="rounded-lg border border-slate-800 bg-[#171a21] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-cyan-400" />
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
              Database Connection
            </h3>
          </div>
          <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1">
            ● Supabase Connected
          </span>
        </div>

        {/* Tampilan Pure UI / No Data Placeholder */}
        <div className="py-10 sm:py-12 flex flex-col items-center justify-center text-center space-y-3">
          <div className="rounded-full bg-[#0e141d] p-3.5 sm:p-4 border border-slate-800">
            <Inbox className="h-7 w-7 sm:h-8 sm:w-8 text-slate-600" />
          </div>
          <div className="space-y-1">
            <p className="font-mono text-sm font-bold text-slate-300">Belum Ada Aktivitas Data</p>
            <p className="text-xs text-slate-500 max-w-sm px-2">
              Gunakan menu di sidebar untuk mulai mengisi data project, pengalaman kerja, pendidikan, atau skill baru.
            </p>
          </div>
          <Link
            href="/admin/projects"
            className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>Buka Kelola Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function MetricCard({ title, count, icon }: { title: string; count: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-[#171a21] p-4 flex items-center justify-between">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{title}</p>
        <p className="font-mono text-2xl font-bold text-white mt-0.5">{count}</p>
      </div>
      <div className="rounded bg-[#0e141d] p-2 border border-slate-800/80">
        {icon}
      </div>
    </div>
  );
}