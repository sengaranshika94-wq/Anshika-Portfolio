"use client";

import { useState } from "react";
import { ArrowRight, CheckCheck, MessagesSquare, MousePointerClick, RotateCcw } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const steps = [
  {
    readThrough: 17,
    message: "You’ve read through message 17. Three new messages arrive in #design. Both tabs show them as unread.",
    action: "Read all in Tab A",
  },
  {
    readThrough: 20,
    message: "Tab A reports message 20 and both badges clear. An older update from Tab B is still on its way.",
    action: "Deliver Tab B’s late update",
  },
  {
    readThrough: 18,
    message: "Tab B reported message 18. The server kept 20 because it only moves forward. Both tabs stay caught up.",
    action: "Try again",
  },
];

function ReadSyncExample() {
  const [step, setStep] = useState(0);
  const current = steps[step];
  const lastRead = Math.max(...steps.slice(0, step + 1).map(update => update.readThrough));
  const unread = 20 - lastRead;
  const ActionIcon = step === steps.length - 1 ? RotateCcw : ArrowRight;

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {["Tab A", "Tab B"].map(tab => (
          <div key={tab} className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between bg-zinc-100 px-3 py-2 text-xs font-medium dark:bg-zinc-900">
              {tab}
              <span className="flex gap-1" aria-hidden="true">
                <span className="size-1.5 rounded-full bg-zinc-400" />
                <span className="size-1.5 rounded-full bg-zinc-400" />
                <span className="size-1.5 rounded-full bg-zinc-400" />
              </span>
            </div>
            <div className="space-y-1 p-3">
              <div className="flex items-center justify-between gap-1 text-sm font-semibold">
                #design
                {unread ? (
                  <span className="rounded-full bg-blue-600 px-1.5 text-xs leading-5 text-white">
                    {unread}<span className="sr-only"> unread</span>
                  </span>
                ) : (
                  <CheckCheck className="size-4 text-blue-600 dark:text-blue-400" aria-label="All read" />
                )}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Last read · {lastRead}</p>
            </div>
          </div>
        ))}
      </div>
      <p role="status" className="min-h-[4.5em] text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {current.message}
      </p>
      <button
        type="button"
        className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-2 py-2 text-sm font-medium text-white hover:bg-blue-700"
        onClick={() => setStep((step + 1) % steps.length)}
      >
        {current.action} <ActionIcon aria-hidden="true" className="size-4 shrink-0" />
      </button>
    </>
  );
}

export function HuddleDemo() {
  return (
    <Dialog>
      <DialogTrigger className="flex cursor-pointer items-center gap-2 hover:underline" aria-label="Try the Huddle demo">
        <MousePointerClick className="size-4" aria-hidden="true" /> Demo
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-4 text-zinc-950 motion-reduce:animate-none sm:max-w-md sm:p-6 dark:text-zinc-50">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-700 dark:text-blue-400">
          <MessagesSquare className="size-4" aria-hidden="true" /> Huddle
        </div>
        <div>
          <DialogTitle className="text-xl tracking-tight">One room, two tabs</DialogTitle>
          <DialogDescription className="mt-1 text-zinc-600 dark:text-zinc-400">
            Simulate the same account in two browser tabs.
          </DialogDescription>
        </div>
        <ReadSyncExample />
      </DialogContent>
    </Dialog>
  );
}
