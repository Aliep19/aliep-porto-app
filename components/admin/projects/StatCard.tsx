import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: number;
  icon?: LucideIcon;
  accent?: boolean;
};

export default function StatCard({
  label,
  value,
  icon: Icon,
  accent = false,
}: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 transition-all duration-200 ${
        accent
          ? "border-cyan-500/30 bg-[#121d2b]/80 shadow-[0_0_20px_rgba(6,182,212,0.08)]"
          : "border-slate-800/80 bg-[#161b22]/60"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs font-medium text-slate-400">{label}</p>
        {Icon && (
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-xl border ${
              accent
                ? "border-cyan-500/30 bg-cyan-950/50 text-cyan-400"
                : "border-slate-800 bg-[#0d1117] text-slate-400"
            }`}
          >
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>

      <p className="mt-3 font-mono text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
        {value}
      </p>

      {/* Subtle indicator bar */}
      <div
        className={`mt-3 h-0.5 w-10 rounded-full ${
          accent ? "bg-cyan-500" : "bg-slate-700/50"
        }`}
      />
    </div>
  );
}