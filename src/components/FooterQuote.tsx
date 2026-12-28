"use client";

import { useEffect, useRef } from "react";
import { Cormorant_Garamond } from "next/font/google";

const quoteFont = Cormorant_Garamond({
  subsets: ["latin"],
  style: "italic",
  weight: "600",
  preload: false,
});

const dottedRule = "h-0.5 w-11 bg-[radial-gradient(circle,currentColor_0.8px,transparent_1px)] bg-size-[5px_2px] mask-l-from-0%";

export function FooterQuote() {
  const backdrop = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = backdrop.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const updatePlayback = () => {
      if (visible && !reducedMotion.matches) {
        // The first frame stays visible if the browser blocks autoplay.
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    reducedMotion.addEventListener("change", updatePlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <figure className="@container relative -mx-4 flex min-h-[230px] flex-col justify-center px-5 py-10 text-center">
      <video
        ref={backdrop}
        src="/quote-blossoms.mp4"
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 size-full object-cover object-[50%_45%] opacity-70 saturate-125 [mask-image:linear-gradient(transparent,black_11%,black_89%,transparent)] dark:opacity-[0.42] dark:saturate-100 dark:[mask-image:linear-gradient(transparent,black_18%,black_82%,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_51%_at_50%_54%,#ffffff70_10%,#ffffff48_48%,transparent)] dark:hidden" />

      <blockquote className={`${quoteFont.className} relative mx-auto max-w-[480px] text-balance text-[clamp(22px,6cqw,28px)] leading-[1.22] text-zinc-950 dark:text-white dark:[text-shadow:0_1px_5px_rgb(0_0_0/0.6)]`}>
        Do so much work that it would be unreasonable for you to not be successful.
      </blockquote>

      <figcaption className="relative mt-5 flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.2em] text-zinc-800 uppercase dark:text-zinc-100">
        <span aria-hidden="true" className={dottedRule} />
        ALEX HORMOZI
        <span aria-hidden="true" className={`${dottedRule} rotate-180`} />
      </figcaption>
    </figure>
  );
}
