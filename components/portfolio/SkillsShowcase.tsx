"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";

import type { Skill } from "./SkillsSection";

type SkillsShowcaseProps = {
  skills: Skill[];
};

function getCategoryMeta(name: string) {
  const lower = name.toLowerCase();

  if (lower.includes("mobile")) {
    return {
      icon: Smartphone,
      iconClass: "text-pink-400",
      hoverBorder: "hover:border-pink-400/40",
    };
  }
  if (lower.includes("front") || lower.includes("web") || lower.includes("ui")) {
    return {
      icon: Globe,
      iconClass: "text-sky-400",
      hoverBorder: "hover:border-sky-400/40",
    };
  }
  if (lower.includes("back") || lower.includes("api") || lower.includes("server")) {
    return {
      icon: Server,
      iconClass: "text-emerald-400",
      hoverBorder: "hover:border-emerald-400/40",
    };
  }
  if (lower.includes("data") || lower.includes("db")) {
    return {
      icon: Database,
      iconClass: "text-violet-400",
      hoverBorder: "hover:border-violet-400/40",
    };
  }
  if (lower.includes("devops") || lower.includes("cloud") || lower.includes("infra")) {
    return {
      icon: Cpu,
      iconClass: "text-indigo-400",
      hoverBorder: "hover:border-indigo-400/40",
    };
  }
  if (lower.includes("tool") || lower.includes("other")) {
    return {
      icon: Wrench,
      iconClass: "text-amber-400",
      hoverBorder: "hover:border-amber-400/40",
    };
  }
  if (lower.includes("lang")) {
    return {
      icon: Code2,
      iconClass: "text-cyan-400",
      hoverBorder: "hover:border-cyan-400/40",
    };
  }

  return {
    icon: Layers,
    iconClass: "text-sky-400",
    hoverBorder: "hover:border-sky-400/40",
  };
}

export default function SkillsShowcase({ skills }: SkillsShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  const categories = useMemo(() => {
    const grouped = new Map<string, Skill[]>();

    skills.forEach((skill) => {
      const category = skill.category.trim();
      if (!category) return;

      if (!grouped.has(category)) {
        grouped.set(category, []);
      }

      const existing = grouped.get(category)!;
      const alreadyExists = existing.some(
        (item) =>
          item.name.trim().toLowerCase() === skill.name.trim().toLowerCase()
      );

      if (!alreadyExists) {
        existing.push(skill);
      }
    });

    return Array.from(grouped.entries()).map(([name, items]) => ({
      name,
      items,
    }));
  }, [skills]);

  if (categories.length === 0) return null;

  return (
    <section id="skills" className="relative py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-8 md:mb-10"
        >
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
            Skills &amp; Technologies
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Technical Stack
          </h2>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {categories.map((category, index) => {
            const { icon: Icon, iconClass, hoverBorder } = getCategoryMeta(
              category.name
            );

            return (
              <motion.div
                key={category.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl border border-border bg-card/75 p-6 backdrop-blur-md transition-colors duration-300 md:p-7 ${hoverBorder}`}
              >
                {/* Category Header */}
                <div className="mb-5 flex items-center gap-3">
                  <Icon className={`h-5 w-5 shrink-0 ${iconClass}`} />
                  <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
                    {category.name}
                  </h3>
                </div>

                {/* Pill Badges */}
                <div className="flex flex-wrap gap-2.5 md:gap-3">
                  {category.items.map((skill) => (
                    <SkillPill key={skill.id} skill={skill} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------
   SKILL PILL
---------------------------------- */

function SkillPill({ skill }: { skill: Skill }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="inline-flex h-10 items-center gap-2.5 rounded-full border border-border/80 bg-secondary/45 px-4 text-foreground/90 transition-colors duration-200 hover:border-foreground/25 hover:bg-secondary/80 hover:text-foreground">
      {skill.icon_url && !imageError ? (
        <img
          src={skill.icon_url}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="h-5 w-5 shrink-0 object-contain"
        />
      ) : (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-background/60 font-mono text-[10px] font-semibold text-muted-foreground">
          {skill.name.slice(0, 1).toUpperCase()}
        </span>
      )}

      <span className="whitespace-nowrap text-sm font-medium">
        {skill.name}
      </span>
    </div>
  );
}