
"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import {
  ArrowUpRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import { motion } from "motion/react";
import SpaceBackground from "@/components/auth/SpaceBackground";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Check existing session
  useEffect(() => {
    const supabase = createClient();
    let isMounted = true;

    const checkSession = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (isMounted && user) {
        router.replace("/admin");
        router.refresh();
      }
    };

    void checkSession();

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        void checkSession();
      }
    };

    window.addEventListener("pageshow", handlePageShow);

    return () => {
      isMounted = false;
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [router]);

  // Login handler
  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setError("Email atau password tidak valid.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-5 py-12 text-white">

      {/* =====================================
          BACKGROUND LAYER
      ===================================== */}

      <SpaceBackground />

      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">

        {/* Main ambient lighting */}

        <motion.div
          animate={{
            x: [0, 40, -25, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.045] blur-[120px]"
        />

        {/* Large orbit */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 100,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-1/2 top-1/2 h-[min(850px,115vw)] w-[min(850px,115vw)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.055]"
        >
          <div className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-white shadow-[0_0_18px_4px_rgba(255,255,255,0.45)]" />
        </motion.div>

        {/* Second orbit */}

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 140,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-1/2 top-1/2 h-[min(1050px,145vw)] w-[min(1050px,145vw)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.035]"
        >
          <div className="absolute right-[15%] top-[15%] h-1.5 w-1.5 rounded-full bg-zinc-300 shadow-[0_0_15px_3px_rgba(255,255,255,0.3)]" />
        </motion.div>

        {/* Moving light beam */}

        <motion.div
          animate={{
            x: ["-100vw", "100vw"],
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-0 top-[27%] h-px w-64 bg-gradient-to-r from-transparent via-white/30 to-transparent blur-[1px]"
        />

        {/* Left planet */}

        <div className="absolute -left-32 top-[18%] h-64 w-64 rounded-full bg-gradient-to-br from-zinc-600/20 via-zinc-900/20 to-black opacity-80 blur-[1px] shadow-[inset_-35px_-20px_70px_rgba(0,0,0,0.9),0_0_80px_rgba(255,255,255,0.035)]" />

        {/* Right planet */}

        <motion.div
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-gradient-to-br from-zinc-700/20 via-zinc-900/40 to-black shadow-[inset_-30px_-25px_60px_rgba(0,0,0,0.9),0_0_70px_rgba(255,255,255,0.04)]"
        />

        {/* Grid */}

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:60px_60px]" />

        {/* Vignette */}

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(0,0,0,0.35)_65%,#080808_100%)]" />

        {/* Bottom atmosphere */}

        <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-white/[0.025] to-transparent" />

      </div>

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
          filter: "blur(10px)",
        }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-full max-w-[380px]"
      >

        {/* BRAND HEADER */}

        <div className="mb-8 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] shadow-inner">
              <span className="text-base font-bold tracking-tighter">
                A.
              </span>
            </div>

            <div>
              <p className="text-sm font-semibold tracking-[0.18em]">
                ALIEP
              </p>

              <p className="mt-0.5 text-[9px] tracking-[0.22em] text-zinc-500">
                DEVELOPER PORTFOLIO
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 backdrop-blur-md">

            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>

            <span className="text-[10px] text-zinc-400">
              Secure Access
            </span>

          </div>

        </div>

        {/* LOGIN CARD */}

        <div className="group relative">

          {/* Outer glow */}

          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/20 via-white/[0.025] to-white/10 opacity-70 blur-[1px]" />

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.13] bg-[#101010]/85 shadow-[0_25px_100px_rgba(0,0,0,0.8)] backdrop-blur-2xl">

            {/* Animated border light */}

            <motion.div
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 2,
              }}
              className="pointer-events-none absolute left-0 top-0 z-20 h-px w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />

            {/* CARD CONTENT */}

            <div className="p-7 sm:p-8">

              {/* Login icon */}

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.055] shadow-[0_0_25px_rgba(255,255,255,0.035)]"
              >
                <LockKeyhole className="h-5 w-5 text-zinc-200" />
              </motion.div>

              {/* Heading */}

              <div className="mb-7">

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-[25px] font-semibold tracking-tight text-white"
                >
                  Welcome back.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="mt-2 text-xs leading-relaxed text-zinc-500"
                >
                  Sign in to manage your portfolio workspace.
                </motion.p>

              </div>

              {/* FORM */}

              <form onSubmit={handleLogin} className="space-y-4">

                {/* EMAIL */}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  className="space-y-2"
                >

                  <label
                    htmlFor="email"
                    className="text-[11px] font-medium text-zinc-400"
                  >
                    Email address
                  </label>

                  <div className="group/input relative">

                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600 transition-colors group-focus-within/input:text-zinc-300" />

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                      placeholder="admin@example.com"
                      className="h-11 w-full rounded-lg border border-white/[0.09] bg-black/40 pl-10 pr-3 text-xs text-white outline-none transition-all duration-300 placeholder:text-zinc-700 hover:border-white/20 focus:border-white/40 focus:bg-white/[0.035] focus:ring-2 focus:ring-white/[0.05]"
                    />

                  </div>

                </motion.div>

                {/* PASSWORD */}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  className="space-y-2"
                >

                  <label
                    htmlFor="password"
                    className="text-[11px] font-medium text-zinc-400"
                  >
                    Password
                  </label>

                  <div className="group/input relative">

                    <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600 transition-colors group-focus-within/input:text-zinc-300" />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className="h-11 w-full rounded-lg border border-white/[0.09] bg-black/40 pl-10 pr-11 text-xs text-white outline-none transition-all duration-300 placeholder:text-zinc-700 hover:border-white/20 focus:border-white/40 focus:bg-white/[0.035] focus:ring-2 focus:ring-white/[0.05]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-600 transition-colors hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff size={15} />
                      ) : (
                        <Eye size={15} />
                      )}
                    </button>

                  </div>

                </motion.div>

                {/* ERROR MESSAGE */}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-red-500/20 bg-red-500/[0.06] px-3 py-2.5 text-[11px] text-red-400"
                    role="alert"
                  >
                    {error}
                  </motion.div>
                )}

                {/* SUBMIT BUTTON */}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65 }}
                  className="pt-2"
                >

                  <button
                    type="submit"
                    disabled={loading}
                    className="group/button relative flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-zinc-100 text-xs font-semibold text-black transition-all duration-300 hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                  >

                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white to-transparent opacity-40 transition-transform duration-700 group-hover/button:translate-x-full" />

                    <span className="relative flex items-center gap-2">

                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Authenticating...
                        </>
                      ) : (
                        <>
                          Sign in to dashboard
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
                        </>
                      )}

                    </span>

                  </button>

                </motion.div>

              </form>

              {/* SECURITY FOOTER */}

              <div className="mt-7 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-5">

                <ShieldCheck className="h-3.5 w-3.5 text-zinc-600" />

                <p className="text-[10px] tracking-wide text-zinc-600">
                  Protected administrative access
                </p>

              </div>

            </div>

            {/* Bottom card lighting */}

            <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          </div>

        </div>

        {/* PAGE FOOTER */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-7 flex items-center justify-between text-[10px] text-zinc-600"
        >

          <span>
            © {new Date().getFullYear()} Aliep Portfolio
          </span>

          <span className="tracking-[0.18em]">
            BUILT WITH PRECISION.
          </span>

        </motion.div>

      </motion.div>

    </main>
  );
}
