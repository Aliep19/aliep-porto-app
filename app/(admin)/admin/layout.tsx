import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "@/components/admin/LogoutButton";
import AdminSidebar from "./_components/AdminSidebar";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();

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
        <header className="hidden md:flex sticky top-0 z-30 border-b border-cyan-900/30 bg-[#171a21]/90 backdrop-blur-md px-6 py-3 items-center justify-between">
          <div className="font-mono text-xs text-slate-400 flex items-center gap-2">
            <span className="text-cyan-400">root</span>
            <span>/</span>
            <span className="text-slate-200">admin</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded bg-[#1b2838] border border-slate-700/50 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs text-slate-300">
                {user.email}
              </span>
            </div>
            <LogoutButton />
          </div>
        </header>

        {/* Top Header Mini untuk Mobile (Samping Kanan Tombol Burger) */}
        <div className="md:hidden flex justify-end p-3 bg-[#171a21]/50 border-b border-slate-800/40">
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