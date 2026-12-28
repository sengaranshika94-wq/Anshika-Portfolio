import Image from "next/image";
import type { Project } from "@/data/projectsData";

type PreviewProps = {
  project: Project;
  preload: boolean;
  sizes: string;
  className: string;
};

export function ProjectPreview({ project, preload, sizes, className }: PreviewProps) {
  // Keep all 820 rows of the capture, clipping only the browser gutter on the right.
  const contentWidth = 1240 - (project.scrollbarWidth ?? 0);

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`} style={{ aspectRatio: `${contentWidth} / 820` }}>
      <Image
        src={project.src}
        alt={`${project.title} homepage`}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover object-left"
      />
    </div>
  );
}
