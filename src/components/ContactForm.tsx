"use client";

import { useRef, useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { contactEmail, contactLimits, contactSubject } from "@/data/contact";
import { FlightButton } from "./FlightButton";

const field = "mt-2 block w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm font-normal text-zinc-950 placeholder:text-zinc-500 focus:border-blue-500 focus:outline-2 focus:outline-blue-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-400";

function emailDraft(data: FormData) {
  const body = `${data.get("message")}\n\n${data.get("name")} <${data.get("email")}>`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(contactSubject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ canSend }: { canSend: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unavailable" | "error">("idle");
  const [draft, setDraft] = useState("");
  const submissionId = useRef<string | null>(null);
  const pending = status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || status === "sent") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (!canSend) {
      window.location.href = emailDraft(data);
      return;
    }
    setStatus("sending");
    let unavailable = false;
    try {
      // Keep the same ID when retrying a request whose response was lost.
      if (crypto.randomUUID) {
        submissionId.current ??= crypto.randomUUID();
        data.set("submissionId", submissionId.current);
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      unavailable = response.status === 503;
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("Send failed");
      form.reset();
      submissionId.current = null;
      setDraft("");
      setStatus("sent");
    } catch {
      setDraft(emailDraft(data));
      setStatus(unavailable ? "unavailable" : "error");
    }
  }

  return (
    <div className="@container pt-5">
      <p className="text-pretty text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
        Hiring a remote intern or have a question about my work? I’d love to hear from you.
      </p>
      <form
        action={canSend ? "/api/contact" : `mailto:${contactEmail}`}
        method="post"
        encType={canSend ? undefined : "text/plain"}
        onSubmit={submit}
        onInput={() => {
          if (pending) return;
          submissionId.current = null;
          setDraft("");
          setStatus("idle");
        }}
        className="mt-5 space-y-4 text-[13px] font-medium text-zinc-800 dark:text-zinc-200"
      >
        <input type="text" name="_honey" hidden autoComplete="off" />

        <div className="grid gap-4 @min-[440px]:grid-cols-2">
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={contactLimits.name} pattern=".*\S.*" readOnly={pending} placeholder="Your name" className={field} />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required maxLength={contactLimits.email} pattern=".+@.+\..+" readOnly={pending} placeholder="you@example.com" className={field} />
          </label>
        </div>
        <label className="block">
          Message
          <textarea
            name="message"
            required
            maxLength={contactLimits.message}
            readOnly={pending}
            rows={4}
            placeholder="What would you like to talk about?"
            onChange={({ currentTarget }) => currentTarget.setCustomValidity(currentTarget.value.trim() ? "" : "Please enter a message.")}
            className={`${field} min-h-24 resize-y`}
          />
        </label>
        {!canSend && (
          <p className="text-zinc-600 dark:text-zinc-400">
            Your draft will open in your email app. Review it there and press Send.
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-1">
          <FlightButton pending={pending} sent={status === "sent"} label={canSend ? "Send message" : "Open email draft"} />
          <a href={`mailto:${contactEmail}`} className="inline-flex items-center gap-2 py-2 text-zinc-600 hover:text-blue-700 dark:text-zinc-400 dark:hover:text-blue-300">
            <Mail aria-hidden="true" className="size-4" /> {contactEmail}
          </a>
        </div>
        <p role="status" className="text-emerald-700 empty:hidden dark:text-emerald-400">
          {status === "sent" && "Thanks for reaching out! Your message was sent."}
        </p>
        {(status === "error" || status === "unavailable") && (
          <p role="alert" className="text-red-700 dark:text-red-400">
            {status === "unavailable"
              ? "The form is temporarily unavailable. Your message hasn’t been sent."
              : "I couldn’t confirm delivery. You can retry without retyping your message."}{" "}
            <a className="underline underline-offset-2" href={draft}>Open your draft in your email app</a>.
          </p>
        )}
      </form>
    </div>
  );
}
