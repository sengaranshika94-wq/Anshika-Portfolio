import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiSocketdotio, SiVite, SiGooglegemini, SiTelegram } from "react-icons/si";
import { SiNextdotjs, SiTailwindcss, SiPostgresql, SiResend, SiJsonwebtokens } from "react-icons/si";
import { AppWindow, AudioLines, Award, Cpu, Film, MessagesSquare, MonitorSmartphone, MousePointerClick, Network, UsersRound, type LucideIcon } from "lucide-react";

export const iconMap = {
  next: SiNextdotjs, tailwind: SiTailwindcss, postgres: SiPostgresql,
  langgraph: Network, sarvam: AudioLines,
  react: SiReact, node: SiNodedotjs, express: SiExpress, mongo: SiMongodb,
  socket: SiSocketdotio, vite: SiVite, gemini: SiGooglegemini, telegram: SiTelegram,
  groq: Cpu, resend: SiResend, playwright: AppWindow, jwt: SiJsonwebtokens,
};

export type TechKey = keyof typeof iconMap;

export const techNames: Record<TechKey, string> = {
  next: "Next.js", tailwind: "Tailwind CSS", postgres: "PostgreSQL",
  langgraph: "LangGraph", sarvam: "Sarvam AI",
  react: "React", node: "Node.js", express: "Express", mongo: "MongoDB",
  socket: "Socket.IO", vite: "Vite", gemini: "Gemini", telegram: "Telegram",
  groq: "Groq", resend: "Resend", playwright: "Playwright", jwt: "JWT",
};

interface CaseStudy {
  highlight: { icon: LucideIcon; text: string };
  demo: { icon: LucideIcon; label: string; href: string } | "read-sync";
  additionalTech?: TechKey[];
  introduction: string;
  sections: {
    heading: string;
    body: string;
    link?: { label: string; href: string };
  }[];
}

export interface Project {
  slug: string;
  title: string;
  src: string;
  scrollbarWidth?: number;
  backgroundImage: string;
  description: string;
  details: CaseStudy;
  tech: TechKey[];
  github?: string;
  live: string;
}

