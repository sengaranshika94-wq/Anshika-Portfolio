"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type SectionLinkProps = Pick<ComponentProps<typeof Link>, "className" | "children" | "aria-current" | "replace"> & {
  section: string;
  onJump?: () => void;
};

export function scrollToSection(target: HTMLElement, replace = false) {
  // Replace the fragment even when the page was first opened at another section.
  const url = new URL(window.location.href);
  url.hash = target.id;
  if (url.href !== window.location.href) {
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start" });
}

export function SectionLink({ section, onJump, replace, ...props }: SectionLinkProps) {
  return (
    <Link
      {...props}
      href={`/#${section}`}
      onNavigate={(event) => {
        const target = document.getElementById(section);
        if (!target) return;
        event.preventDefault();
        onJump?.();
        scrollToSection(target, replace);
      }}
    />
  );
}
