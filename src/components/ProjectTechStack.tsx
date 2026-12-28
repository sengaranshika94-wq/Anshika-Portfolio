import { iconMap, techNames, type TechKey } from "@/data/projectsData";

const accents: Record<TechKey, string> = {
  next: "[--tech:#000] dark:[--tech:#fff]",
  tailwind: "[--tech:#0891b2] dark:[--tech:#38bdf8]",
  postgres: "[--tech:#336791] dark:[--tech:#79afe1]",
  langgraph: "[--tech:#087865] dark:[--tech:#4adeb2]",
  sarvam: "[--tech:#ea580c] dark:[--tech:#fb923c]",
  react: "[--tech:#0284c7] dark:[--tech:#61dafb]",
  node: "[--tech:#398431] dark:[--tech:#83cd6b]",
  express: "[--tech:#171717] dark:[--tech:#fff]",
  mongo: "[--tech:#198441] dark:[--tech:#4ade80]",
  socket: "[--tech:#18181b] dark:[--tech:#fff]",
  vite: "[--tech:#8247e5] dark:[--tech:#b591ff]",
  gemini: "[--tech:#4f67e1] dark:[--tech:#8baeff]",
  telegram: "[--tech:#0284c7] dark:[--tech:#40b8f6]",
  groq: "[--tech:#c2410c] dark:[--tech:#fb923c]",
  resend: "[--tech:#000] dark:[--tech:#fff]",
  playwright: "[--tech:#238636] dark:[--tech:#65d97a]",
  jwt: "[--tech:#be185d] dark:[--tech:#f472b6]",
};

export function ProjectTechStack({ tech, compact = false }: { tech: TechKey[]; compact?: boolean }) {
  return (
    <div className={`group/stack ${compact ? "mb-4" : ""}`}>
      {compact ? (
        <h4 className="mb-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">Tech stack</h4>
      ) : (
        <h2 className="mb-4 text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Tech stack</h2>
      )}
      <div className={`flex flex-wrap ${compact ? "gap-1.5 text-zinc-700 dark:text-zinc-300" : "gap-2"}`}>
        {tech.map((key) => {
          const Icon = iconMap[key];
          return (
            <span
              key={key}
              className={`${accents[key]} inline-flex items-center rounded-md bg-zinc-100 dark:bg-zinc-900
                ${compact ? "gap-1 px-1.5 py-1 text-[11px]" : "gap-2 px-3 py-1.5 text-xs"}
                motion-safe:transition motion-safe:hover:-translate-y-0.5 hover:ring-1 hover:ring-(--tech)/45`}
            >
              <Icon
                aria-hidden="true"
                className="size-3.5 shrink-0 motion-safe:transition-colors group-hover/stack:text-(--tech) group-focus-visible:text-(--tech) [@media(hover:none)]:text-(--tech)"
              />
              {techNames[key]}
            </span>
          );
        })}
      </div>
    </div>
  );
}
