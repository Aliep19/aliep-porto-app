
import ProjectGallery from "./ProjectGallery";
import { getFeaturedProjects } from "@/services/project.service";

export default async function ProjectSection() {
  const projects = await getFeaturedProjects();

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1200px] px-5 py-24 lg:px-0 lg:py-32"
    >
      {/* Section Heading */}
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">
            02 / Selected Works
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Things I've built.
          </h2>

          <p className="max-w-lg text-sm leading-6 text-zinc-400">
            A collection of projects that reflect my experience,
            technical skills, and passion for building digital solutions.
          </p>
        </div>

        <span className="font-mono text-xs text-zinc-500">
          {String(projects.length).padStart(2, "0")} PROJECTS
        </span>
      </div>

      {/* Project Cards & Detail Modal */}
      <ProjectGallery projects={projects} />

    </section>
  );
}
