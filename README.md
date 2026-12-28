

# Anshika Sengar — Portfolio

A minimal, fast, and interactive developer portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

It showcases my work and skills — with a dark/light theme, smooth motion, and a command palette for quick navigation.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router)
- **Library:** [React](https://react.dev/) 19
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/), [GSAP](https://greensock.com/gsap/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Icons:** [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/)
- **Deployment:** [Vercel](https://vercel.com/) with Analytics & Speed Insights

---

## Features

- Responsive, grid-based layout with blueprint-style micro-details
- Dark and light mode with system preference detection
- Command palette (`Cmd/Ctrl + K`) for quick navigation
- Education section with coursework
- Project showcase with detail pages
- Skills and technologies grid
- Contact page
- Sound-engineered micro-interactions

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm / yarn / pnpm / bun

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Contact form

Both contact forms post to `/api/contact`. Set `RESEND_API_KEY` in Vercel for Production before deploying. For local email tests, set it in `.env.local` and restart the server. Keep the key private.

The default sender, `onboarding@resend.dev`, can only send to the Resend account owner. For a verified sending domain, set `RESEND_FROM_EMAIL` to an address on that domain. The recipient lives in `src/data/contact.ts`. Replies go to the visitor.

### Build for production

```bash
npm run build
```

### Start the production server

```bash
npm start
```

### Lint

```bash
npm run lint
```

---

## Project Structure

```text
Portfolio-v2-
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # React components & UI primitives
│   ├── data/                # Projects data
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utility functions and sound engine
├── public/                  # Static assets
├── next.config.ts           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

---

## Deployment

This site is optimized for deployment on [Vercel](https://vercel.com/). Connect your GitHub repository to Vercel and deploy with zero configuration.

For other platforms, use the static or Node.js output mode configured in `next.config.ts`.

---

## Connect

- **GitHub:** [sengaranshika94-wq](https://github.com/sengaranshika94-wq)
- **LinkedIn:** [Anshika Sengar](https://www.linkedin.com/in/anshika-sengar-449162335/)
- **Discord:** anshika_182006
- **Email:** sengaranshika94@gmail.com

---

Built with purpose, precision, and a little bit of chaos.
