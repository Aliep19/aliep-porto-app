"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Lock, Mail, ShieldAlert, Loader2, LogIn, Monitor } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Email atau password salah.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[#0e141d] p-4 font-sans text-slate-200 selection:bg-cyan-500 selection:text-black overflow-hidden">
      {/* Visual Retro Grid Accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#2a475e_1px,transparent_1px)] [background-size:24px_24px]"
        aria-hidden="true"
      />

      {/* Ambient Glow Effects */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-pulse [animation-delay:1s]" />

      {/* Login Card Container */}
      <div className="relative z-10 w-full max-w-md rounded-xl border border-cyan-900/40 bg-[#171a21]/90 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-md">

        {/* Header Console */}
        <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-gradient-to-br from-cyan-500 to-blue-600 font-mono font-black text-black text-xs shadow-[0_0_12px_rgba(6,182,212,0.35)] shrink-0">
              AP
            </div>
            <div>
              <h1 className="font-mono text-sm font-bold tracking-wider text-cyan-400 uppercase">
                Aliep Portofolio
              </h1>
              <p className="font-mono text-[11px] text-slate-400">
                Admin Panel Login
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded bg-[#1b2838] px-2.5 py-1 border border-slate-700/50 text-[10px] font-mono text-slate-300">
            <Monitor className="h-3 w-3 text-cyan-400" />
            <span>v1.0</span>
          </div>
        </div>

        {/* Form Controls */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="font-mono text-xs font-medium text-slate-300 flex items-center gap-1.5"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" /> Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              placeholder="admin@example.com"
              className="w-full rounded bg-[#0e141d] border border-slate-800 px-3.5 py-2.5 font-mono text-xs text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/80 shadow-inner"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="font-mono text-xs font-medium text-slate-300 flex items-center gap-1.5"
            >
              <Lock className="h-3.5 w-3.5 text-cyan-400" /> Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              className="w-full rounded bg-[#0e141d] border border-slate-800 px-3.5 py-2.5 font-mono text-xs text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/80 shadow-inner"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 rounded bg-rose-950/50 border border-rose-800/60 p-3 text-xs font-mono text-rose-300 animate-in fade-in slide-in-from-top-1 duration-200">
              <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden rounded bg-gradient-to-r from-cyan-500 to-blue-600 p-[1px] font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all duration-200 hover:shadow-[0_0_25px_rgba(6,182,212,0.45)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <div className="flex h-11 w-full items-center justify-center rounded bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-500 px-4 transition-all duration-200 group-hover:bg-none">
              {loading ? (
                <span className="flex items-center gap-2 text-black">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  SIGNING IN...
                </span>
              ) : (
                <span className="flex items-center gap-2 text-black">
                  <LogIn className="h-4 w-4" />
                  SIGN IN
                </span>
              )}
            </div>
          </button>
        </form>

        {/* Footer Info */}
        <div className="mt-6 border-t border-slate-800/80 pt-4 flex items-center justify-between font-mono text-[10px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            System Active
          </span>
          <span>© 2026 Aliep Portfolio</span>
        </div>
      </div>
    </main>
  );
}