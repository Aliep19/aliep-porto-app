"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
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
  | { type: "experience"; data: Experience }
  | { type: "education"; data: Education };

function formatPeriod(start: string, end: string | null) {
  const formatter = new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  const startDate = formatter.format(new Date(`${start}T00:00:00Z`));
  const endDate = end
    ? formatter.format(new Date(`${end}T00:00:00Z`))
    : "Present";

  return `${startDate} — ${endDate}`;
}

function TimelineList({
  items,
  onSelect,
  emptyMessage,
}: {
  items: JourneyItem[];
  onSelect: (item: JourneyItem) => void;
  emptyMessage: string;
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const isExp = item.type === "experience";

        const period = formatPeriod(
          item.data.start_date,
          isExp && item.data.is_current ? null : item.data.end_date
        );
        const title = isExp ? item.data.role : item.data.degree;
        const subtitle = isExp ? item.data.company_name : item.data.institution;
        const badge = isExp
          ? item.data.employment_type
          : item.data.gpa
            ? `GPA ${item.data.gpa}`
            : null;
        const isActive = isExp && item.data.is_current;

        return (
          <article
            key={`${item.type}-${item.data.id}`}
            className="group relative grid grid-cols-[20px_1fr] gap-x-4 md:grid-cols-[170px_24px_1fr] md:gap-x-6"
          >
            {/* Period — Desktop (Left Column) */}
            <div className="hidden pt-1 text-right md:block">
              <p className="font-mono text-xs tracking-wide text-muted-foreground transition-colors group-hover:text-foreground/80">
                {period}
              </p>
            </div>

            {/* Vertical Timeline Track & Node */}
            <div className="relative flex flex-col items-center">
              <span
                className={`relative z-10 mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 transition-transform duration-200 group-hover:scale-110 ${
                  isActive
                    ? "border-sky-400 bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.6)]"
                    : isExp
                      ? "border-foreground/70 bg-background group-hover:border-sky-400"
                      : "border-muted-foreground bg-background group-hover:border-foreground"
                }`}
              />
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="mt-1 w-px flex-1 bg-border"
                />
              )}
            </div>

            {/* Timeline Content */}
            <div className={isLast ? "pb-2" : "pb-9"}>
              {/* Period — Mobile */}
              <p className="mb-1.5 font-mono text-[11px] tracking-wide text-muted-foreground md:hidden">
                {period}
              </p>

              <div className="flex flex-col justify-between gap-4 rounded-xl border border-transparent bg-transparent transition-colors duration-200 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1 space-y-2">
                  {/* Metadata Row */}
                  {badge && (
                    <div>
                      <span className="rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {badge}
                      </span>
                    </div>
                  )}

                  {/* Title & Institution/Company */}
                  <div>
                    <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {subtitle}
                    </p>
                  </div>

                  {/* Concise Description */}
                  {item.data.description && (
                    <p className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-foreground/75">
                      {item.data.description}
                    </p>
                  )}
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-foreground/30 hover:bg-secondary hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Details</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function JourneyTabs({
  experiences,
  educations,
}: JourneyTabsProps) {
  const [selectedItem, setSelectedItem] = useState<JourneyItem | null>(null);

  const experienceItems = useMemo<JourneyItem[]>(
    () => experiences.map((data) => ({ type: "experience", data })),
    [experiences]
  );

  const educationItems = useMemo<JourneyItem[]>(
    () => educations.map((data) => ({ type: "education", data })),
    [educations]
  );

  const triggerClassName =
    "relative -mb-px !h-auto !w-auto !flex-none cursor-pointer gap-2 !rounded-none !border-x-0 !border-t-0 border-b-2 border-transparent !bg-transparent px-1 pb-3.5 pt-1 text-sm font-normal text-muted-foreground !shadow-none transition-colors duration-200 hover:text-foreground focus-visible:ring-0 data-[state=active]:border-foreground data-[state=active]:!bg-transparent data-[state=active]:font-medium data-[state=active]:text-foreground data-[state=active]:!shadow-none";

  return (
    <>
      <Tabs defaultValue="experience" className="w-full">
        {/* Tab Navigation */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border sm:flex-row sm:items-end">
          <TabsList className="!h-auto !w-fit gap-6 !rounded-none !bg-transparent !p-0 sm:gap-8">
            <TabsTrigger value="experience" className={triggerClassName}>
              <BriefcaseBusiness size={15} />
              <span>Experience</span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {String(experienceItems.length).padStart(2, "0")}
              </span>
            </TabsTrigger>

            <TabsTrigger value="education" className={triggerClassName}>
              <GraduationCap size={15} />
              <span>Education</span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {String(educationItems.length).padStart(2, "0")}
              </span>
            </TabsTrigger>
          </TabsList>

          <p className="hidden pb-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:block">
            Professional &amp; Academic Background
          </p>
        </div>

        {/* Experience */}
        <TabsContent value="experience" className="mt-0 outline-none">
          <TimelineList
            items={experienceItems}
            onSelect={setSelectedItem}
            emptyMessage="No work experience added yet."
          />
        </TabsContent>

        {/* Education */}
        <TabsContent value="education" className="mt-0 outline-none">
          <TimelineList
            items={educationItems}
            onSelect={setSelectedItem}
            emptyMessage="No education history added yet."
          />
        </TabsContent>
      </Tabs>

      {/* Detail Dialog */}
      <Dialog
        open={!!selectedItem}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        <DialogContent className="w-[calc(100vw-2rem)]! max-w-[700px]! max-h-[86dvh] gap-0 overflow-x-hidden overflow-y-auto rounded-2xl border-border bg-card p-0 text-foreground shadow-2xl">
          {selectedItem && (
            <div className="p-6 sm:p-8">
              <DialogHeader className="space-y-2.5 text-left">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-400">
                  {selectedItem.type === "experience"
                    ? "Experience"
                    : "Education"}
                </p>

                <div>
                  <DialogTitle className="text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                    {selectedItem.type === "experience"
                      ? selectedItem.data.role
                      : selectedItem.data.degree}
                  </DialogTitle>

                  <DialogDescription className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                    {selectedItem.type === "experience"
                      ? selectedItem.data.company_name
                      : selectedItem.data.institution}
                  </DialogDescription>
                </div>
              </DialogHeader>

              {/* Metadata Row */}
              <div className="mt-6 grid gap-4 border-y border-border py-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Period
                  </p>
                  <p className="text-sm text-foreground">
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
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                        Employment Type
                      </p>
                      <p className="text-sm text-foreground">
                        {selectedItem.data.employment_type}
                      </p>
                    </div>
                  )}

                {selectedItem.type === "education" && selectedItem.data.gpa && (
                  <div>
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      GPA
                    </p>
                    <p className="text-sm text-foreground">
                      {selectedItem.data.gpa}
                    </p>
                  </div>
                )}
              </div>

              {/* Description Body */}
              <div className="mt-6">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  Highlights
                </p>
                <p className="whitespace-pre-line text-sm leading-7 text-foreground/85">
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