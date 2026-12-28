import Image from "next/image";
import { ProjectCardLink } from "./ProjectLinks";
import { ProjectPreview } from "./ProjectPreview";
import { ArrowUpRight } from "lucide-react";
import { projectsData, type Project } from "@/data/projectsData";
import { ProjectTechStack } from "./ProjectTechStack";
import styles from "./project-artwork.module.css";

function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  const { highlight } = project.details;

  return (
    <ProjectCardLink slug={project.slug} title={project.title}>
      <div className="relative grid aspect-[1.25] place-items-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900/60 sm:aspect-[1.4]">
        <div
          data-project={project.slug}
          className={`${styles.artwork} absolute inset-0 isolate opacity-0 motion-safe:transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100`}
        >
          <Image
            src={project.backgroundImage}
            alt=""
            fill
            sizes="(min-width: 72rem) 20vw, (min-width: 48rem) 40vw, 100vw"
            className="object-cover"
          />
        </div>
        <ProjectPreview
          project={project}
          preload={priority}
          sizes="(min-width: 72rem) 18vw, (min-width: 48rem) 35vw, 90vw"
          className="w-[86%] shadow-xl ring-1 ring-black/10 motion-safe:transition-transform duration-300 motion-safe:group-hover:scale-[0.96] motion-safe:group-focus-visible:scale-[0.96] dark:ring-white/15"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-1">
        <h3 className="text-base font-semibold tracking-tight text-zinc-950 text-shadow-none dark:text-zinc-50">{project.title}</h3>
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="size-1.5 rounded-full bg-emerald-500" /> Live
        </span>
      </div>
      {highlight.showOnCard && (
        <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-5 text-amber-800 dark:text-amber-300">
          <highlight.icon aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          <span className="text-pretty">{highlight.text}</span>
        </p>
      )}
      <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
        {project.description}
      </p>
      <ProjectTechStack tech={project.tech} compact />
      <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-zinc-700 group-hover:text-blue-700 dark:text-zinc-300 dark:group-hover:text-blue-300">
          View project <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </span>
    </ProjectCardLink>
  );
}

export function ProjectsGrid({ preloadFirstRow = false }: { preloadFirstRow?: boolean }) {
  return (
    <div className="relative z-10">
      <div className="relative grid grid-cols-1 gap-y-10 min-[72rem]:grid-cols-2 min-[72rem]:grid-rows-2 min-[72rem]:gap-x-10 min-[72rem]:gap-y-12">
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -left-[100vw] -right-[100vw] hidden border-t border-dotted border-black/20 min-[72rem]:block dark:border-white/15" />
        {projectsData.map((project, index) => (
          <ProjectCard key={project.slug} project={project} priority={preloadFirstRow && index < 2} />
        ))}
      </div>
      <p className="mx-auto mt-8 w-fit bg-white px-3 text-center text-sm text-zinc-600 dark:bg-black dark:text-zinc-400">
        More projects coming soon
      </p>
    </div>
  );
}
