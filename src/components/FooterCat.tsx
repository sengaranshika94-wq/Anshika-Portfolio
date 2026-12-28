"use client";

import { useEffect, useState } from "react";
import styles from "./footer-cat.module.css";

function CoffeeMug() {
  return (
    <svg aria-hidden="true" width="60" height="102" viewBox="0 0 20 34" shapeRendering="crispEdges">
      <path fill="currentColor" opacity=".13" d="M3 30h17v2H3z" />
      <g fill="currentColor" className={styles.steam}>
        <path d="M9 13v-2h1V9H9V7h1V6h1v2h-1v1h1v3h-1v1z" />
        <path d="M14 12v-2h-1V8h1V6h1v3h-1v1h1v2z" />
      </g>
      <path fill="#413142" d="M5 15h1v-1h12v1h1v13h-1v2h-1v1H7v-1H6v-2H5v-1H2v-1H1v-2H0v-5h1v-1h1v-1h3z" />
      <path fill="#cac5db" d="M5 18H2v1H1v5h1v2h3v-2H3v-5h2z" />
      <path fill="#fcf4e8" d="M6 15h12v13h-1v1h-1v1H8v-1H7v-1H6z" />
      <path fill="#d5c6d1" d="M6 17h2v10h1v1h8v1h-1v1H8v-1H7v-1H6zm11 1h1v9h-1z" />
      <path fill="#61383a" d="M7 16h10v1H7z" />
      <path fill="#bc7041" d="M8 16h6v1H8z" />
      <path fill="#e26051" d="M10 20h2v1h1v-1h2v1h1v2h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1H9v-2h1z" />
    </svg>
  );
}

export function FooterCat() {
  const [pets, setPets] = useState(0);

  useEffect(() => {
    if (!pets) return;
    const nap = window.setTimeout(() => setPets(0), 2600);
    return () => window.clearTimeout(nap);
  }, [pets]);

  return (
    <div className="flex items-end gap-3 text-zinc-500 dark:text-zinc-300">
      <CoffeeMug />
      <button
        type="button"
        className={styles.cat}
        onClick={() => setPets(count => count + 1)}
        aria-label="Pet the cat"
      >
        {!pets && <span className={styles.hint} aria-hidden="true">Pet me</span>}
        <svg aria-hidden="true" width="156" height="102" viewBox="0 0 52 34" shapeRendering="crispEdges">
          <path fill="currentColor" opacity=".13" d="M1 30h49v2H1z" />
          {/* Curled tabby and striped tail */}
          <g className={styles.body}>
            <path fill="#492833" d="M15 19h3v-3h4v-3h4v-2h4v-1h9v1h4v2h3v2h2v3h2v4h1v6h-2v2H18z" />
            <path fill="#e77a3c" d="M17 20h3v-4h4v-2h3v-2h4v-1h8v1h4v2h2v2h2v3h2v4h1v5H20z" />
            <path fill="#ffa957" d="M23 16h1v-2h4v-2h3v-1h7v1h4v2h2v2h2v2h-7v1H28v3h-5z" />
            <path fill="#ffcc75" d="M28 13h3v-1h6v1h-5v1h-4z" />
            <path fill="#b95030" d="M26 13h3v2h1v3h-2v-2h-2zm7-2h3v3h-1v3h-2zm8 1h2v2h1v2h-2v2h-3v-2h1v-2h1zm8 8v3h-5v-1h-2v-1h4v-1z" />
          </g>
          <path fill="#572c2b" d="M22 25h2v-2h6v-1h6v1h6v1h5v-1h3v-2h1v6h-1v2h-2v1h-3v1H22z" />
          <path fill="#f79949" d="M23 26h2v-2h5v-1h6v1h6v1h6v-1h2v3h-1v1h-2v1h-3v1H23z" />
          <path fill="#c65432" d="M31 23h3v2h-1v3h1v2h-3v-2h-1v-3h1zm7 1h3v2h-1v3h-2v-1h-1v-2h1zm7 1h2v3h-2z" />
          <path fill="#ffdc9b" d="M23 26h2v-2h4v1h-1v3h1v2h-6z" />

          <g className={pets ? styles.awake : undefined}>
            {/* Ears, face and white muzzle */}
            <path fill="#492833" d="M2 9h3v1h2v2h2v1h9v-1h2v-2h2V9h3v9h1v2h1v6h-2v2h-3v2H6v-1H3v-2H1v-6h1z" />
            <path fill="#fc9d4e" d="M3 10h2v1h2v2h2v1h9v-1h2v-2h2v-1h2v9h1v2h1v4h-2v2h-3v2H6v-1H4v-2H2v-5h1z" />
            <path fill="#ad4834" d="M4 12h1v1h2v2h1v1H6v1H4zm19 0h-1v1h-2v2h-1v1h2v1h2z" />
            <path fill="#ff997f" d="M4 14h1v1h1v1H4zm19 0h-1v1h-1v1h2z" />
            <path fill="#ce5b30" d="M9 14h2v3h1v2h-1v-1H9zm4 0h2v5h-2zm4 0h2v4h-2v1h-1v-2h1zM3 19h3v1h1v1H3zm19 0h2v2h-4v-1h2zM2 23h3v1H2zm21 0h3v1h-3z" />
            <path fill="#ffe4b4" d="M3 25h5v-1h3v-1h5v1h4v1h4v2h-3v2H6v-1H4v-2H3z" />
            <path fill="#593139" d="M12 23h3v1h-1v1h-1v-1h-1zm1 2h1v1h-1zm-2 1h2v1h-2zm3 0h2v1h-2z" />
            <path fill="#ff8269" d="M5 24h3v1H5zm14 0h3v1h-3z" />
            {pets ? (
              <>
                <path fill="#39212a" d="M7 20h3v4H7zm10 0h3v4h-3z" />
                <path fill="white" d="M7 20h1v1H7zm10 0h1v1h-1z" />
              </>
            ) : (
              <path fill="#39212a" d="M6 21h1v1h3v-1h1v2H6zm10 0h1v1h3v-1h1v2h-5z" />
            )}
          </g>
          {/* Front paws */}
          <path fill="#593139" d="M3 28h2v-1h6v1h2v2h1v-2h2v-1h6v1h2v3H3z" />
          <path fill="#fff0cf" d="M4 29h2v-1h5v1h1v1H4zm11 0h1v-1h5v1h2v1h-8z" />
          <path fill="#db9262" d="M7 29h1v1H7zm2 0h1v1H9zm8 0h1v1h-1zm2 0h1v1h-1z" />
          {pets ? (
            <g key={pets} className={styles.heart}>
              <path fill="#f35c78" d="M10 0h3v1h1V0h3v1h1v3h-1v1h-1v1h-1v1h-1v1h-1V7h-1V6h-1V5h-1V4H9V1h1z" />
              <path fill="#ffc0bd" d="M10 1h2v1h-1v1h-1z" />
            </g>
          ) : (
            <path className={styles.sleep} fill="currentColor" d="M8 5h3v2h-1v1h1v1H8V7h1V6H8zm6-5h5v2h-1v1h-1v1h-1v1h3v1h-5V4h1V3h1V2h1V1h-3z" />
          )}
        </svg>
      </button>
      <span role="status" className="sr-only">
        {pets > 0 && "The cat wakes up and sends you a heart."}
      </span>
    </div>
  );
}
