import { getEducations } from "@/services/education.service";
import { getExperiences } from "@/services/experience.service";
import JourneyTabs from "./JourneyTabs";

export default async function JourneySection() {
  const [experiences, educations] = await Promise.all([
    getExperiences(),
    getEducations(),
  ]);

  return (
    <section
      id="experience"
      className="border-t border-white/10 bg-[#09090B] px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              04 / My Journey
            </p>

            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              The path
              <br />
              <span className="text-zinc-500">so far.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-zinc-500">
            A timeline of my professional experience and
            academic background.
          </p>
        </div>

        <JourneyTabs
          experiences={experiences}
          educations={educations}
        />
      </div>
    </section>
  );
}