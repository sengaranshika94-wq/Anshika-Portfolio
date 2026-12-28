"use client";

import { SectionLink } from "./SectionLink";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Achievements", id: "achievements" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

function visibleSection() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  // Keep the marker above the next heading, even on a tall display.
  const activeLine = Math.min(180, Math.max(100, window.innerHeight * 0.3));
  let current = null;

  for (const { id } of links) {
    const section = document.getElementById(id);
    if (!section) continue;
    const top = section.getBoundingClientRect().top;

    // Near the bottom two targets can share the same final scroll position.
    if (atBottom && window.location.hash === `#${id}` && top >= 0) return id;
    if (top <= activeLine || atBottom) current = id;
  }

  return current;
}

export function RightNavbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const settleTimer = useRef<number | undefined>(undefined);

  // Keep the clicked item selected while scrolling past the other headings.
  const waitForScroll = useCallback(() => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      settleTimer.current = undefined;
      setActiveSection(visibleSection());
    }, 150);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (settleTimer.current !== undefined) waitForScroll();
        else setActiveSection(visibleSection());
      });
    };
    const interrupt = () => {
      if (settleTimer.current === undefined) return;
      window.clearTimeout(settleTimer.current);
      settleTimer.current = undefined;
      schedule();
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("keydown", interrupt);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer.current);
      settleTimer.current = undefined;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("keydown", interrupt);
    };
  }, [pathname, waitForScroll]);

  // Only render on the homepage where the #hash sections exist
  if (pathname !== "/") return null;

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none hidden lg:block"
      style={{ width: 'calc(100vw - var(--removed-body-scroll-bar-size, 0px))' }}
    >
      <nav aria-label="Index" className="absolute top-[clamp(1rem,var(--room-height),calc(100dvh-15rem))] left-[calc(70%+1rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto pointer-events-auto flex flex-col gap-1 p-1">
        <h3 className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 dark:text-zinc-400 uppercase mb-2">Index</h3>
        {links.map(({ id, name }) => {
          const isActive = activeSection === id;
          return (
            <SectionLink
              key={id}
              section={id}
              replace
              aria-current={isActive ? "location" : undefined}
              onJump={() => {
                setActiveSection(id);
                waitForScroll();
              }}
              className={`flex min-h-8 items-center gap-2 rounded-sm text-xs font-medium tracking-[0.05em] motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${isActive
                ? "text-zinc-950 dark:text-zinc-50"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              <span aria-hidden="true" className={`h-px w-3 origin-left bg-current motion-safe:transition-transform ${isActive ? "scale-x-100" : "scale-x-0"}`} />
              {name}
            </SectionLink>
          );
        })}
      </nav>
    </div>
  );
}
