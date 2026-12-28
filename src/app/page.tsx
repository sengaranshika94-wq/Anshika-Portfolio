import { ThemeToggle } from "@/components/theme-toggle";
import { RoomBanner } from "@/components/RoomBanner";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { FooterBackground } from "@/components/FooterBackground";
import { FooterCat } from "@/components/FooterCat";
import { FooterQuote } from "@/components/FooterQuote";
import { RightNavbar } from "@/components/RightNavbar";
import { SectionLink } from "@/components/SectionLink";
import { CommandMenu } from "@/components/command-menu";
import { ContactForm } from "@/components/ContactForm";
import { ArrowDown, ArrowUp, Download, FileText, Mail } from "lucide-react";
import { resumeFile, resumeUrl } from "@/data/resume";
import { FaLinkedin } from "react-icons/fa6";
import SocialHoverCard from "@/components/pixel-perfect/social-hover-card";
import Image from "next/image";
import { SiDiscord, SiGithub } from "react-icons/si";
import { EducationAndSkills } from "@/components/EducationAndSkills";

export default function Home() {
  return (
    <div className="@container [--room-height:calc(100cqw/3)] md:[--room-height:calc(40cqw/3)] [--profile-height:5.5rem] [--intro-top:calc(var(--room-height)+var(--profile-height))] min-h-screen w-full bg-white dark:bg-black relative overflow-x-hidden transition-colors duration-300">

      {/* Right Side Blueprint Navigation */}
      <RightNavbar />

      {/* Vertical Lines - Ultra-fine Micro Dots */}
      <div className="absolute top-0 bottom-0 left-[30%] w-0 border-r border-black/30 dark:border-white/[0.15] pointer-events-none hidden md:block" style={{ maskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)' }} />
      <div className="absolute top-0 bottom-0 right-[30%] w-0 border-r border-black/30 dark:border-white/[0.15] pointer-events-none hidden md:block" style={{ maskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)' }} />

      {/* Divider below the profile */}
      <div className="absolute left-0 right-0 top-[var(--intro-top)] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none" style={{ maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)' }} />

      {/* Ultra-Tiny Solid Nodes */}
      {[
        { top: 'var(--intro-top)', left: '30%' },
        { top: 'var(--intro-top)', right: '30%' },
      ].map((pos, i) => (
        <div key={i} className="absolute w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] pointer-events-none z-10 hidden md:block"
          style={{
            top: pos.top,
            left: pos.left,
            right: pos.right,
            transform: `translate(${pos.right ? '50%' : '-50%'}, -50%)`
          }} />
      ))}

      <RoomBanner />

      <header className="@container absolute inset-x-0 md:inset-x-[30%] top-[var(--room-height)] h-[var(--profile-height)] flex items-center justify-between gap-2 px-4 z-50">
        <div className="flex items-center gap-2 @min-[340px]:gap-4">
          <div className="pointer-events-none relative -mx-1.5 @min-[340px]:-mx-1 shrink-0 translate-y-[calc(30%-var(--profile-height)/2)] rounded-full bg-white p-[5px] dark:bg-black">
            <Image
              src="/avatar.jpeg"
              alt=""
              width={80}
              height={80}
              fetchPriority="high"
              className="size-14 @min-[340px]:size-18 @min-[450px]:size-20 rounded-full object-cover"
            />
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full fill-none stroke-black/50 dark:stroke-white/50">
              <circle cx="50" cy="50" r="48" pathLength="50" strokeWidth="2" strokeLinecap="round" strokeDasharray="0 1" />
            </svg>
          </div>
          <div>
            <h1 className="text-[clamp(17px,5.6cqw,28px)] font-semibold tracking-[-0.045em] leading-tight text-zinc-950 dark:text-zinc-50">
              Anshika Sengar
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
              <p className="text-[clamp(12px,3cqw,14px)] font-medium leading-5 text-black dark:text-white">
                Full-stack developer
              </p>
              <SectionLink
                section="contact"
                className="inline-flex items-center gap-1.5 rounded-sm text-[11px] @min-[300px]:text-xs font-medium leading-5 tracking-[-0.01em] text-emerald-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-emerald-400"
              >
                <span aria-hidden="true" className="ml-0.5 size-1.5 shrink-0 rounded-full bg-emerald-500 ring-[3px] ring-emerald-500/15" />
                Open to remote internships
              </SectionLink>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col-reverse items-center gap-3 @min-[352px]:flex-row @min-[352px]:gap-4">
          <CommandMenu />
          <ThemeToggle className="dark:text-zinc-300 hover:dark:text-white" />
        </div>
      </header>

      <div className="mx-0 md:mx-[30%] pt-[var(--intro-top)] px-4 flex flex-col z-10 relative min-h-screen">
        <section aria-label="Introduction" className="@container py-6 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
          <p className="text-balance text-lg font-medium leading-snug tracking-tight text-zinc-950 dark:text-zinc-50">
            What happens if someone clicks “Send” twice?
          </p>
          <p className="mt-3">
            That’s the kind of question I love. I want the button to feel instant and the server to know you only meant to send one message.
          </p>
          <p className="mt-3">I’m a BCA student (Class of 2027) building web apps with React and Node.js. Lately, I’ve been exploring how AI can make them easier to use.</p>

          <div className="mt-5 flex flex-wrap gap-2 text-[13px] font-medium @min-[450px]:gap-3 @min-[450px]:text-sm">
            <SectionLink section="projects" className="group inline-flex min-h-10 items-center gap-2 rounded-lg bg-zinc-950 px-2.5 py-2 text-white hover:bg-zinc-800 @min-[450px]:px-4 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-blue-100">
              <span className="@max-[330px]:hidden">View projects</span>
              <span className="@min-[330px]:hidden">Projects</span>
              <ArrowDown aria-hidden="true" className="hidden size-4 @min-[450px]:block motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
            </SectionLink>
            <SectionLink section="contact" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 px-2.5 py-2 text-zinc-800 hover:bg-zinc-100 @min-[450px]:px-3 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900">
              <Mail aria-hidden="true" className="hidden size-4 @min-[450px]:block" />
              <span>Contact<span className="@max-[330px]:hidden"> me</span></span>
            </SectionLink>
            {resumeUrl && (
              <div className="inline-flex min-h-10 rounded-lg border border-zinc-300 text-zinc-800 dark:border-zinc-700 dark:text-zinc-100">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View resume (PDF, opens in a new tab)"
                  className="inline-flex items-center gap-2 rounded-l-lg px-2.5 hover:bg-zinc-100 @min-[450px]:px-3 dark:hover:bg-zinc-900"
                >
                  <FileText aria-hidden="true" className="hidden size-4 @min-[450px]:block" />
                  Resume
                </a>
                <a
                  href={resumeUrl}
                  download={resumeFile}
                  aria-label="Download resume (PDF)"
                  title="Download resume (PDF)"
                  className="group inline-flex w-10 items-center justify-center rounded-r-lg border-l border-zinc-300 hover:bg-zinc-100 hover:text-blue-700 dark:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-blue-300"
                >
                  <Download aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
                </a>
              </div>
            )}
          </div>

          <nav aria-label="Social profiles" className="mt-4 flex flex-wrap gap-x-5">
            {[
              { name: "GitHub", href: "https://github.com/sengaranshika94-wq", Icon: SiGithub },
              { name: "LinkedIn", href: "https://www.linkedin.com/in/anshika-sengar-449162335/", Icon: FaLinkedin },
              { name: "Discord", href: "https://discord.com/users/anshika_182006", Icon: SiDiscord },
            ].map(({ name, href, Icon }) => (
              <SocialHoverCard key={name} socialName={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 py-2 text-[13px] font-medium text-zinc-600 hover:text-blue-700 dark:text-zinc-400 dark:hover:text-blue-300">
                  <Icon aria-hidden="true" className="size-4" /> {name}
                </a>
              </SocialHoverCard>
            ))}
          </nav>
        </section>
        {/* Projects */}
        <div id="projects" className="mt-0 flex flex-col relative z-10 scroll-mt-24">
          <div className="py-4 relative">
            <h2 className="text-[18px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Projects</h2>

            {/* Horizontal line below Projects heading */}
            <div className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none" style={{ maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)' }} />
            {/* Intersections */}
            <div className="absolute bottom-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            <div className="absolute bottom-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            <div className="absolute bottom-0 left-1/2 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
          </div>

          {/* Grid Container */}
          <div className="relative px-4 pt-6">
            {/* Center Vertical Line */}
            <div className="absolute top-0 bottom-6 left-1/2 w-0 border-r border-black/30 dark:border-white/[0.15] pointer-events-none -translate-x-1/2 hidden min-[72rem]:block" style={{ maskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)' }} />

            <ProjectsGrid />
          </div>
        </div>

        <EducationAndSkills />

        <section id="contact" aria-labelledby="contact-heading" className="relative scroll-mt-12 pb-7">
          <h2 id="contact-heading" className="border-b border-black/[0.08] py-4 text-[18px] font-bold tracking-tight text-zinc-900 dark:border-white/[0.08] dark:text-zinc-100">
            Contact
          </h2>
          <ContactForm canSend={Boolean(process.env.RESEND_API_KEY?.trim())} />
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[100vw] bottom-0 h-px bg-[repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_6px)] text-black/30 dark:text-white/15" />
        </section>

        <FooterQuote />

        <footer className="relative -mx-4 flex min-h-[300px] flex-col justify-center px-4 pt-9 pb-12">
          {/* Top full-width line */}
          <div
            className="absolute top-0 left-[-100vw] right-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15] pointer-events-none z-10"
            style={{
              maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)'
            }}
          />
          {/* Intersections */}
          <div className="absolute top-0 left-0 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />

          <FooterBackground />
          <div className="pointer-events-none relative flex flex-col items-center text-center">
            <FooterCat />
            <p className="mt-4 max-w-[32ch] text-balance text-[17px] font-semibold leading-snug tracking-tight text-zinc-950 dark:text-zinc-50">
              Thanks for stopping by my little corner of the internet.
            </p>
            <p className="mt-2 text-balance text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              You made it to the end. The cat is impressed.
            </p>
            <SectionLink
              section="desk"
              className="group pointer-events-auto mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-[13px] font-medium text-zinc-800 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Back to my desk
              <ArrowUp aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5" />
            </SectionLink>
          </div>
        </footer>

      </div>

    </div>
  );
}
