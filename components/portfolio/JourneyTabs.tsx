"use client";

import { useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

import type { Experience } from "@/types/experience";
import type { Education } from "@/types/education";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface JourneyTabsProps {
  experiences: Experience[];
  educations: Education[];
}

type JourneyItem =
  | {
      type: "experience";
      data: Experience;
    }
  | {
      type: "education";
      data: Education;
    };

function formatPeriod(start: string, end: string | null) {
  const formatter = new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  const startDate = formatter.format(
    new Date(`${start}T00:00:00Z`)
  );

  const endDate = end
    ? formatter.format(new Date(`${end}T00:00:00Z`))
    : "Present";

  return `${startDate} — ${endDate}`;
}

function TimelineItem({
  period,
  title,
  subtitle,
  metadata,
  onViewMore,
}: {
  period: string;
  title: string;
  subtitle: string;
  metadata?: string | null;
  onViewMore: () => void;
}) {
  return (
    <article className="group grid gap-4 border-b border-white/10 py-7 transition-colors first:pt-2 last:border-b-0 last:pb-2 hover:bg-white/[0.015] md:grid-cols-[180px_1fr] md:gap-8 md:px-3">
      {/* Period */}
      <div className="flex items-start gap-3 md:pt-1">
        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-white/80 transition-transform duration-300 group-hover:scale-125 group-hover:bg-white" />

        <p className="font-mono text-xs tracking-wide text-zinc-500 transition-colors group-hover:text-zinc-400">
          {period}
        </p>
      </div>

      {/* Main Information */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 space-y-1.5">
          <h3 className="text-lg font-medium tracking-tight text-white transition-colors group-hover:text-zinc-200 sm:text-xl">
            {title}
          </h3>

          <p className="text-sm text-zinc-400">
            {subtitle}
          </p>

          {metadata && (
            <div className="pt-1.5">
              <span className="inline-block rounded-sm border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {metadata}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onViewMore}
          className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all duration-200 hover:border-white/30 hover:bg-white hover:text-black active:scale-[0.98]"
        >
          <span>View More</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </article>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-dashed border-white/15 px-6 py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
        {message}
      </p>
    </div>
  );
}

export default function JourneyTabs({
  experiences,
  educations,
}: JourneyTabsProps) {
  const [selectedItem, setSelectedItem] =
    useState<JourneyItem | null>(null);

  const closeDialog = () => setSelectedItem(null);

  const triggerClassName =
    "relative -mb-px !h-auto !w-auto !flex-none cursor-pointer gap-2.5 !rounded-none !border-x-0 !border-t-0 border-b-2 border-transparent !bg-transparent px-1 pb-4 pt-1 text-sm font-normal text-zinc-500 !shadow-none transition-colors duration-200 hover:text-zinc-200 focus-visible:ring-0 data-[state=active]:border-white data-[state=active]:!bg-transparent data-[state=active]:font-medium data-[state=active]:text-white data-[state=active]:!shadow-none";

  return (
    <>
      <Tabs defaultValue="experience" className="w-full">
        {/* Tab Navigation — Underline Clean Style */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 sm:flex-row sm:items-end">
          <TabsList className="!h-auto !w-fit gap-8 !rounded-none !bg-transparent !p-0">
            <TabsTrigger value="experience" className={triggerClassName}>
              <BriefcaseBusiness size={15} />
              <span>Experience</span>
              <span className="font-mono text-[11px] text-zinc-500 transition-colors group-data-[state=active]:text-zinc-300">
                {String(experiences.length).padStart(2, "0")}
              </span>
            </TabsTrigger>

            <TabsTrigger value="education" className={triggerClassName}>
              <GraduationCap size={15} />
              <span>Education</span>
              <span className="font-mono text-[11px] text-zinc-500 transition-colors group-data-[state=active]:text-zinc-300">
                {String(educations.length).padStart(2, "0")}
              </span>
            </TabsTrigger>
          </TabsList>

          <p className="pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
            Professional &amp; Academic Background
          </p>
        </div>

        {/* Experience */}
        <TabsContent value="experience" className="mt-0 outline-none">
          {experiences.length > 0 ? (
            <div>
              {experiences.map((item) => (
                <TimelineItem
                  key={item.id}
                  period={formatPeriod(
                    item.start_date,
                    item.is_current ? null : item.end_date
                  )}
                  title={item.role}
                  subtitle={item.company_name}
                  metadata={item.employment_type}
                  onViewMore={() =>
                    setSelectedItem({
                      type: "experience",
                      data: item,
                    })
                  }
                />
              ))}
            </div>
          ) : (
            <EmptyState message="No work experience added yet." />
          )}
        </TabsContent>

        {/* Education */}
        <TabsContent value="education" className="mt-0 outline-none">
          {educations.length > 0 ? (
            <div>
              {educations.map((item) => (
                <TimelineItem
                  key={item.id}
                  period={formatPeriod(
                    item.start_date,
                    item.end_date
                  )}
                  title={item.degree}
                  subtitle={item.institution}
                  metadata={item.gpa ? `GPA ${item.gpa}` : null}
                  onViewMore={() =>
                    setSelectedItem({
                      type: "education",
                      data: item,
                    })
                  }
                />
              ))}
            </div>
          ) : (
            <EmptyState message="No education history added yet." />
          )}
        </TabsContent>
      </Tabs>

      {/* Detail Dialog — Proporsional & Nyaman Dibaca */}
      <Dialog
        open={!!selectedItem}
        onOpenChange={(open) => {
          if (!open) closeDialog();
        }}
      >
        <DialogContent className="w-[calc(100vw-2rem)]! max-w-[740px]! max-h-[88vh] overflow-y-auto overflow-x-hidden gap-0 rounded-lg border-white/15 bg-[#09090B] p-0 text-white shadow-2xl">
          {selectedItem && (
            <div className="p-6 sm:p-8">
              <DialogHeader className="space-y-3 text-left">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  {selectedItem.type === "experience"
                    ? "01 / Professional Experience"
                    : "02 / Academic Background"}
                </p>

                <div>
                  <DialogTitle className="text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
                    {selectedItem.type === "experience"
                      ? selectedItem.data.role
                      : selectedItem.data.degree}
                  </DialogTitle>

                  <DialogDescription className="mt-2 text-sm font-medium text-zinc-400 sm:text-base">
                    {selectedItem.type === "experience"
                      ? selectedItem.data.company_name
                      : selectedItem.data.institution}
                  </DialogDescription>
                </div>
              </DialogHeader>

              {/* Metadata Row */}
              <div className="mt-6 grid gap-4 border-y border-white/10 py-5 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                    Period
                  </p>
                  <p className="text-sm text-zinc-200">
                    {formatPeriod(
                      selectedItem.data.start_date,
                      selectedItem.type === "experience" &&
                        selectedItem.data.is_current
                        ? null
                        : selectedItem.data.end_date
                    )}
                  </p>
                </div>

                {selectedItem.type === "experience" &&
                  selectedItem.data.employment_type && (
                    <div>
                      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                        Employment Type
                      </p>
                      <p className="text-sm text-zinc-200">
                        {selectedItem.data.employment_type}
                      </p>
                    </div>
                  )}

                {selectedItem.type === "education" &&
                  selectedItem.data.gpa && (
                    <div>
                      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                        GPA
                      </p>
                      <p className="text-sm text-zinc-200">
                        {selectedItem.data.gpa}
                      </p>
                    </div>
                  )}
              </div>

              {/* Description Body */}
              <div className="mt-6 rounded-md border border-white/[0.08] bg-white/[0.02] p-5">
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                  Description &amp; Highlights
                </p>

                <p className="whitespace-pre-line text-sm leading-7 text-zinc-300 sm:text-[15px]">
                  {selectedItem.data.description ||
                    "No additional description available."}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}