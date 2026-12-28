import Image from "next/image";
import { CurrentTime } from "./CurrentTime";
import { ThemeToggle } from "./theme-toggle";
import { DeskCat } from "./DeskCat";
import { RainWindow } from "./RainWindow";
import styles from "./room-banner.module.css";

export function RoomBanner() {
  return (
    <div id="desk" tabIndex={-1} className={`${styles.banner} absolute inset-x-0 top-0 z-20 aspect-[3/1] overflow-hidden md:inset-x-[30%]`}>
      <div className={styles.scene} aria-hidden="true">
        {/* The top half of the artwork is night, the bottom half is day. */}
        <Image
          src="/developer-room.png"
          alt=""
          fill
          preload
          quality={90}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-bottom dark:object-top"
        />
        <div className={`${styles.shade} dark:hidden`} />
        <svg viewBox="0 0 1536 512" className="absolute inset-0 size-full dark:hidden" fill="none">
          <g transform="rotate(-23 185 251)">
            <ellipse cx="185" cy="251" rx="50" ry="15" fill="#402733" />
            <ellipse cx="185" cy="252" rx="45" ry="11" fill="#88625a" />
            <path d="M171 243h28l-4 9h-5v3h-11v-3h-5Z" fill="#d9c9b9" />
          </g>
        </svg>
        <div className={`${styles.glow} hidden dark:block`} />
        <svg className={styles.weather} viewBox="0 0 1536 512" fill="none">
          <g stroke="#e0f4ff" strokeWidth="3">
            {Array.from({ length: 24 }, (_, index) => {
              const x = 309 + index * 19 + (index * 13) % 17;
              if ((x > 400 && x < 435) || (x > 747 && x < 778)) return null;
              const bottom = x < 370 ? 330 : x < 750 ? 198 : x < 990 ? 370 : 355;
              return (
                <path
                  key={x}
                  d={`M${x} 24V${bottom}`}
                  className={styles.drop}
                  style={{ animationDelay: `-${(index * 73) % 419}ms`, animationDuration: `${410 + (index * 47) % 230}ms` }}
                />
              );
            })}
          </g>
        </svg>
      </div>
      <ThemeToggle lamp className={styles.lamp} />
      <RainWindow />
      <svg aria-hidden="true" className={styles.weather} viewBox="0 0 1536 512" fill="none">
        {[845, 862, 879].map((x, index) => (
            <path key={x} d={`M${x} 376q-12 -14 0 -28t0 -28`} stroke="white" strokeWidth="5"
              strokeLinecap="round" className={styles.steam} style={{ animationDelay: `-${index * 0.8}s` }} />
        ))}
      </svg>
      <DeskCat />
      <div className="absolute top-2 right-2 origin-top-right scale-[0.65] rounded-lg bg-slate-950/65 px-2 py-1 backdrop-blur-sm [&_div]:text-white [&_div:empty]:bg-white">
        <CurrentTime />
      </div>
    </div>
  );
}
