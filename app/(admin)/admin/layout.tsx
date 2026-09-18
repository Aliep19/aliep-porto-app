import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "@/components/admin/LogoutButton";
import AdminSidebar from "../../../components/admin/AdminSidebar";
import AdminClock from "../../../components/admin/AdminClock";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const requestHeaders = await headers();
  const pathname = (
    requestHeaders.get("x-invoke-path") ??
    requestHeaders.get("x-nextjs-url") ??
    requestHeaders.get("referer") ??
    "/admin"
  ).split("?")[0];
  const routeLabel = pathname
    .replace(/^\/admin\/?/, "")
    .split("/")
    .filter(Boolean)
    .map((segment) =>
      decodeURIComponent(segment)
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase()),
    )
    .join(" / ");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Proteksi Halaman Admin
  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#0e141d] text-slate-200 font-sans antialiased selection:bg-cyan-500 selection:text-black flex flex-col md:flex-row">
      {/* Background Grid Accent Retro Global */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#2a475e_1px,transparent_1px)] [background-size:20px_20px] z-0" 
        aria-hidden="true"
      />

      {/* Sidebar Responsif (Mobile Burger & Desktop Fixed) */}
      <AdminSidebar userEmail={user.email} />

      {/* Area Konten Utama */}
      <div className="flex-1 flex flex-col min-w-0 z-10 min-h-screen">
        {/* Top Header Navbar Desktop */}
        <header className="hidden md:flex sticky top-0 z-30 items-center justify-between gap-6 border-b border-cyan-900/30 bg-[#171a21]/90 px-6 py-3.5 backdrop-blur-md">
          <div className="min-w-0">
            <h1 className="font-mono text-sm sm:text-lg font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-2 truncate">
              <span className="text-[10px] sm:text-xs text-slate-400 font-mono tracking-widest">
                Admin Panel
              </span>
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <AdminClock />
            <div className="flex items-center gap-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-[9px] uppercase tracking-widest text-emerald-400/70">
                  Authenticated
                </p>
                <p className="max-w-44 truncate font-mono text-xs text-slate-200">
                  {user.email}
                </p>
              </div>
            </div>
            <LogoutButton />
          </div>
        </header>

        {/* Top Header Mini untuk Mobile (Samping Kanan Tombol Burger) */}
        <div className="flex items-center justify-between border-b border-slate-800/40 bg-[#171a21]/50 px-4 py-2.5 md:hidden">
          <AdminClock />
          <LogoutButton />
        </div>

        {/* Container Halaman Dinamis (Rendered Pages) */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}