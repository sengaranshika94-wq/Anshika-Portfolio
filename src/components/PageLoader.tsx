"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page-loader.module.css";

export function PageLoader() {
  const [phase, setPhase] = useState<"loading" | "opening" | "done">("loading");
  const finished = useRef(0);

  useEffect(() => {
    if (phase !== "loading") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // CSS already hides the loader for reduced motion. Unmount it on the next frame.
      const frame = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(frame);
    }

    const room = document.querySelector<HTMLImageElement>("#desk img");
    let bannerReady = !room || room.complete;
    let barReady = false;
    const open = () => setPhase("opening");
    const onBanner = () => {
      bannerReady = true;
      if (barReady) open();
    };
    const minimum = window.setTimeout(() => {
      barReady = true;
      if (bannerReady) open();
    }, 920);
    // A stalled image may delay the reveal but never shorten it.
    const maximum = window.setTimeout(open, 2200);
    room?.addEventListener("load", onBanner);
    room?.addEventListener("error", onBanner);
    return () => {
      window.clearTimeout(minimum);
      window.clearTimeout(maximum);
      room?.removeEventListener("load", onBanner);
      room?.removeEventListener("error", onBanner);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={styles.screen}
      data-phase={phase}
      onAnimationEnd={event => {
        // Ignore the cat, loading bar, and curtain folds.
        if (event.nativeEvent.pseudoElement || event.target === event.currentTarget) return;
        if (!(event.target instanceof HTMLElement) || !event.target.classList.contains(styles.curtain)) return;
        if (++finished.current === 2) setPhase("done");
      }}
    >
      <div className={styles.curtain} />
      <div className={styles.curtain} />
      <svg className={styles.scene} viewBox="0 0 96 52" shapeRendering="crispEdges">
        <g fill="#ffb74e">
          <path className={styles.star} d="M21 12h1v2h2v1h-2v2h-1v-2h-2v-1h2zM76 25h1v1h1v1h-1v1h-1v-1h-1v-1h1z" />
          <path className={styles.star} d="M70 7h1v3h2v1h1v1h-3v3h-1v-3h-3v-1h1v-1h2zM14 26h1v1h1v1h-1v1h-1v-1h-1v-1h1z" />
        </g>
        <g transform="translate(32 7)">
          <g className={styles.tabby}>
            <path fill="#301e2c" d="M2 2h5v2h3v2h2v1h8V6h2V4h3V2h5v12h1v3h1v7h-2v2h-3v2h-4v1H9v-1H5v-2H2v-2H0v-7h1v-3h1z"/>
            <path fill="#e96e39" d="M4 4h3v2h3v2h2v1h8V8h2V6h3V4h3v11h1v3h1v5h-2v2h-3v1h-3v1H10v-1H7v-1H4v-2H2v-5h1v-3h1z"/>
            <path fill="#ffab51" d="M4 4h3v2h3v2h2v1h8V8h2V6h3V4h3v11h1v3h1v3h-2v2h-3v1H7v-1H4v-2H2v-3h1v-3h1z"/>
            <path fill="#ffce75" d="M4 4h3v2H5v5H4zM7 6h3v2H7zm3 2h2v1h8V8h2v2h-2v1h-8v-1h-2zm12 0V6h3v2zm3-4h3v7h-1V6h-2z"/>
            <path fill="#a64030" d="M5 7h2v2h2v2h1v1H8v1H5zm22 0h-2v2h-2v2h-1v1h2v1h3z"/>
            <path fill="#ff9483" d="M5 9h1v1h1v1h1v1H6v1H5zm22 0h-1v1h-1v1h-1v1h2v1h1z"/>
            <path fill="#cc5228" d="M11 9h2v4h-1v-1h-1zm4 0h2v5h-2zm4 0h2v3h-1v1h-1zM3 15h3v1h1v1H3zm26 0h-3v1h-1v1h4zM2 19h3v2H2zm28 0h-3v2h3z"/>
            <path fill="#fff0cf" d="M5 23h4v-1h3v-2h8v2h3v1h4v2h-2v1h-3v1H10v-1H7v-1H5z"/>
            <path fill="#ff8065" d="M5 21h4v2H5zm18 0h4v2h-4z"/>
            <g className={styles.eyes}>
              <path fill="#301e2c" d="M8 15h3v1h1v4h-1v1H8v-1H7v-4h1zm13 0h3v1h1v4h-1v1h-3v-1h-1v-4h1z"/>
              <path fill="#fff" d="M8 16h2v2H8zm13 0h2v2h-2z"/>
            </g>
            <path fill="#552837" d="M14 20h4v1h-1v2h2v-1h1v2h-3v-1h-2v1h-3v-2h1v1h2v-2h-1z"/>
          </g>
        </g>
        <path className={styles.frame} d="M18 36h60v1h2v7h-2v1H18v-1h-2v-7h2z" />
        <path className={styles.track} d="M18 38h60v5H18z" />
        <g className={styles.fill}>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={18 + i * 6} y="38" width="5" height="5" />
          ))}
        </g>
        {[36, 51].map(x => (
          <g key={x} transform={`translate(${x} 33)`}>
            <path fill="#301e2c" d="M0 2h1V1h2V0h4v1h1v1h1v4H8v1H1V6H0z" />
            <path fill="#fff0cf" d="M1 3h1V2h1V1h4v1h1v4H1z" />
            <path fill="#dc955d" d="M3 4h1v2H3zm3 0h1v2H6z" />
          </g>
        ))}
      </svg>
    </div>
  );
}
