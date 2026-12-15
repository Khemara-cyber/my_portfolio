"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SPRING, useDemo, useTicker } from "@/features/work/demos/use-demo";
import { cn } from "@/lib/utils";

const OPTIONS = ["WHERE", "HAVING", "ORDER BY", "LIMIT"];
const ANSWER = 1;
const TOTAL = 12;
const CURRENT = 5;

/** Steps (ms): question shown · answer chosen · saved and marked answered (holds). */
const STEPS = [1500, 900, 0] as const;
const S = { selected: 1, saved: 2 } as const;

const START = 24 * 60 + 18;
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/**
 * ESAME, live: a student's exam screen. The timer ticks down, an answer is
 * chosen, and the question grid marks it answered.
 */
export function EsameDemo() {
  const { ref, step, playing, reduced } = useDemo(STEPS);
  const [seconds, setSeconds] = useState(START);
  useTicker(playing, 1000, () => setSeconds((s) => Math.max(0, s - 1)));

  const selected = step >= S.selected;
  const saved = step >= S.saved;
  const answered = CURRENT - 1 + (saved ? 1 : 0);

  return (
    <div ref={ref} className="demo">
      <div className="demo-ui flex h-full flex-col [--demo-fs:1.62cqw] text-fg">
        {/* Top bar + progress */}
        <div className="border-b border-border">
          <div className="flex items-center justify-between gap-[1em] px-[1.2em] py-[0.7em]">
            <p className="font-semibold tracking-[0.04em]">ESAME</p>
            <p className="truncate text-[0.82em] text-muted">Database Systems · Midterm</p>
            <p
              className="flex items-center gap-[0.4em] rounded-full border border-border px-[0.7em] py-[0.2em] font-mono text-[0.85em] tabular-nums"
              aria-label="Time left"
            >
              <span className="size-[0.45em] rounded-full bg-accent" aria-hidden />
              {mmss(seconds)}
            </p>
          </div>
          <div className="flex items-center gap-[0.8em] px-[1.2em] pb-[0.7em]">
            <div className="h-[0.3em] flex-1 overflow-hidden rounded-full bg-surface-deep">
              <motion.div
                className="h-full origin-left rounded-full bg-fg"
                initial={false}
                animate={{ scaleX: answered / TOTAL }}
                transition={reduced ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <p className="text-[0.72em] text-muted tabular-nums">
              {answered} / {TOTAL} answered
            </p>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[1fr_27%]">
          {/* Question */}
          <div className="flex min-w-0 flex-col justify-center p-[1.3em]">
            <p className="text-[0.75em] text-muted">
              Question {CURRENT} of {TOTAL} · 2 points
            </p>
            <p className="mt-[0.4em] text-[1.3em] leading-[1.25] font-medium tracking-[-0.01em]">Which clause completes this query?</p>
            <pre className="mt-[0.8em] rounded-[0.4em] border border-border bg-surface px-[1em] py-[0.8em] font-mono text-[0.82em] leading-[1.6] text-muted">
              <span className="text-fg">SELECT</span> department, COUNT(*){"\n"}
              <span className="text-fg">FROM</span> students{"\n"}
              <span className="text-fg">GROUP BY</span> department{"\n"}
              <span className="rounded-[0.2em] bg-surface-deep px-[0.3em] text-fg">{selected ? OPTIONS[ANSWER] : "______"}</span> COUNT(*) {">"} 30;
            </pre>
            <ul className="mt-[0.9em] grid gap-[0.45em]">
              {OPTIONS.map((o, i) => {
                const on = selected && i === ANSWER;
                return (
                  <li
                    key={o}
                    className={cn(
                      "flex items-center gap-[0.7em] rounded-[0.4em] border px-[0.9em] py-[0.6em] font-mono text-[0.88em] transition-colors duration-(--dur-small)",
                      on ? "border-fg bg-surface-deep" : "border-border",
                    )}
                  >
                    <span className={cn("grid size-[1.1em] shrink-0 place-items-center rounded-full border transition-colors duration-(--dur-small)", on ? "border-fg" : "border-muted")}>
                      <motion.span
                        className="size-[0.55em] rounded-full bg-accent"
                        initial={false}
                        animate={{ scale: on ? 1 : 0 }}
                        transition={reduced ? { duration: 0 } : SPRING}
                      />
                    </span>
                    {o}
                  </li>
                );
              })}
            </ul>
            <div className="mt-[1em] flex items-center justify-between">
              <p className="text-[0.75em] text-muted">{saved ? "Answer saved" : "Answers save automatically"}</p>
              <span className={cn("rounded-[0.4em] px-[1em] py-[0.5em] text-[0.82em] font-medium transition-colors duration-(--dur-small)", selected ? "bg-fg text-bg" : "bg-surface-deep text-muted")}>
                Next question
              </span>
            </div>
          </div>

          {/* Question navigator */}
          <div className="flex flex-col justify-center border-l border-border bg-surface p-[1.1em]">
            <p className="mb-[0.7em] text-[0.72em] text-muted">Questions</p>
            <div className="grid grid-cols-4 gap-[0.35em]">
              {Array.from({ length: TOTAL }, (_, i) => {
                const n = i + 1;
                const done = n < CURRENT || (n === CURRENT && saved);
                return (
                  <span
                    key={n}
                    className={cn(
                      "grid aspect-square place-items-center rounded-[0.25em] border text-[0.7em] tabular-nums transition-colors duration-(--dur-small)",
                      done ? "border-fg bg-fg text-bg" : n === CURRENT ? "border-accent text-fg" : "border-border text-muted",
                    )}
                  >
                    {n}
                  </span>
                );
              })}
            </div>
            <div className="mt-[0.9em] flex flex-col gap-[0.3em] text-[0.68em] text-muted">
              <span className="flex items-center gap-[0.5em]">
                <span aria-hidden className="size-[0.8em] rounded-[0.15em] bg-fg" /> Answered
              </span>
              <span className="flex items-center gap-[0.5em]">
                <span aria-hidden className="size-[0.8em] rounded-[0.15em] border border-accent" /> Current
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
