import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiSocketdotio, SiVite, SiGooglegemini, SiTelegram } from "react-icons/si";
import { SiNextdotjs, SiTailwindcss, SiPostgresql } from "react-icons/si";
import { AudioLines, Network } from "lucide-react";

export const iconMap = {
  next: SiNextdotjs, tailwind: SiTailwindcss, postgres: SiPostgresql,
  langgraph: Network, sarvam: AudioLines,
  react: SiReact, node: SiNodedotjs, express: SiExpress, mongo: SiMongodb,
  socket: SiSocketdotio, vite: SiVite, gemini: SiGooglegemini, telegram: SiTelegram,
};

export type TechKey = keyof typeof iconMap;

export const techNames: Record<TechKey, string> = {
  next: "Next.js", tailwind: "Tailwind CSS", postgres: "PostgreSQL",
  langgraph: "LangGraph", sarvam: "Sarvam AI",
  react: "React", node: "Node.js", express: "Express", mongo: "MongoDB",
  socket: "Socket.IO", vite: "Vite", gemini: "Gemini", telegram: "Telegram",
};

export interface Project {
  slug: string;
  title: string;
  src: string;
  scrollbarWidth?: number;
  backgroundImage: string;
  description: string;
  details: string;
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
    details: "Sarvam AI handles voice conversations, and LangGraph helps categorize reports. Officers can review evidence and update cases, while district heads review proposed resolutions. Reports stay in Pramaan and do not go to a government portal.",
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
    details: "Each business has its own workspace for staff, tickets and support guides. A billing question, for example, can go straight to an admin who can read the conversation, reply and resolve the ticket. Customers can then rate the support they received.",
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
    details: "DesignLens captures public pages in separate desktop and mobile browser sessions. For pages behind a login, you can upload a screenshot instead. Each report highlights strengths, scores the design and marks areas to improve. Reports stay private until you create a share link.",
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
    details: "Socket.IO delivers messages and room invitations as they happen. The server checks membership before anyone can read a room’s history or send a message. MongoDB stores past conversations and tracks where each member stopped reading, keeping unread counts in sync across tabs.",
    tech: ["react", "node", "express", "mongo", "socket"],
    github: "https://github.com/sengaranshika94-wq/Huddle",
    live: "https://huddle-chatroom.vercel.app/",
  },
];
