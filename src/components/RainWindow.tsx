"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRainSound } from "@/hooks/use-rain-sound";
import styles from "./rain-window.module.css";

export function RainWindow() {
  const [opening, setOpening] = useState(0);
  const { updateRain, needsRetry } = useRainSound();
  const drag = useRef<{ x: number; start: number; value: number; moved: boolean } | null>(null);

  function change(value: number, commit = true) {
    const next = Math.round(Math.max(0, Math.min(100, value)));
    setOpening(next);
    void updateRain(next, commit);
    return next;
  }
  const slide = opening * 0.94;
  return (
    <div className={styles.window}>
      <div className={styles.opening} style={{ clipPath: `inset(0 ${100 - slide}% 0 0)` }}>
        <div className={styles.view}>
          <Image
            src="/developer-room-clear.png"
            alt=""
            fill
            quality={90}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-bottom dark:object-top"
          />
        </div>
      </div>
      {/* Rain falls outside, independent of the sliding glass and its water trails. */}
      <svg aria-hidden="true" className={styles.rain} viewBox="0 0 548 376" preserveAspectRatio="none">
        {Array.from({ length: 58 }, (_, i) => {
          const x = i * 10 + (i * 17) % 9;
          return (
            <path
              key={i}
              d={`M${x} 0l-25 376`}
              strokeWidth={i % 3 === 0 ? 3 : 2}
              strokeDashoffset={-(i * 73) % 220}
              strokeDasharray={`${12 + i % 9} ${208 - i % 9}`}
              style={{ animationDelay: `-${(i * 83) % 357}ms`, animationDuration: `${260 + (i * 37) % 145}ms` }}
            />
          );
        })}
      </svg>
      <div className={styles.glass} style={{ transform: `translateX(${slide}%)` }} />
      <div
        className={styles.control}
        role="slider"
        tabIndex={0}
        aria-label="Open window for rain sounds"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={opening}
        aria-valuetext={opening ? `${opening}% open` : "Closed"}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, start: opening, value: opening, moved: false };
        }}
        onPointerMove={event => {
          const action = drag.current;
          if (!action || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const dx = event.clientX - action.x;
          if (!action.moved && Math.abs(dx) < 4) return;
          const startOnMouseDrag = event.pointerType === "mouse" && !action.value && dx > 0;
          action.moved = true;
          action.value = change(action.start + dx * 100 / (event.currentTarget.clientWidth * 0.94), startOnMouseDrag);
        }}
        onPointerUp={event => {
          if (!event.isPrimary || !drag.current) return;
          const { moved, start, value } = drag.current;
          if (!moved) change(start ? 0 : 100);
          else change(value < 5 ? 0 : value > 95 ? 100 : value);
          drag.current = null;
        }}
        onPointerCancel={() => {
          if (drag.current?.moved) change(drag.current.start);
          drag.current = null;
        }}
        onKeyDown={event => {
          switch (event.key) {
            case "ArrowRight": case "ArrowUp": change(opening + 10); break;
            case "ArrowLeft": case "ArrowDown": change(opening - 10); break;
            case "Home": case "Escape": change(0); break;
            case "End": change(100); break;
            case " ": case "Enter": change(opening ? 0 : 100); break;
            default: return;
          }
          event.preventDefault();
        }}
      >
        {opening === 0 && (
          <span aria-hidden="true" className={`${styles.hint} ${styles.dragHint}`}>Drag for rain</span>
        )}
      </div>
      {needsRetry && opening > 0 && (
        <button type="button" className={styles.hint} onClick={() => change(opening)}>
          Retry sound
        </button>
      )}
    </div>
  );
}
