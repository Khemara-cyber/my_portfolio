"use client";

import { useEffect } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { SPRING, useDemo } from "@/features/work/demos/use-demo";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "Open roles", value: 6 },
  { label: "Applicants", value: 120 },
  { label: "Interviews", value: 9 },
] as const;

const JOBS = [
  { title: "Frontend Developer", meta: "Phnom Penh · Full-time", count: 42, status: "Open" },
  { title: "Backend Engineer, Node.js", meta: "Remote · Full-time", count: 31, status: "Open" },
  { title: "UI Designer", meta: "Siem Reap · Contract", count: 18, status: "Open" },
  { title: "QA Engineer", meta: "Phnom Penh · Full-time", count: 29, status: "Closing soon" },
];

type Msg = { from: "them" | "me"; text: string };
/** Earlier in the thread: already there when the demo starts */
const EARLIER: Msg[] = [
  { from: "them", text: "Hello, is the Frontend Developer role still open?" },
  { from: "me", text: "Yes, applications close on Friday." },
];
const CHAT: Msg[] = [
  { from: "them", text: "Hi! I just applied for the Frontend Developer role." },
  { from: "me", text: "Thanks, Sophea. Your portfolio looks great." },
  { from: "me", text: "Are you free for a short call on Thursday?" },
  { from: "them", text: "Yes, Thursday works. Morning is best for me." },
];

/**
 * Steps (ms each step holds). Plays once when the frame is in view:
 * 0 blank · 1 stats count up · 2–5 job rows slide in · 6 typing ·
 * 7–9 messages · 10 typing · 11 last reply (holds).
 */
const STEPS = [300, 700, 140, 140, 140, 500, 1000, 700, 600, 700, 1100, 0] as const;
const S = { stats: 1, rows: 2, typing1: 6, msgs: 7, typing2: 10, last: 11 } as const;

/** Applications per day this week, for the small chart */
const WEEK = [12, 18, 15, 24, 21, 17, 13];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/** How many messages are on screen at each step */
const shownAt = (step: number) => (step >= S.last ? 4 : step >= S.msgs ? Math.min(3, step - S.msgs + 1) : 0);

function Count({ value, mv }: { value: number; mv: MotionValue<number> }) {
  const shown = useTransform(mv, (v) => Math.round(v * value));
  return <motion.span>{shown}</motion.span>;
}

/**
 * NexHire, live: an employer dashboard. The numbers count up, the job
 * posts slide in, then a candidate and the employer talk in real time.
 */
