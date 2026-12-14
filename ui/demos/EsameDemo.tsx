"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING, useDemo, useTicker } from "@/ui/demos/useDemo";
import { cn } from "@/lib/utils";

const OPTIONS = ["WHERE", "HAVING", "ORDER BY", "LIMIT"];
const ANSWER = 1;
const TOTAL = 12;
const CURRENT = 3;

/** Step durations (ms): blank, question in, answer chosen, submitting, submitted. */
const STEPS = [450, 900, 800, 450, 2600] as const;
const S = { question: 1, selected: 2, submitting: 3, submitted: 4 } as const;

const START = 25 * 60 - 1;
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/**
 * ESAME, live: a student's exam screen. The countdown ticks, the question
 * appears, an answer is chosen and submitted, and a check confirms it.
 */
export function EsameDemo() {
  const { ref, step, playing, reduced } = useDemo(STEPS);
  const [seconds, setSeconds] = useState(START);
  useTicker(playing, 1000, () => setSeconds((s) => (s <= 0 ? START : s - 1)));

  const showQuestion = step >= S.question;
  const selected = step >= S.selected;
  const submitting = step === S.submitting;
  const submitted = step >= S.submitted;

  return (
    <div ref={ref} className="demo">
      <div className="demo-ui flex h-full flex-col text-fg">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-[1em] border-b border-border px-[1.2em] py-[0.7em]">
          <p className="font-medium tracking-[0.04em]">ESAME</p>
          <p className="truncate text-[0.82em] text-muted">Database Systems · Midterm</p>
          <p
            className="flex items-center gap-[0.4em] rounded-full border border-border px-[0.7em] py-[0.2em] font-mono text-[0.85em] tabular-nums"
            aria-label="Time left"
          >
            <span className="size-[0.45em] rounded-full bg-accent" aria-hidden />
            {reduced ? "24:12" : mmss(seconds)}
          </p>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[22%_1fr]">
          {/* Question navigator */}
          <div className="border-r border-border bg-surface p-[1em]">
            <p className="mb-[0.7em] text-[0.72em] text-muted">Questions</p>
            <div className="grid grid-cols-4 gap-[0.35em]">
              {Array.from({ length: TOTAL }, (_, i) => {
                const n = i + 1;
                const done = n < CURRENT || (n === CURRENT && submitted);
                return (
                  <span
                    key={n}
                    className={cn(
                      "grid aspect-square place-items-center rounded-[0.25em] border text-[0.7em] tabular-nums transition-colors duration-300",
                      done ? "border-accent bg-accent text-on-accent" : n === CURRENT ? "border-fg" : "border-border text-muted",
                    )}
                  >
                    {n}
                  </span>
                );
              })}
            </div>
            <p className="mt-[1em] text-[0.72em] text-muted tabular-nums">
              {CURRENT - 1 + (submitted ? 1 : 0)} of {TOTAL} answered
            </p>
          </div>

          {/* Question */}
          <div className="relative flex min-w-0 flex-col p-[1.4em]">
            <AnimatePresence initial={false}>
              {showQuestion && (
                <motion.div
                  key="q"
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={SPRING}
                  className="flex flex-1 flex-col"
                >
                  <p className="text-[0.75em] text-muted">
                    Question {CURRENT} of {TOTAL} · 2 points
                  </p>
                  <p className="mt-[0.4em] text-[1.25em] leading-[1.25] tracking-[-0.01em]">
                    Which SQL clause filters groups after a GROUP BY?
                  </p>
                  <ul className="mt-[1.1em] flex flex-col gap-[0.55em]">
                    {OPTIONS.map((o, i) => {
                      const on = selected && i === ANSWER;
                      return (
                        <li
                          key={o}
                          className={cn(
                            "flex items-center gap-[0.7em] rounded-[0.4em] border px-[0.9em] py-[0.75em] font-mono text-[0.9em] transition-colors duration-200",
                            on ? "border-accent bg-accent/10" : "border-border",
                          )}
                        >
                          <span
                            className={cn(
                              "grid size-[1.1em] shrink-0 place-items-center rounded-full border transition-colors duration-200",
                              on ? "border-accent" : "border-muted",
                            )}
                          >
                            <motion.span
                              className="size-[0.55em] rounded-full bg-accent"
                              initial={false}
                              animate={{ scale: on ? 1 : 0 }}
                              transition={SPRING}
                            />
                          </span>
                          {o}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-auto flex items-center justify-between pt-[1em]">
                    <p className="text-[0.75em] text-muted">Answers save automatically</p>
                    <motion.span
                      animate={{ scale: submitting ? 0.96 : 1 }}
                      transition={SPRING}
                      className={cn(
                        "rounded-[0.4em] px-[1em] py-[0.5em] text-[0.82em] font-medium transition-colors duration-200",
                        selected && !submitted ? "bg-fg text-bg" : "bg-surface text-muted",
                      )}
                    >
                      {submitting ? "Submitting…" : submitted ? "Next question" : "Submit answer"}
                    </motion.span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submitted check */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  key="ok"
                  initial={reduced ? false : { opacity: 0, scale: 0.9, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={SPRING}
                  className="absolute top-[1.2em] right-[1.4em] flex items-center gap-[0.5em] rounded-full border border-border bg-bg px-[0.8em] py-[0.35em] text-[0.8em]"
                >
                  <svg viewBox="0 0 16 16" className="size-[1.1em] text-accent-text" fill="none" aria-hidden>
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.25" />
                    <motion.path
                      d="M4.8 8.3l2.1 2.1 4.3-4.6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={reduced ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                  Submitted
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
