import { User, Briefcase, Mail, Phone, MapPin, AlignLeft, UserCheck } from "lucide-react";

type ProfilePersonalInfoProps = {
  fullName: string;
  headline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;

  setFullName: (value: string) => void;
  setHeadline: (value: string) => void;
  setBio: (value: string) => void;
  setEmail: (value: string) => void;
  setPhone: (value: string) => void;
  setLocation: (value: string) => void;
};

function InputField({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  icon: Icon,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  icon: React.ElementType;
}) {
  return (
    <div className="space-y-1.5 w-full">
      <label
        htmlFor={id}
        className="font-mono text-[11px] sm:text-xs font-medium text-slate-300 flex items-center gap-1.5"
      >
        <Icon className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
        <span className="truncate">{label}</span>
      </label>

      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded bg-[#0e141d] border border-slate-800 px-3 sm:px-3.5 py-2 sm:py-2.5 font-mono text-xs text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/80 shadow-inner"
      />
    </div>
  );
}

export default function ProfilePersonalInfo({
  fullName,
  headline,
  bio,
  email,
  phone,
  location,
  setFullName,
  setHeadline,
  setBio,
  setEmail,
  setPhone,
  setLocation,
}: ProfilePersonalInfoProps) {
  return (
    <section className="relative overflow-hidden rounded-xl border border-cyan-900/40 bg-[#171a21]/90 p-4 xs:p-5 sm:p-6 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-md w-full">
      {/* Visual Retro Grid Accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#2a475e_1px,transparent_1px)] [background-size:16px_16px]"
        aria-hidden="true"
      />

      {/* Section Header */}
      <div className="relative z-10 mb-4 sm:mb-6 border-b border-slate-800/80 pb-3 sm:pb-4">
        <h2 className="font-mono text-sm sm:text-lg font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-2 truncate">
          <UserCheck className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>Personal Information</span>
        </h2>
        <p className="font-mono text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-tight sm:leading-normal">
          Informasi dasar yang ditampilkan pada portfolio.
        </p>
      </div>

      {/* Form Fields Grid */}
      <div className="relative z-10 grid gap-3.5 sm:gap-5 grid-cols-1 sm:grid-cols-2">
        <InputField
          id="full_name"
          label="Full Name"
          value={fullName}
          onChange={setFullName}
          placeholder="Nama lengkap"
          icon={User}
        />

        <InputField
          id="headline"
          label="Headline"
          value={headline}
          onChange={setHeadline}
          placeholder="Full Stack Developer"
          icon={Briefcase}
        />

        <InputField
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="email@example.com"
          icon={Mail}
        />

        <InputField
          id="phone"
          label="Phone"
          value={phone}
          onChange={setPhone}
          placeholder="+62..."
          icon={Phone}
        />

        <div className="sm:col-span-2">
          <InputField
            id="location"
            label="Location"
            value={location}
            onChange={setLocation}
            placeholder="Jakarta, Indonesia"
            icon={MapPin}
          />
        </div>

        {/* Textarea Bio Field */}
        <div className="space-y-1.5 sm:col-span-2 w-full">
          <label
            htmlFor="bio"
            className="font-mono text-[11px] sm:text-xs font-medium text-slate-300 flex items-center gap-1.5"
          >
            <AlignLeft className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span>Bio</span>
          </label>

          <textarea
            id="bio"
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            rows={4}
            placeholder="Ceritakan tentang diri kamu..."
            className="w-full resize-y rounded bg-[#0e141d] border border-slate-800 px-3 sm:px-3.5 py-2 sm:py-2.5 font-mono text-xs text-slate-100 placeholder-slate-600 outline-none transition-all duration-200 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/80 shadow-inner"
          />
        </div>
      </div>
    </section>
  );
}