export function NexHireDemo() {
  const { ref, step, playing, reduced } = useDemo(STEPS);

  // One 0→1 progress drives all three counters
  const progress = useMotionValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) return progress.set(1);
    if (step < S.stats) return;
    const c = animate(progress, 1, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [step, reduced, progress]);

  const rows = Math.max(0, Math.min(JOBS.length, step - S.rows + 1));
  const msgs = shownAt(step);
  const typing = (step === S.typing1 || step === S.typing2) && !reduced;
  const unread = msgs >= 4 ? 1 : 0;

  return (
    <div ref={ref} className="demo">
      <div className="demo-ui grid h-full grid-cols-[15%_1fr_33%] [--demo-fs:1.5cqw] text-fg">
        {/* Sidebar */}
        <aside className="flex flex-col gap-[0.35em] border-r border-border bg-surface p-[1em]">
          <p className="mb-[0.8em] font-semibold tracking-[-0.01em]">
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
                <span
                  className={cn(
                    "grid size-[1.5em] place-items-center rounded-full text-[0.8em] font-medium tabular-nums transition-colors duration-(--dur-small)",
                    unread ? "bg-accent text-on-accent" : "border border-border text-muted",
                  )}
                >
                  {unread}
                </span>
              )}
            </p>
          ))}
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-col gap-[0.9em] p-[1.1em]">
          <div className="flex items-baseline justify-between">
            <p className="text-[1.15em] font-medium tracking-[-0.01em]">Employer dashboard</p>
            <p className="text-[0.75em] text-muted">This week</p>
          </div>

          <div className="grid grid-cols-3 gap-[0.6em]">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-[0.4em] border border-border bg-surface/60 p-[0.7em]">
                <p className="text-[0.72em] text-muted">{s.label}</p>
                <p className="mt-[0.25em] text-[1.6em] leading-none font-medium tracking-[-0.02em] tabular-nums">
                  <Count value={s.value} mv={progress} />
                </p>
              </div>
            ))}
          </div>

          <div>
            <p className="mb-[0.5em] text-[0.75em] text-muted">Recent job posts</p>
            <ul className="grid gap-[0.45em]">
              {JOBS.map((job, i) => (
                <motion.li
                  key={job.title}
                  initial={false}
                  animate={i < rows || reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: "-6%" }}
                  transition={reduced ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-between gap-[0.6em] rounded-[0.4em] border border-border bg-bg px-[0.8em] py-[0.6em]"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[0.9em] font-medium">{job.title}</span>
                    <span className="block truncate text-[0.72em] text-muted">{job.meta}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-[0.5em]">
                    <span className="hidden text-[0.72em] text-muted @[560px]:inline">{job.status}</span>
                    <span className="rounded-full border border-border px-[0.6em] py-[0.15em] text-[0.72em] text-muted tabular-nums">
                      {job.count} applied
                    </span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Applications this week: bars grow with the counters */}
          <div className="flex min-h-[5em] flex-1 flex-col rounded-[0.4em] border border-border bg-surface/60 p-[0.8em]">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.75em] text-muted">Applications this week</p>
              <p className="text-[0.75em] text-muted tabular-nums">
                <Count value={120} mv={progress} /> total
              </p>
            </div>
            <div className="mt-[0.6em] flex min-h-0 flex-1 items-end gap-[0.6em]">
              {WEEK.map((v, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-[0.3em]">
                  <motion.span
                    className={cn("w-full origin-bottom rounded-[0.2em]", i === 3 ? "bg-fg/80" : "bg-surface-deep")}
                    style={{ height: `${(v / 24) * 100}%`, scaleY: progress }}
                  />
                  <span className="text-[0.62em] text-muted">{DAYS[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex min-w-0 flex-col border-l border-border">
          <div className="flex items-center gap-[0.6em] border-b border-border px-[1em] py-[0.7em]">
            <span aria-hidden className="grid size-[2em] shrink-0 place-items-center rounded-full bg-surface-deep text-[0.8em] font-medium">
              SK
            </span>
            <span className="min-w-0">
              <span className="block text-[0.9em] font-medium">Sophea K.</span>
              <span className="block truncate text-[0.72em] text-muted">Applied · Frontend Developer</span>
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-[0.5em] overflow-hidden p-[0.9em]">
            <p className="self-center text-[0.65em] text-muted">Yesterday</p>
            {EARLIER.map((m, i) => (
              <p
                key={`e${i}`}
                className={cn(
                  "max-w-[88%] rounded-[0.6em] px-[0.7em] py-[0.45em] text-[0.8em] leading-[1.35]",
                  m.from === "me" ? "self-end rounded-br-[0.15em] bg-accent/80 text-on-accent" : "self-start rounded-bl-[0.15em] bg-surface-deep",
                )}
              >
                {m.text}
              </p>
            ))}
            <p className="self-center pt-[0.3em] text-[0.65em] text-muted">Today</p>
            {CHAT.map((m, i) => (
              <motion.p
                key={i}
                initial={false}
                animate={i < msgs || reduced ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
                transition={reduced ? { duration: 0 } : SPRING}
                className={cn(
                  "max-w-[88%] rounded-[0.6em] px-[0.7em] py-[0.45em] text-[0.8em] leading-[1.35]",
                  m.from === "me"
                    ? "origin-bottom-right self-end rounded-br-[0.15em] bg-accent text-on-accent"
                    : "origin-bottom-left self-start rounded-bl-[0.15em] bg-surface-deep",
                  // Messages still to come take no room
                  !(i < msgs || reduced) && "hidden",
                )}
              >
                {m.text}
              </motion.p>
            ))}
            <AnimatePresence>
              {typing && (
                <motion.p
                  key="dots"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  className="flex gap-[0.25em] self-start rounded-[0.6em] bg-surface-deep px-[0.7em] py-[0.6em]"
                  aria-hidden
                >
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-[0.35em] rounded-full bg-muted"
                      // Pulses only while the demo plays (it pauses off screen)
                      animate={playing ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.6 }}
                      transition={playing ? { duration: 0.9, repeat: Infinity, delay: i * 0.15 } : { duration: 0.2 }}
                    />
                  ))}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-[0.5em] border-t border-border p-[0.7em]">
            <p className="flex-1 truncate rounded-[0.4em] border border-border px-[0.6em] py-[0.3em] text-[0.78em] text-muted">Write a message…</p>
            <span aria-hidden className="grid size-[1.9em] place-items-center rounded-[0.4em] bg-surface-deep text-[0.8em] text-muted">
              ↑
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
