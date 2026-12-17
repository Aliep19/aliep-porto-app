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

import { motion, useReducedMotion } from "motion/react";

export default function LoginPage() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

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
    <main className="relative flex min-h-screen items-center justify-center bg-transparent px-5 py-12 text-foreground">
      {/* =====================================
          MAIN CONTENT
      ===================================== */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-full max-w-[400px]"
      >
        {/* BRAND HEADER */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/70 backdrop-blur-md">
              <span className="text-base font-bold tracking-tighter text-foreground">
                A.
              </span>
            </div>

            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-foreground">
                ALIEP
              </p>
              <p className="mt-0.5 text-[10px] tracking-[0.2em] text-muted-foreground">
                DEVELOPER PORTFOLIO
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              {!shouldReduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>

            <span className="text-[11px] text-muted-foreground">
              Secure Access
            </span>
          </div>
        </div>

        {/* LOGIN CARD */}
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/80 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          {/* Subtle top edge highlight */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />

          {/* CARD CONTENT */}
          <div className="p-7 sm:p-8">
            {/* Login icon */}
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary/60">
              <LockKeyhole className="h-5 w-5 text-foreground" />
            </div>

            {/* Heading */}
            <div className="mb-7">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Welcome back.
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Sign in to manage your portfolio workspace.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* EMAIL */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-[12px] font-medium text-foreground/85"
                >
                  Email address
                </label>

                <div className="group/input relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within/input:text-foreground" />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    placeholder="admin@example.com"
                    className="h-11 w-full rounded-lg border border-input bg-background/50 pl-10 pr-3.5 text-[14px] text-foreground outline-none transition-colors duration-200 placeholder:text-[14px] placeholder:text-muted-foreground/70 hover:border-foreground/30 focus:border-foreground/50 focus:bg-background/70 focus:ring-2 focus:ring-ring/30"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-[12px] font-medium text-foreground/85"
                >
                  Password
                </label>

                <div className="group/input relative">
                  <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within/input:text-foreground" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="h-11 w-full rounded-lg border border-input bg-background/50 pl-10 pr-11 text-[14px] text-foreground outline-none transition-colors duration-200 placeholder:text-[14px] placeholder:text-muted-foreground/70 hover:border-foreground/30 focus:border-foreground/50 focus:bg-background/70 focus:ring-2 focus:ring-ring/30"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <motion.div
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                  className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-[12px] leading-snug text-destructive"
                  role="alert"
                >
                  {error}
                </motion.div>
              )}

              {/* SUBMIT BUTTON */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="group/button flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[14px] font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign in to dashboard</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* SECURITY FOOTER */}
            <div className="mt-7 flex items-center justify-center gap-2 border-t border-border pt-5">
              <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground" />
              <p className="text-[11px] tracking-wide text-muted-foreground">
                Protected administrative access
              </p>
            </div>
          </div>
        </div>

        {/* PAGE FOOTER */}
        <div className="mt-7 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>© {new Date().getFullYear()} Aliep Portfolio</span>
          <span className="tracking-[0.16em]">BUILT WITH PRECISION.</span>
        </div>
      </motion.div>
    </main>
  );
}