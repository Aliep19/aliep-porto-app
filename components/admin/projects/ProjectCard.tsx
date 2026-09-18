import type { Project } from "./types";

type ProjectCardProps = {
  project: Project;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ProjectCard({
  project,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  const coverImage = project.screenshots?.[0];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0d1117] transition-all duration-300 hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl hover:shadow-black/40">
      
      {/* Cover Image Area */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#070a0f]">
        {coverImage ? (
          <img
            src={coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">
            No screenshots available
          </div>
        )}

        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent opacity-80" />

        {/* Badges Overlay */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          {project.is_featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-400 backdrop-blur-md">
              <span className="text-xs">★</span> Featured
            </span>
          ) : (
            <span />
          )}

          <span className="rounded-full border border-slate-700/50 bg-[#070a0f]/80 px-2.5 py-0.5 text-[11px] font-mono text-slate-400 backdrop-blur-md">
            #{project.sort_order}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Title & Action Icons */}
          <div className="mb-2 flex items-start justify-between gap-2">
            <div>
              <h3 className="line-clamp-1 text-base font-semibold text-slate-100 transition group-hover:text-white">
                {project.title}
              </h3>

              {project.role && (
                <p className="mt-0.5 text-xs font-medium text-slate-400">
                  {project.role}
                </p>
              )}
            </div>

            {/* Quick Action Icons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onEdit}
                title="Edit Project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#070a0f] text-slate-400 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" />
                  <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10a.75.75 0 000-1.5H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={onDelete}
                title="Delete Project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 01.75.72v5.25a.75.75 0 01-1.5 0V8.44a.75.75 0 01.75-.72zm3.34 0a.75.75 0 01.75.72v5.25a.75.75 0 01-1.5 0V8.44a.75.75 0 01.75-.72z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Description */}
          <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-slate-400">
            {project.description || "Belum ada deskripsi."}
          </p>

          {/* Tech Stack Pills */}
          {project.tech_stack && project.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tech_stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-800 bg-[#070a0f] px-2 py-0.5 text-[11px] font-medium text-slate-300"
                >
                  {tech}
                </span>
              ))}

              {project.tech_stack.length > 4 && (
                <span className="rounded-md border border-slate-800/80 bg-[#070a0f]/50 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                  +{project.tech_stack.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}