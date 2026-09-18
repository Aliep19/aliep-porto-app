import { MapPin, Mail, User, ShieldCheck } from "lucide-react";

type ProfileOverviewProps = {
  fullName: string;
  headline: string;
  email: string;
  location: string;
  avatarUrl: string;
};

export default function ProfileOverview({
  fullName,
  headline,
  email,
  location,
  avatarUrl,
}: ProfileOverviewProps) {
  return (
    <section className="relative overflow-hidden rounded-xl border border-cyan-900/40 bg-[#171a21]/90 p-4 xs:p-5 sm:p-6 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-md w-full">
      {/* Background Accent Grid / Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#2a475e_1px,transparent_1px)] [background-size:16px_16px]"
        aria-hidden="true"
      />
      <div className="absolute top-0 right-0 h-32 w-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Section */}
      <div className="relative z-10 mb-4 sm:mb-6 border-b border-slate-800/80 pb-3 sm:pb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h2 className="font-mono text-sm sm:text-lg font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-2 truncate">
            <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0" />
            <span>Profile Overview</span>
          </h2>
          <p className="font-mono text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-tight sm:leading-normal">
            Preview live informasi utama profile kamu.
          </p>
        </div>
      </div>

      {/* Profile Details Container */}
      <div className="relative z-10 flex flex-col items-center text-center xs:flex-row xs:items-start xs:text-left gap-4 sm:gap-6">
        {/* Avatar Ring */}
        <div className="relative group shrink-0">
          <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 opacity-60 blur-xs transition duration-300 group-hover:opacity-100" />
          <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0e141d] border-2 border-slate-800">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={fullName || "Profile"}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span className="font-mono text-2xl sm:text-3xl font-bold text-cyan-400">
                {fullName ? (
                  fullName.charAt(0).toUpperCase()
                ) : (
                  <User className="h-8 w-8 sm:h-10 sm:w-10 text-slate-500" />
                )}
              </span>
            )}
          </div>
        </div>

        {/* Info Content */}
        <div className="space-y-1.5 sm:space-y-2 min-w-0 flex-1 w-full">
          <div>
            <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-slate-100 tracking-wide font-sans break-words leading-snug">
              {fullName || (
                <span className="text-slate-500 italic font-normal text-base sm:text-lg">
                  Nama belum diisi
                </span>
              )}
            </h3>

            <p className="font-mono text-xs sm:text-sm text-cyan-400/90 font-medium mt-0.5 break-words">
              {headline || (
                <span className="text-slate-500 italic font-normal text-xs">
                  Headline belum diisi
                </span>
              )}
            </p>
          </div>

          {/* Badges / Metadata */}
          {(location || email) && (
            <div className="flex flex-wrap justify-center xs:justify-start items-center gap-2 sm:gap-3 pt-1.5 sm:pt-2 text-[11px] sm:text-xs font-mono text-slate-300">
              {location && (
                <div className="flex items-center gap-1.5 rounded-md bg-[#0e141d] px-2.5 py-1 border border-slate-800/80 text-slate-300 max-w-full">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{location}</span>
                </div>
              )}

              {email && (
                <div className="flex items-center gap-1.5 rounded-md bg-[#0e141d] px-2.5 py-1 border border-slate-800/80 text-slate-300 max-w-full">
                  <Mail className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate max-w-[200px] xs:max-w-[240px] sm:max-w-xs">{email}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}