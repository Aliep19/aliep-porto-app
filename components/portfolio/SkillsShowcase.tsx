"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import type { Skill } from "./SkillsSection";

type SkillsShowcaseProps = {
  skills: Skill[];
};

const MIN_MARQUEE_SKILLS = 6;

export default function SkillsShowcase({
  skills,
}: SkillsShowcaseProps) {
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
          item.name.trim().toLowerCase() ===
          skill.name.trim().toLowerCase()
      );

      if (!alreadyExists) {
        existing.push(skill);
      }
    });

    return Array.from(grouped.entries()).map(
      ([name, items]) => ({
        name,
        items,
      })
    );
  }, [skills]);

  const totalSkills = categories.reduce(
    (total, category) => total + category.items.length,
    0
  );

  if (categories.length === 0) return null;

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#09090B] py-12 md:py-2"
    >
      <div className="mx-auto w-full max-w-7xl px-5 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-12"
        >
        </motion.div>

        {/* Single Main Container */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#101012] shadow-[0_20px_80px_rgba(0,0,0,0.18)]"
        >
          {/* Container Header */}
          <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-4 md:px-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-500" />
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-800" />
              </div>

              <span className="font-mono text-[9px] tracking-[0.16em] text-zinc-500 md:text-[10px]">
                MY TECHNICAL STACK
              </span>
            </div>
          </div>

          {/* All Categories */}
          <div className="divide-y divide-zinc-800/80">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className="py-7 md:py-9"
              >
                {/* Category Heading */}
                <div className="mb-6 flex items-center justify-between gap-4 px-5 md:px-8">
                  <div className="flex min-w-0 items-center gap-3 md:gap-4">
                    <span className="font-mono text-[11px] text-zinc-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold tracking-wide text-zinc-200 md:text-base">
                        {category.name}
                      </h3>

                      <p className="mt-1 text-[10px] text-zinc-600 md:text-xs">
                        {category.items.length} technologies
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-[9px] tracking-widest text-zinc-600">
                    {String(category.items.length).padStart(2, "0")} ITEMS
                  </span>
                </div>

                {/* Skill Collection */}
                <SkillCollection
                  skills={category.items}
                  direction={index % 2 === 0 ? "left" : "right"}
                  reducedMotion={Boolean(prefersReducedMotion)}
                />
              </motion.div>
            ))}
          </div>

          {/* Container Footer */}
          <div className="flex flex-col justify-between gap-3 border-t border-zinc-800/80 px-5 py-5 sm:flex-row sm:items-center md:px-8">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              <span className="font-mono text-[9px] tracking-[0.15em] text-zinc-600">
                ALWAYS LEARNING · ALWAYS BUILDING
              </span>
            </div>

            <span className="font-mono text-[9px] tracking-widest text-zinc-600">
              {String(totalSkills).padStart(2, "0")} TOTAL SKILLS
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------
   SKILL COLLECTION
---------------------------------- */

function SkillCollection({
  skills,
  direction,
  reducedMotion,
}: {
  skills: Skill[];
  direction: "left" | "right";
  reducedMotion: boolean;
}) {
  const shouldAnimate =
    !reducedMotion && skills.length >= MIN_MARQUEE_SKILLS;

  return (
    <div className="relative overflow-hidden">
      {shouldAnimate ? (
        <motion.div
          className="flex w-max"
          animate={{
            x:
              direction === "left"
                ? ["0%", "-50%"]
                : ["-50%", "0%"],
          }}
          transition={{
            duration: Math.max(24, skills.length * 4),
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 gap-3 pr-3 md:gap-4 md:pr-4"
            >
              {skills.map((skill) => (
                <SkillItem
                  key={`${copy}-${skill.id}`}
                  skill={skill}
                />
              ))}
            </div>
          ))}
        </motion.div>
      ) : (
        <div className="flex flex-wrap gap-3 px-5 md:px-8">
          {skills.map((skill) => (
            <SkillItem key={skill.id} skill={skill} />
          ))}
        </div>
      )}

      {shouldAnimate && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#101012] to-transparent md:w-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-[#101012] to-transparent md:w-10" />
        </>
      )}
    </div>
  );
}

/* ---------------------------------
   SKILL ITEM
---------------------------------- */

function SkillItem({ skill }: { skill: Skill }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      whileHover={{
        y: -4,
        borderColor: "rgba(161,161,170,0.55)",
        backgroundColor: "#202024",
      }}
      whileTap={{ scale: 0.97 }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 24,
      }}
      className="group flex min-w-[145px] items-center gap-3 rounded-xl border border-zinc-800/80 bg-[#171719] px-4 py-3.5 sm:min-w-[160px] sm:px-5 md:py-4"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#202023] transition-colors duration-300 group-hover:border-zinc-700">
        {skill.icon_url && !imageError ? (
          <img
            src={skill.icon_url}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-6 w-6 object-contain"
          />
        ) : (
          <span className="font-mono text-sm font-semibold text-zinc-400">
            {skill.name.slice(0, 1).toUpperCase()}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="whitespace-nowrap text-sm font-medium text-zinc-200 transition-colors group-hover:text-white">
          {skill.name}
        </p>
      </div>

      <span className="ml-auto shrink-0 text-xs text-zinc-700 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-300">
        ↗
      </span>
    </motion.div>
  );
}