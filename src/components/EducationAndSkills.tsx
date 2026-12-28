import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Database } from "lucide-react";
import {
  SiCplusplus, SiDjango, SiExpress, SiGit, SiGithub,
  SiGooglegemini, SiGsap, SiJavascript, SiMongodb, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiPostman, SiPython, SiReact, SiRedis,
  SiShadcnui, SiSocketdotio, SiTailwindcss, SiTypescript, SiVite,
} from "react-icons/si";
import styles from "./education-and-skills.module.css";

const headingStyle = "text-[18px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100";

type TimelineItem = {
  title: string;
  label: string;
  date: string;
  badge: string;
  description: ReactNode;
};

const education: TimelineItem[] = [
  {
    title: "Bachelor of Computer Applications",
    label: "BCA",
    date: "2024 – 2027",
    badge: "8.9 CGPA",
    description: "I expect to graduate in 2027. My CGPA covers the first four semesters. I’ve studied data structures and algorithms, object-oriented programming, databases, computer networks, operating systems and web development.",
  },
  {
    title: "Class 12",
    label: "CBSE",
    date: "2024",
    badge: "83.2%",
    description: "I finished my CBSE board exams in 2024 and began my BCA that same year.",
  },
];

const achievements: TimelineItem[] = [
  {
    title: "InMobi AI Kaushal Hackathon",
    label: "BRX Devs",
    date: "2026",
    badge: "Finalist",
    description: (
      <>
        Shivam Singh Mer and I reached the finals with Pramaan, a civic helpline for Kanpur Nagar.
        We tested 100 complaint scenarios across seven language varieties.
        <Link href="/projects/pramaan" className="mt-2 flex w-fit items-center gap-1 text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-100">
          View Pramaan <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </>
    ),
  },
  {
    title: "Django & Flask",
    label: "SKDeft",
    date: "Dec 2025",
    badge: "Certificate",
    description: "I completed 20 days of winter training in Python web development with Django and Flask.",
  },
  {
    title: "Web Development",
    label: "SKDeft",
    date: "Dec 2024",
    badge: "Certificate",
    description: "I earned this certificate after completing SKDeft’s 20-day winter training in web development.",
  },
];

const activities = [
  { title: "Job Ready AI Powered Cohort 2.0", detail: "Complete Web Development at Sheryians Coding School · Sep 2025 – Present" },
  { title: "Spectrum 2026", detail: "Certificate of Achievement for participation · 30 Sep – 1 Oct 2026" },
  { title: "CSJMU × IBM BOB HACKS ’26", detail: "Preliminary round participant · 25–31 Jul 2026" },
  { title: "Cyber Security & Ethical Hacking", detail: "Two-day workshop at SKDeft · Sep 2025" },
];

function FigmaLogo() {
  return (
    <svg width="35" height="35" viewBox="0 0 20 30" aria-hidden>
      <path fill="#f24e1e" d="M10 0H5a5 5 0 0 0 0 10h5Z" />
      <path fill="#ff7262" d="M10 0h5a5 5 0 0 1 0 10h-5Z" />
      <path fill="#a259ff" d="M10 10H5a5 5 0 0 0 0 10h5Z" />
      <circle fill="#1abcfe" cx="15" cy="15" r="5" />
      <path fill="#0acf83" d="M10 20H5a5 5 0 1 0 5 5Z" />
    </svg>
  );
}

function MotionLogo() {
  return (
    <svg width="35" height="35" viewBox="0 0 36 36" aria-hidden>
      <rect width="36" height="36" rx="8" fill="#fff312" />
      <path d="M3 24 11 12h7l-8 12Zm10 0 8-12h6l-8 12Zm10 0 8-12h2l-8 12Z" />
    </svg>
  );
}

