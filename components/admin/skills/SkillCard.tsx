"use client";

import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Skill } from "./SkillForm";

type SkillCardProps = {
  skill: Skill;
  onEdit: (skill: Skill) => void;
  onDelete: (skill: Skill) => void;
};

export default function SkillCard({
  skill,
  onEdit,
  onDelete,
}: SkillCardProps) {
  const supabase = createClient();

  const iconUrl = skill.proficiency_level
    ? supabase.storage
        .from("portfolio")
        .getPublicUrl(skill.proficiency_level).data.publicUrl
    : null;

  return (
    <div className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#151e27] p-4 transition hover:border-cyan-400/30">
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white p-2">
          {iconUrl ? (
            <Image
              src={iconUrl}
              alt={`${skill.name} icon`}
              fill
              unoptimized
              className="object-contain p-2"
            />
          ) : (
            <span className="text-xs text-slate-500">No icon</span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">
            {skill.name}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{skill.category}</p>
        </div>
      </div>

      <div className="ml-3 flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => onEdit(skill)}
          aria-label={`Edit ${skill.name}`}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-cyan-400/10 hover:text-cyan-400"
        >
          <Pencil size={16} />
        </button>

        <button
          type="button"
          onClick={() => onDelete(skill)}
          aria-label={`Delete ${skill.name}`}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-400/10 hover:text-red-400"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}