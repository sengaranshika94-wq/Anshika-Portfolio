import { ChevronDown, Database } from "lucide-react";
import {
  SiCplusplus, SiDjango, SiExpress, SiGit, SiGithub,
  SiGooglegemini, SiGsap, SiJavascript, SiMongodb, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiPostman, SiPython, SiReact, SiRedis,
  SiShadcnui, SiSocketdotio, SiTailwindcss, SiTypescript, SiVite,
} from "react-icons/si";
import styles from "./education-and-skills.module.css";

const headingStyle = "text-[18px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100";

const education = [
  {
    title: "Bachelor of Computer Applications",
    qualification: "BCA",
    date: "2024 – Present",
    grade: "8.97 CGPA",
    description: "I’m in my third year, now in semester five. My CGPA covers the first four semesters. I’ve studied data structures and algorithms, object-oriented programming, databases, computer networks, operating systems and web development.",
  },
  {
    title: "Class 12",
    qualification: "CBSE",
    date: "2024",
    grade: "83.2%",
    description: "I finished my CBSE board exams in 2024 and began my BCA that same year.",
  },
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

function Timeline() {
  return (
    <div className={styles.timeline}>
      {education.map(({ title, qualification, date, grade, description }) => (
        <details key={title} name="education" className={styles.entry}>
          <summary>
            <span className="mb-2 block text-balance text-[15px] font-semibold leading-5">{title}</span>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1.5 @xs:gap-x-3">
              <span className="text-[13px] font-medium">{qualification}</span>
              <span className="text-xs text-zinc-600 dark:text-zinc-400">{date}</span>
              <span className="rounded-full border border-black/10 px-2 py-0.5 text-xs font-semibold dark:border-white/10">
                {grade}
              </span>
            </span>
            <ChevronDown className={styles.chevron} size={16} aria-hidden />
          </summary>
          <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
            {description}
          </p>
        </details>
      ))}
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
        <Timeline />
      </section>
      <section id="skills" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className={headingStyle}>Technologies I work with</h2>
        <ToolRows />
      </section>
    </div>
  );
}