const toolRows = [
  [
    { name: "React", icon: SiReact, color: "text-sky-500 dark:text-[#61dafb]", url: "https://react.dev/" },
    { name: "Next.js", icon: SiNextdotjs, color: "", url: "https://nextjs.org/" },
    { name: "TypeScript", icon: SiTypescript, color: "text-[#3178c6] bg-white rounded-[2px]", url: "https://www.typescriptlang.org/" },
    { name: "JavaScript", icon: SiJavascript, color: "text-[#f7df1e] bg-black", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06b6d4]", url: "https://tailwindcss.com/" },
    { name: "shadcn/ui", icon: SiShadcnui, color: "", url: "https://ui.shadcn.com/" },
    { name: "Vite", icon: SiVite, color: "text-[#9867ff]", url: "https://vite.dev/" },
    { name: "Motion", icon: MotionLogo, color: "", url: "https://motion.dev/" },
    { name: "GSAP", icon: SiGsap, color: "text-lime-600 dark:text-[#88ce02]", url: "https://gsap.com/" },
    { name: "Figma", icon: FigmaLogo, color: "", url: "https://www.figma.com/" },
    { name: "Git", icon: SiGit, color: "text-[#f05032]", url: "https://git-scm.com/" },
    { name: "GitHub", icon: SiGithub, color: "", url: "https://github.com/" },
  ],
  [
    { name: "Node.js", icon: SiNodedotjs, color: "text-[#68a063]", url: "https://nodejs.org/" },
    { name: "Express", icon: SiExpress, color: "", url: "https://expressjs.com/" },
    { name: "MongoDB", icon: SiMongodb, color: "text-[#47a248]", url: "https://www.mongodb.com/" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#336791] dark:text-[#659cca]", url: "https://www.postgresql.org/" },
    { name: "Redis", icon: SiRedis, color: "text-[#e34239]", url: "https://redis.io/" },
    { name: "Socket.IO", icon: SiSocketdotio, color: "", url: "https://socket.io/" },
    { name: "Python", icon: SiPython, color: "text-[#3776ab] dark:text-[#ffda4b]", url: "https://www.python.org/" },
    { name: "Django", icon: SiDjango, color: "text-[#08634b] dark:text-[#44b78b]", url: "https://www.djangoproject.com/" },
    { name: "SQL", icon: Database, color: "text-[#4396ea]", url: "https://www.postgresql.org/docs/current/tutorial-sql.html" },
    { name: "C/C++", icon: SiCplusplus, color: "text-[#538ed5]", url: "https://isocpp.org/" },
    { name: "Postman", icon: SiPostman, color: "text-[#ff6c37]", url: "https://www.postman.com/" },
    { name: "Gemini", icon: SiGooglegemini, color: "text-[#818cf8]", url: "https://ai.google.dev/" },
  ],
];

function Timeline({ group, items, children }: { group: string; items: TimelineItem[]; children?: ReactNode }) {
  return (
    <div className={styles.timeline}>
      {items.map(({ title, label, date, badge, description }) => (
        <details key={title} name={group} className={styles.entry}>
          <summary>
            <span className="mb-2 block text-balance text-[15px] font-semibold leading-5">{title}</span>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1.5 @xs:gap-x-3">
              <span className="text-[13px] font-medium">{label}</span>
              <span className="text-xs text-zinc-600 dark:text-zinc-400">{date}</span>
              <span className="rounded-full border border-black/10 px-2 py-0.5 text-xs font-semibold dark:border-white/10">
                {badge}
              </span>
            </span>
            <ChevronDown className={styles.chevron} size={16} aria-hidden />
          </summary>
          <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
            {description}
          </p>
        </details>
      ))}
      {children}
    </div>
  );
}

function ToolRows() {
  return (
    <div className={styles.tools}>
      {toolRows.map((tools, row) => (
        <div className={styles.row} key={row}>
          <div className={styles.track}>
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy}>
                {tools.map(({ name, icon: Icon, color, url }) => (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}>
                      <Icon className={color} size={35} aria-hidden />
                      <span className="text-[11px] text-zinc-600 dark:text-zinc-400">{name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function EducationAndSkills() {
  return (
    <div className={`${styles.sections} mt-6 text-zinc-950 dark:text-zinc-50`}>
      <section id="education" aria-labelledby="education-heading">
        <h2 id="education-heading" className={headingStyle}>Education</h2>
        <Timeline group="education" items={education} />
      </section>
      <section id="achievements" aria-labelledby="achievements-heading" tabIndex={-1} className="outline-none">
        <h2 id="achievements-heading" className={headingStyle}>Achievements and Certifications</h2>
        <Timeline group="achievements" items={achievements}>
          <details name="achievements" className={styles.entry}>
            <summary>
              <span className="block text-[15px] font-semibold leading-5">More events and training</span>
              <ChevronDown className={styles.chevron} size={16} aria-hidden />
            </summary>
            <ul className="space-y-3 px-[var(--padding)] pb-4 text-sm">
              {activities.map(({ title, detail }) => (
                <li key={title}>
                  <span className="font-medium">{title}</span>
                  <span className="mt-0.5 block text-[13px] text-zinc-600 dark:text-zinc-400">{detail}</span>
                </li>
              ))}
            </ul>
          </details>
        </Timeline>
      </section>
      <section id="skills" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className={headingStyle}>Technologies I work with</h2>
        <p className="pt-5 text-pretty text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          I build interfaces with React and Next.js, APIs with Node.js and Express, and real-time features with Socket.IO. My projects use MongoDB and PostgreSQL.
        </p>
        <ToolRows />
      </section>
    </div>
  );
}
