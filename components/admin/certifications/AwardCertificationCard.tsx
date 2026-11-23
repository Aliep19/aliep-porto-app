"use client";

import {
  Award,
  CalendarDays,
  ExternalLink,
  Pencil,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { AwardCertification } from "./AwardCertificationForm";

type Props = {
  item: AwardCertification;
  onEdit: (item: AwardCertification) => void;
  onDelete: (item: AwardCertification) => void;
  getCredentialUrl: (value: string | null) => string | null;
};

export default function AwardCertificationCard({
  item,
  onEdit,
  onDelete,
  getCredentialUrl,
}: Props) {
  const credentialUrl = getCredentialUrl(item.credential_url);

  const formattedDate = new Date(
    `${item.issue_date}T00:00:00`
  ).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const isAward = item.type === "award";

  return (
    <article className="group relative flex flex-col rounded-xl border border-white/10 bg-[#151d26] p-5 transition hover:border-cyan-400/30">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${
            isAward
              ? "bg-amber-400/10 text-amber-300"
              : "bg-cyan-400/10 text-cyan-300"
          }`}
        >
          {isAward ? <Award size={21} /> : <ShieldCheck size={21} />}
        </div>

        <span
          className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
            isAward
              ? "bg-amber-400/10 text-amber-300"
              : "bg-cyan-400/10 text-cyan-300"
          }`}
        >
          {item.type}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="text-base font-semibold leading-snug text-white">
          {item.title}
        </h3>

        <p className="mt-2 text-sm text-slate-400">{item.issuer}</p>

        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={14} />
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        {credentialUrl ? (
          <a
            href={credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            Lihat Credential
            <ExternalLink size={13} />
          </a>
        ) : (
          <span className="text-xs text-slate-600">No credential</span>
        )}

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(item)}
            title="Edit"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-cyan-300"
          >
            <Pencil size={15} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(item)}
            title="Delete"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-400"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}