"use client";

import { useEffect, useState } from "react";
import styles from "./desk-cat.module.css";

export function DeskCat() {
  const [turn, setTurn] = useState(0);
  const awake = turn > 0;

  useEffect(() => {
    if (!turn) return;
    const bedtime = window.setTimeout(() => setTurn(0), 6500);
    return () => window.clearTimeout(bedtime);
  }, [turn]);

  return (
    <button
      type="button"
      className={styles.cat}
      onClick={() => setTurn(n => n + 1)}
      aria-label={awake ? "Play ball with the cat" : "Wake the cat to play"}
    >
      <span className={styles.hint}>
        {awake ? "Play again" : "Play with me"}
      </span>
      <svg viewBox="910 328 330 172" className={styles.sprite} aria-hidden="true">
        {!awake ? (
          <g className={styles.sleep} fill="white" stroke="#322744" strokeWidth="5" paintOrder="stroke">
            <path d="M1090 317h21v6l-13 13h13v6h-21v-6l13-13h-13z" />
            <path d="M1122 278h29v7l-20 20h20v7h-29v-7l20-20h-20z" />
          </g>
        ) : (
          <>
            <g className={styles.eyes} fill="#331d24">
              {[0, 1].map(i => (
                <g key={i} transform={i ? "translate(1065 429)" : "translate(1028 439)"}>
                  <path d="M-6 -10h12v4h4V6H6v4H-6V6h-4V-6h4Z" />
                  <path fill="white" d="M-5 -6h6v6h-6Z" />
                </g>
              ))}
            </g>
            <g key={turn}>
              <g className={styles.paw}>
                <path d="M1017 448h-17v-5h-20v5h-6v16h6v5h31" fill="#fff0cf" stroke="#612b2a" strokeWidth="5" />
                <path d="M984 461v7m9-6v6" stroke="#ce8460" strokeWidth="4" />
              </g>
              <g className={styles.ball}>
                <path d="M944 437h22v5h7v7h5v22h-5v7h-7v5h-22v-5h-7v-7h-5v-22h5v-7h7Z" fill="#fa547e" stroke="#651f40" strokeWidth="5" />
                <path d="M938 453l25-13m-27 23 35-18m-29 33 31-17m-22 19 22-10" stroke="#ffb3ba" strokeWidth="4" />
              </g>
              <path className={styles.heart} d="M1030 327h-8v-8h-8v-8h-8v-20h8v-7h16v7h8v-7h16v7h8v20h-8v8h-8v8h-8v8h-8Z" fill="#ff668b" stroke="#64223e" strokeWidth="5" />
            </g>
          </>
        )}
      </svg>
    </button>
  );
}