export const projectsData: Project[] = [
  {
    slug: "pramaan",
    title: "Pramaan",
    src: "/project-image/pramaan.png",
    scrollbarWidth: 15,
    backgroundImage: "/project-hover-scribble3d.webp",
    description: "I co-built Pramaan, a civic helpline prototype, for the InMobi AI Kaushal Hackathon. Kanpur Nagar residents can report issues by phone, web or Telegram, track repairs and confirm whether the problem is fixed.",
    details: {
      highlight: { icon: Award, text: "Finalists · InMobi AI Kaushal Hackathon 2026" },
      demo: { icon: Film, label: "Watch the Pramaan demo", href: "https://pramaan-helpline.vercel.app/demo/pramaan-demo.mp4" },
      introduction: "Shivam Singh Mer and I built Pramaan together as BRX Devs, a two-person team. Our civic helpline prototype helps Kanpur Nagar residents report problems and track repairs.",
      sections: [
        {
          heading: "The problem",
          body: "If a public hand pump runs dry, residents know where it is. Why should they also have to know which department handles the repair?",
        },
        {
          heading: "What we built",
          body: "Residents can describe the problem by phone, on the web or through Telegram. We used Sarvam AI for voice calls and LangGraph to help route reports by service and location. Residents can confirm a repair or dispute it if the pump is still dry. Reports stay in the prototype and don’t go to a government portal.",
        },
        {
          heading: "How we balanced workloads",
          body: "Two officers can have the same number of cases but very different workloads. We counted one emergency as four routine cases and assigned each report to the eligible officer with the lightest workload.",
        },
        {
          heading: "What we learned",
          body: "A simple edit button mattered. We tested 100 complaint scenarios across seven language varieties using synthetic voice notes. Of 700 reports, 587 passed our workflow checks. When we simulated residents correcting the transcripts before filing, all 700 passed.",
          link: { label: "View test results", href: "https://pramaan-helpline.vercel.app/evals" },
        },
      ],
    },
    tech: ["next", "tailwind", "node", "postgres", "langgraph", "sarvam", "telegram"],
    github: "https://github.com/Shivamsinghmer/Pramaan",
    live: "https://pramaan-helpline.vercel.app/",
  },
  {
    slug: "helpdeskai",
    title: "HelpDeskAI",
    src: "/project-image/helpdeskai.png",
    scrollbarWidth: 15,
    backgroundImage: "/project-hover-blueprint.webp",
    description: "A shared inbox for customer chats and emails. AI drafts replies from approved support guides, and agents can take over when a case needs a personal response.",
    details: {
      highlight: { icon: UsersRound, text: "Hackathon project · Solo redesign" },
      demo: { icon: MousePointerClick, label: "Try the HelpDeskAI demo", href: "https://helpdeskai-sengaranshika.vercel.app/#demo" },
      additionalTech: ["node", "groq", "resend"],
      introduction: "I built the first version of HelpDeskAI with my team, Teen Titans, during a two-day hackathon. Working independently afterward, I redesigned the agent dashboard and customer chat, added email support and built an interactive demo.",
      sections: [
        {
          heading: "The problem",
          body: "A customer writes, “I’ve been charged twice.” An automatic reply arrives in seconds. How does the team know the customer is still waiting for a person to look into it?",
        },
        {
          heading: "What I added",
          body: "I brought web chats and emails into one inbox with live updates through Socket.IO. Agents can review replies that Groq drafts from their company’s support guides. I set a deadline for the first human reply. If it passes, HelpDeskAI marks the ticket urgent and assigns it to an available admin.",
        },
        {
          heading: "How I prevented duplicate messages",
          body: "Resend can notify the server more than once about the same email. I combined the workspace ID and the email ID to identify each message. I tested this by sending the same notification twice and checking that MongoDB stored just one copy.",
        },
        {
          heading: "What I learned",
          body: "A “sent” label only told me that Resend had accepted the reply. To check what the customer actually saw, I opened a ticket by emailing HelpDeskAI from Gmail. Both the automatic acknowledgement and the agent’s reply arrived in the same Gmail thread.",
          link: { label: "View test results", href: "https://github.com/sengaranshika94-wq/HelpDeskAi/blob/main/Guides/Test-Results.md" },
        },
      ],
    },
    tech: ["react", "express", "mongo", "socket"],
    github: "https://github.com/sengaranshika94-wq/HelpDeskAi",
    live: "https://helpdeskai-sengaranshika.vercel.app/",
  },
  {
    slug: "designlens",
    title: "DesignLens",
    src: "/project-image/designlens.png",
    scrollbarWidth: 15,
    backgroundImage: "/project-hover-inquiro.webp",
    description: "An AI design review tool that turns a URL or screenshot into an annotated report. Compare desktop and mobile layouts and see exactly where each issue appears.",
    details: {
      highlight: { icon: MonitorSmartphone, text: "AI design review · Desktop and mobile" },
      demo: { icon: MousePointerClick, label: "Try the DesignLens demo", href: "https://design-lens-three.vercel.app/sample-report" },
      additionalTech: ["playwright"],
      introduction: "I built DesignLens to turn a URL or screenshot into an interactive design review. You can select a numbered marker to see what needs attention and preview suggested changes before editing your site.",
      sections: [
        {
          heading: "The problem",
          body: "“Improve readability” leaves you guessing which text to change. In the demo, marker 1 points to the faint description beneath the headline. Select “Preview fix” to see the same line in a darker shade.",
        },
        {
          heading: "What I built",
          body: "I used Playwright to capture desktop and mobile layouts in separate browser sessions. Gemini reviews each screenshot alongside the page’s text and element positions. For pages behind a login, you can upload a screenshot instead. Reports stay private until you share them.",
        },
        {
          heading: "How I placed the markers",
          body: "A button can move when a layout switches to mobile. I used the position and size measured by the browser on each device to highlight matching elements. Feedback about the whole page stays in the findings list without a pin.",
        },
        {
          heading: "What I learned",
          body: "The background color in CSS can differ from what appears behind the text. I added a check against the screenshot pixels before marking a contrast issue as verified. My tests cover mismatched backgrounds and check that the suggested text color meets the contrast target.",
          link: { label: "View contrast tests", href: "https://github.com/sengaranshika94-wq/DesignLens_/blob/main/Backend/test/cssAudit.test.js" },
        },
      ],
    },
    tech: ["react", "vite", "gemini", "node", "express", "mongo"],
    github: "https://github.com/sengaranshika94-wq/DesignLens_",
    live: "https://design-lens-three.vercel.app/",
  },
  {
    slug: "huddle",
    title: "Huddle",
    src: "/project-image/huddle.png",
    backgroundImage: "/project-hover-vengenceui.webp",
    description: "A real-time chat app with public rooms, invite-only spaces and direct messages. Typing indicators, online status and unread counts help teams keep up across conversations.",
    details: {
      highlight: { icon: MessagesSquare, text: "Real-time chat · Cross-tab sync" },
      demo: "read-sync",
      additionalTech: ["vite", "jwt"],
      introduction: "I built Huddle for small teams to chat in public rooms, invite-only spaces and direct messages. I wanted people to pick up where they left off, even with the same conversation open in two tabs.",
      sections: [
        {
          heading: "The problem",
          body: "You read through message 20 in one tab. A slower tab tells the server you’ve only read through message 18. Should those last two messages show up as unread again?",
        },
        {
          heading: "What I built",
          body: "I used Socket.IO for live messages, typing indicators and read receipts. The server checks room membership before letting anyone read the history or send a message. MongoDB stores each member’s last read message for every room.",
        },
        {
          heading: "How I kept tabs in sync",
          body: "I made the comparison and the update a single MongoDB operation. It saves a new reading position only if it’s ahead of the stored one. Socket.IO then updates the other tabs. In the demo, the late update for message 18 leaves both tabs at 20.",
        },
        {
          heading: "What I learned",
          body: "One person can have several connections. Closing a tab shouldn’t make someone appear offline while they’re still chatting in another. I track active connections per person and mark them offline only when the last one closes.",
          link: { label: "View the sync logic", href: "https://github.com/sengaranshika94-wq/Huddle/blob/dd9a0d7afc4a3ce8d85d7fe00558b0e8ddc26a58/server/src/socket.js#L187-L211" },
        },
      ],
    },
    tech: ["react", "node", "express", "mongo", "socket"],
    github: "https://github.com/sengaranshika94-wq/Huddle",
    live: "https://huddle-chatroom.vercel.app/",
  },
];
