import { Share2, GitBranch, Camera, ExternalLink, Link2 } from "lucide-react";

type ProfileSocialLinksProps = {
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;

  setGithubUrl: (value: string) => void;
  setLinkedinUrl: (value: string) => void;
  setInstagramUrl: (value: string) => void;
};

function SocialInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  icon: React.ElementType;
}) {
  const isValidUrl = value.trim().length > 0 && value.startsWith("http");

  return (
    <div className="group relative flex min-w-0 flex-col justify-between rounded-lg border border-slate-800/80 bg-[#0e141d]/70 p-3.5 sm:p-4 transition-all duration-300 hover:border-cyan-500/40 hover:bg-[#0e141d]">
      <div className="flex items-center justify-between gap-2 mb-2.5 min-w-0">
        <label
          htmlFor={id}
          className="font-mono text-xs font-semibold text-slate-300 flex items-center gap-2 min-w-0 truncate"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded bg-slate-800/80 border border-slate-700/60 text-cyan-400 group-hover:border-cyan-500/50 group-hover:text-cyan-300 transition-colors shrink-0">
            <Icon className="h-4 w-4" />
          </div>
          <span className="truncate">{label}</span>
        </label>

        {/* Quick Link Button */}
        {isValidUrl && (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-mono text-[10px] text-cyan-400 hover:text-cyan-300 hover:underline transition-colors shrink-0"
          >
            <span>Test</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      <div className="relative flex items-center min-w-0">
        <input
          id={id}
          type="url"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full min-w-0 rounded bg-[#171a21] border border-slate-800 px-3 py-2 pl-8 font-mono text-xs text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/80 shadow-inner truncate"
        />
        <Link2 className="absolute left-2.5 h-3.5 w-3.5 text-slate-600 pointer-events-none shrink-0" />
      </div>
    </div>
  );
}

export default function ProfileSocialLinks({
  githubUrl,
  linkedinUrl,
  instagramUrl,
  setGithubUrl,
  setLinkedinUrl,
  setInstagramUrl,
}: ProfileSocialLinksProps) {
  return (
    <section className="relative w-full min-w-0 overflow-hidden rounded-xl border border-cyan-900/40 bg-[#171a21]/90 p-4 xs:p-5 sm:p-6 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-md">
      {/* Visual Retro Grid Accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#2a475e_1px,transparent_1px)] [background-size:16px_16px]"
        aria-hidden="true"
      />

      {/* Section Header */}
      <div className="relative z-10 mb-4 sm:mb-6 border-b border-slate-800/80 pb-3 sm:pb-4">
        <h2 className="flex items-center gap-2 font-mono text-sm sm:text-lg font-bold uppercase tracking-wider text-cyan-400 truncate">
          <Share2 className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>Social Networks</span>
        </h2>
        <p className="mt-0.5 font-mono text-[11px] sm:text-xs leading-tight sm:leading-relaxed text-slate-400">
          Tautkan akun media sosial untuk ditampilkan pada portfolio.
        </p>
      </div>

      {/* Dynamic Grid Layout */}
      <div className="relative z-10 grid min-w-0 gap-3 xs:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SocialInput
          id="github_url"
          label="GitHub"
          value={githubUrl}
          onChange={setGithubUrl}
          placeholder="https://github.com/username"
          icon={GitBranch}
        />

        <SocialInput
          id="linkedin_url"
          label="LinkedIn"
          value={linkedinUrl}
          onChange={setLinkedinUrl}
          placeholder="https://linkedin.com/in/username"
          icon={Link2}
        />

        <SocialInput
          id="instagram_url"
          label="Instagram"
          value={instagramUrl}
          onChange={setInstagramUrl}
          placeholder="https://instagram.com/username"
          icon={Camera}
        />
      </div>
    </section>
  );
}