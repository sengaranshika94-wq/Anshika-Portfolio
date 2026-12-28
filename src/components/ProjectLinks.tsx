"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

type ProjectCardLinkProps = {
  slug: string;
  title: string;
  children: ReactNode;
};

export function ProjectCardLink({ slug, title, children }: ProjectCardLinkProps) {
  return (
    <Link
      id={`project-${slug}`}
      href={`/projects/${slug}`}
      aria-label={`View ${title}`}
      onNavigate={() => {
        // Keep an existing section link pointed at this card when returning via Back.
        if (window.location.hash) {
          window.history.replaceState(window.history.state, "", `#project-${slug}`);
        }
      }}
      className="group flex min-w-0 scroll-mt-6 flex-col rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-500"
    >
      {children}
    </Link>
  );
}

function cameFromProjectList() {
  const { navigation } = window as Window & {
    navigation?: {
      currentEntry: NavigationHistoryEntry | null;
      entries(): NavigationHistoryEntry[];
    };
  };
  if (!navigation?.currentEntry) return false;

  const previous = navigation.entries()[navigation.currentEntry.index - 1];
  if (!previous?.sameDocument || !previous.url) return false;
  const { pathname } = new URL(previous.url);
  return pathname === "/" || pathname === "/projects";
}

export function ProjectBackLink({ slug }: { slug?: string }) {
  const router = useRouter();

  return (
    <Link
      href={slug ? `/#project-${slug}` : "/#projects"}
      replace
      aria-label="Back to projects"
      onNavigate={(event) => {
        // Use the original scroll position only when Back leads to a project list.
        if (slug && cameFromProjectList()) {
          event.preventDefault();
          router.back();
        }
      }}
      className="group flex items-center justify-center w-8 h-8 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all hover:bg-zinc-200 dark:hover:bg-zinc-800"
    >
      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
    </Link>
  );
}
