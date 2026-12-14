"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { SPRING, useDemo, useTicker } from "@/ui/demos/useDemo";
import { cn } from "@/lib/utils";

const MESSAGE = "Hi, are you available for an interview?";
const TYPE_MS = 38;

const JOBS = [
  { title: "Frontend Developer", meta: "Phnom Penh · Full-time", count: 42 },
  { title: "Backend Engineer, Node.js", meta: "Remote · Full-time", count: 31 },
  { title: "UI Designer", meta: "Siem Reap · Contract", count: 18 },
];

/** Step durations (ms): reset, 3 job cards, typing, sent, reply typing, reply + stats. One loop = 8s. */
const TYPING = MESSAGE.length * TYPE_MS + 360;
const STEPS = [500, 260, 260, 520, TYPING, 900, 1000, 8000 - (500 + 260 + 260 + 520 + TYPING + 900 + 1000)] as const;
const S = { cards: 1, typing: 4, sent: 5, replyTyping: 6, reply: 7 } as const;

/**
 * NexHire, live: an employer dashboard. Job posts slide in, a message types
 * itself and sends, the candidate replies, the unread badge updates and
 * the applicants count ticks up once.
 */
export function NexHireDemo() {
  const { ref, step, cycle, playing, reduced } = useDemo(STEPS);

  // Typed characters, scoped to the current loop so each loop starts empty.
  const [typed, setTyped] = useState({ cycle: -1, n: 0 });
  useTicker(playing && step === S.typing, TYPE_MS, () =>
    setTyped((t) => (t.cycle === cycle ? { cycle, n: Math.min(MESSAGE.length, t.n + 1) } : { cycle, n: 1 })),
  );
  const chars = step < S.typing ? 0 : step === S.typing ? (typed.cycle === cycle ? typed.n : 0) : 0;

  // Applicants: ticks from 120 to 128 the first time the reply lands, then stays.
  const applicants = useMotionValue(120);
  const shown = useTransform(applicants, (v) => Math.round(v));
  const ticked = useRef(false);
  useEffect(() => {
    if (step < S.reply || ticked.current) return;
    ticked.current = true;
    if (reduced) {
      applicants.set(128);
      return;
    }
    const c = animate(applicants, 128, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [step, reduced, applicants]);

  const cardsShown = Math.max(0, Math.min(JOBS.length, step - S.cards + 1));
  const sent = step >= S.sent;
  const replying = step === S.replyTyping;
  const replied = step >= S.reply;
  const unread = replied ? 1 : 0;

  return (
    <div ref={ref} className="demo">
      <div className="demo-ui grid h-full grid-cols-[15%_1fr_31%] text-fg">
        {/* Sidebar */}
        <aside className="flex flex-col gap-[0.35em] border-r border-border bg-surface p-[1em]">
          <p className="mb-[0.8em] font-medium tracking-[-0.01em]">
            Nex<span className="text-accent-text">Hire</span>
          </p>
          {["Dashboard", "Jobs", "Applicants", "Messages", "Settings"].map((item, i) => (
            <p
              key={item}
              className={cn(
                "flex items-center justify-between rounded-[0.3em] px-[0.5em] py-[0.35em] text-[0.85em]",
                i === 0 ? "bg-bg text-fg" : "text-muted",
              )}
            >
              {item}
              {item === "Messages" && (
                <motion.span
                  key={unread}
                  initial={reduced ? false : { scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={SPRING}
                  className={cn(
                    "grid size-[1.5em] place-items-center rounded-full text-[0.8em] font-medium tabular-nums",
                    unread ? "bg-accent text-on-accent" : "border border-border text-muted",
                  )}
                >
                  {unread}
                </motion.span>
              )}
            </p>
          ))}
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-col gap-[1em] p-[1.2em]">
          <div className="flex items-baseline justify-between">
            <p className="text-[1.15em] font-medium tracking-[-0.01em]">Employer dashboard</p>
            <p className="text-[0.75em] text-muted">This week</p>
          </div>

          <div className="grid grid-cols-3 gap-[0.7em]">
            {[
              { label: "Open roles", value: <span>6</span> },
              { label: "Applicants", value: <motion.span>{shown}</motion.span>, live: true },
              { label: "Interviews", value: <span>9</span> },
            ].map((s) => (
              <div key={s.label} className="rounded-[0.4em] border border-border p-[0.7em]">
                <p className="text-[0.72em] text-muted">{s.label}</p>
                <p className={cn("mt-[0.2em] text-[1.6em] leading-none tracking-[-0.02em] tabular-nums", s.live && "text-accent-text")}>
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="min-h-0">
            <p className="mb-[0.5em] text-[0.75em] text-muted">Recent job posts</p>
            <ul className="flex flex-col gap-[0.5em]">
              <AnimatePresence initial={false}>
                {JOBS.slice(0, cardsShown).map((job) => (
                  <motion.li
                    key={job.title}
                    initial={reduced ? false : { opacity: 0, y: "60%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    transition={SPRING}
                    className="flex items-center justify-between gap-[0.6em] rounded-[0.4em] border border-border bg-bg px-[0.8em] py-[0.6em]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[0.9em] font-medium">{job.title}</span>
                      <span className="block truncate text-[0.72em] text-muted">{job.meta}</span>
                    </span>
                    <span className="shrink-0 rounded-full border border-border px-[0.6em] py-[0.15em] text-[0.72em] text-muted tabular-nums">
                      {job.count} applied
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>

        {/* Messages */}
        <div className="flex min-w-0 flex-col border-l border-border">
          <div className="border-b border-border px-[1em] py-[0.8em]">
            <p className="text-[0.9em] font-medium">Sophea K.</p>
            <p className="text-[0.72em] text-muted">Applied · Frontend Developer</p>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-[0.5em] overflow-hidden p-[0.9em]">
            <p className="max-w-[85%] self-start rounded-[0.6em] rounded-bl-[0.15em] bg-surface px-[0.7em] py-[0.45em] text-[0.8em]">
              Thanks for reviewing my application!
            </p>
            <AnimatePresence initial={false}>
              {sent && (
                <motion.p
                  key="sent"
                  initial={reduced ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={SPRING}
                  className="max-w-[85%] origin-bottom-right self-end rounded-[0.6em] rounded-br-[0.15em] bg-accent px-[0.7em] py-[0.45em] text-[0.8em] text-on-accent"
                >
                  {MESSAGE}
                </motion.p>
              )}
              {replying && (
                <motion.p
                  key="dots"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  className="flex gap-[0.25em] self-start rounded-[0.6em] bg-surface px-[0.7em] py-[0.6em]"
                  aria-hidden
                >
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-[0.35em] rounded-full bg-muted"
                      animate={playing ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.6 }}
                      transition={playing ? { duration: 0.9, repeat: Infinity, delay: i * 0.15 } : { duration: 0 }}
                    />
                  ))}
                </motion.p>
              )}
              {replied && (
                <motion.p
                  key="reply"
                  initial={reduced ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={SPRING}
                  className="max-w-[85%] origin-bottom-left self-start rounded-[0.6em] rounded-bl-[0.15em] bg-surface px-[0.7em] py-[0.45em] text-[0.8em]"
                >
                  Yes! Tomorrow at 10:00 works for me.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-[0.5em] border-t border-border p-[0.7em]">
            <p className="min-h-[1.4em] flex-1 truncate rounded-[0.4em] border border-border px-[0.6em] py-[0.3em] text-[0.78em]">
              {chars > 0 ? (
                <>
                  {MESSAGE.slice(0, chars)}
                  <span className="ml-px inline-block h-[1em] w-px translate-y-[0.15em] bg-fg" />
                </>
              ) : (
                <span className="text-muted">Write a message…</span>
              )}
            </p>
            <span
              className={cn(
                "grid size-[1.9em] place-items-center rounded-[0.4em] text-[0.8em] transition-colors duration-150",
                chars === MESSAGE.length ? "bg-accent text-on-accent" : "bg-surface text-muted",
              )}
            >
              ↑
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
