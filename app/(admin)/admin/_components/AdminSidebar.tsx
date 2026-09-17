"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  User, 
  FolderKanban, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Award, 
  Mail, 
  LayoutDashboard,
  ShieldCheck,
  ChevronRight,
  Menu,
  X
} from "lucide-react";

const navigationMenu = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Profile", href: "/admin/profile", icon: User },
  { name: "Projects", href: "/admin/projects", icon: FolderKanban },
  { name: "Work Experiences", href: "/admin/experiences", icon: Briefcase },
  { name: "Educations", href: "/admin/educations", icon: GraduationCap },
  { name: "Skills & Tech", href: "/admin/skills", icon: Code2 },
  { name: "Awards & Certs", href: "/admin/certifications", icon: Award },
  { name: "Messages", href: "/admin/messages", icon: Mail },
];

export default function AdminSidebar({ userEmail }: { userEmail?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Top Mobile Bar - Hanya muncul di layar HP/Tablet (md:hidden) */}
      <div className="md:hidden sticky top-0 z-40 bg-[#171a21]/95 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-br from-cyan-500 to-blue-600 font-mono font-black text-black text-xs shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            AP
          </div>
          <span className="font-mono text-sm font-bold tracking-wider text-cyan-400">
            ALIEP PORTO
          </span>
        </div>

        {/* Tombol Hamburger/Close */}
        <button
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar Navigation"
          className="p-2 rounded bg-[#1b2838] border border-slate-700/60 text-slate-300 hover:text-cyan-400 focus:outline-none"
        >
          {isOpen ? <X className="h-5 w-5 text-cyan-400" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Backdrop Dimmer untuk Mobile ketika Sidebar Terbuka */}
      {isOpen && (
        <div 
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Main Container */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-[#171a21] border-r border-slate-800/80 flex flex-col transition-transform duration-200 ease-in-out shrink-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-gradient-to-br from-cyan-500 to-blue-600 font-mono font-black text-black shadow-[0_0_12px_rgba(6,182,212,0.35)] shrink-0">
              AP
            </div>
            <div>
              <h1 className="font-mono text-sm font-bold tracking-wider text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.25)]">
                ALIEP PORTO
              </h1>
              <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-emerald-400" /> Admin Console
              </p>
            </div>
          </div>

          {/* Tombol Tutup Khusus Mobile di dalam Sidebar Header */}
          <button
            onClick={closeSidebar}
            aria-label="Close Sidebar"
            className="md:hidden p-1.5 rounded text-slate-400 hover:text-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sidebar Menu Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <div className="px-2 py-1.5 font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Main Navigation
          </div>
          {navigationMenu.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeSidebar} // Otomatis menutup sidebar saat link diklik di HP
                className={`group flex items-center justify-between px-3 py-2.5 rounded font-mono text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-[#1b2838] text-cyan-400 border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.1)]"
                    : "text-slate-400 hover:text-cyan-400 hover:bg-[#1b2838] border border-transparent hover:border-cyan-900/40"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-cyan-400"}`} />
                  <span>{item.name}</span>
                </div>
                <ChevronRight className={`h-3 w-3 transition-opacity ${isActive ? "opacity-100 text-cyan-400" : "opacity-0 group-hover:opacity-100 text-cyan-400"}`} />
              </Link>
            );
          })}
        </nav>

        {/* User Status / Sidebar Footer */}
        <div className="p-3 border-t border-slate-800/80 bg-[#0e141d]/60 font-mono text-[11px] text-slate-500 space-y-2">
          {userEmail && (
            <div className="truncate text-slate-400 text-[10px] bg-[#171a21] px-2 py-1 rounded border border-slate-800">
              User: <span className="text-slate-300">{userEmail}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Online
            </span>
            <span className="text-[10px] border border-slate-800 px-1.5 py-0.5 rounded bg-[#171a21]">
              v2.0
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}