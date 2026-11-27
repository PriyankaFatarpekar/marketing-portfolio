
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const coverColorClass =
    project.slug === "skyline-properties"
      ? "bg-[#DCE5DC]"
      : project.slug === "skyline-lead-generation"
        ? "bg-[#E8D8C9]"
        : project.color;

  const textColor = "text-[#292B29]";
  const mutedColor = "text-black/45";
  const accentColor = "bg-[#1F6653]/50";

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <article>
        {/* PROJECT COVER */}
        <div
          className={`relative aspect-[16/10] overflow-hidden rounded-3xl ${coverColorClass}`}
        >
          {/* PROJECT NUMBER */}
          <span
            className="absolute -bottom-10 -right-3 select-none text-[190px] font-bold leading-none tracking-tighter text-black/[0.045]"
            aria-hidden="true"
          >
            {project.number}
          </span>

          {/* PROJECT DETAILS */}
          <div className="absolute inset-0 p-7">
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.2em] ${mutedColor}`}
                >
                  PROJECT {project.number}
                </p>

                <p
                  className={`mt-3 text-sm font-medium ${textColor}`}
                >
                  {project.category}
                </p>
              </div>

         {/* ARROW */}
<span className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/60 text-[#292B29] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#1F6653] group-hover:text-white">
  <ArrowUpRight size={20} strokeWidth={1.8} />
</span>
            </div>

            {/* TITLE */}
            <div className="absolute bottom-7 left-7 right-7">
              <h3
                className={`max-w-lg text-3xl font-semibold leading-tight tracking-tight ${textColor}`}
              >
                {project.title}
              </h3>

              <div className="mt-5 flex items-center gap-3">
                <span className={`h-px w-10 ${accentColor}`} />

                <span
                  className={`text-xs font-medium uppercase tracking-[0.16em] ${mutedColor}`}
                >
                  Explore Case Study
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* DESCRIPTION AND TAGS */}
        <div className="mt-5">
          <p className="max-w-2xl text-sm leading-6 text-[#686862]">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/10 px-3 py-1.5 text-xs text-[#666660]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
