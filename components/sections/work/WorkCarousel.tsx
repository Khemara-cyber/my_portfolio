"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { animate } from "motion/react";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { teamLabel, type Project } from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";

/** Same side margin as `.shell`, so slide 1 lines up with the page grid. */
const EDGE = "max(clamp(16px,4vw,64px),calc((100%-1440px)/2))";

/**
 * Showcase carousel. Native horizontal scroll with snap points, so touch,
 * trackpad, keyboard (Tab moves through the cards) and screen readers all
 * work without JS. JS adds: prev/next, a counter, a progress line, and
 * mouse drag (a drag never opens a card).
 */
export function WorkCarousel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });

  // Track which slide is nearest the start edge, and overall progress.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      // Slide positions relative to slide 1, which rests on the start edge
      // at scrollLeft 0. (The scroll padding is a max() expression, so it
      // can't be read back as a number.)
      const slides = [...el.children] as HTMLElement[];
      const origin = slides[0]?.offsetLeft ?? 0;
      let best = 0;
      let bestDist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - origin - el.scrollLeft);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      // At the very end the last slide may never reach the start edge.
      setIndex(el.scrollLeft >= max - 2 ? slides.length - 1 : best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Programmatic moves animate scrollLeft directly. Chrome drops some
  // smooth scrollTo() calls on snap containers, so snapping is paused
  // (data-dragging) for the move and restored once it lands on a slide.
  const glide = useRef<{ stop: () => void } | null>(null);
  const go = (to: number) => {
    const el = track.current;
    const slide = el?.children[to] as HTMLElement | undefined;
    if (!el || !slide) return;
    const origin = (el.children[0] as HTMLElement).offsetLeft;
    // The last slide can't reach the start edge; it snaps to the end instead.
    const left = Math.min(slide.offsetLeft - origin, el.scrollWidth - el.clientWidth);
    glide.current?.stop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollLeft = left;
      return;
    }
    el.dataset.dragging = "true";
    glide.current = animate(el.scrollLeft, left, {
      duration: 0.8,
      ease: EASE_OUT,
      onUpdate: (v) => (el.scrollLeft = v),
      onComplete: () => delete el.dataset.dragging,
    });
  };

  // Mouse drag. Touch and pen use native scrolling.
  const onPointerDown = (e: ReactPointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    glide.current?.stop();
    drag.current = { active: true, moved: false, x: e.clientX, left: el.scrollLeft };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "true";
    }
    if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
  };
  const endDrag = (e: ReactPointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    glide.current?.stop();
    const el = e.currentTarget;
    delete el.dataset.dragging;
    if (d.moved) go(index); // settle on the nearest slide
  };

  return (
    <section aria-roledescription="carousel" aria-label="Project showcase" className="relative">
      <ul
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          // A drag that ends over a card must not open it.
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        data-lenis-prevent-wheel
        style={{ paddingInline: EDGE, scrollPaddingInline: EDGE }}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] select-none md:gap-6 data-[dragging]:snap-none [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, i) => (
          <li
            key={project.slug}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${projects.length}: ${project.name}`}
            className="w-[86vw] shrink-0 snap-start last:snap-end md:w-[72vw] lg:w-[min(62vw,1040px)]"
          >
            <TransitionLink
              href={`/work/${project.slug}`}
              data-cursor="view"
              data-cursor-label="Open"
              className="group/card block"
            >
              <div className="aspect-[16/10] w-full">
                <BrowserFrame url={frameUrl(project)}>
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 transition-[scale] duration-700 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none">
                      <ProjectMedia
                        media={project.cover}
                        priority={i === 0}
                        sizes="(min-width: 1024px) 62vw, (min-width: 768px) 72vw, 86vw"
                      />
                    </div>
                  </div>
                </BrowserFrame>
              </div>
              <div className="mt-6 grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2">
                <span className="text-label text-muted">{pad(i + 1)}</span>
                <h2 className="text-h2">
                  <span className="link-draw">{project.name}</span>
                </h2>
                <p className="text-label col-start-2 text-muted">
                  {project.year} · {teamLabel(project)}
                </p>
                <p className="col-start-2 max-w-[52ch] text-muted">{project.summary}</p>
              </div>
            </TransitionLink>
          </li>
        ))}
      </ul>

      {/* Controls */}
      <div className="shell mt-10 flex items-center gap-6">
        {/* Not a live region: it would chatter on every swipe. Slides carry
            their own "n of 3" labels for screen readers. */}
        <p aria-hidden className="text-label w-16 shrink-0 tabular-nums">
          {pad(index + 1)}
          <span className="text-muted"> / {pad(projects.length)}</span>
        </p>
        <div aria-hidden className="relative h-px flex-1 bg-line">
          <div
            className="absolute inset-0 origin-left bg-fg"
            style={{ transform: `scaleX(${Math.max(progress, 1 / projects.length)})` }}
          />
        </div>
        <div className="flex gap-2">
          {(
            [
              { label: "Previous project", to: index - 1, disabled: index === 0, Icon: ArrowLeft },
              { label: "Next project", to: index + 1, disabled: index >= projects.length - 1, Icon: ArrowRight },
            ] as const
          ).map(({ label, to, disabled, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={disabled}
              onClick={() => go(to)}
              className={cn(
                "flex size-12 items-center justify-center rounded-xs border border-line transition-colors duration-200",
                "hover:border-fg disabled:opacity-40 disabled:hover:border-line",
              )}
            >
              <Icon aria-hidden strokeWidth={1.25} className="size-4" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
