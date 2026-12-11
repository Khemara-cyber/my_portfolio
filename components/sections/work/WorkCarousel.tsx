"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { animate } from "motion/react";
import { Morph, setMorphSource } from "@/components/motion/Morph";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { LiveTag, ProjectPreview } from "@/components/demos/ProjectPreview";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Project } from "@/data/projects";
import { filled } from "@/lib/content";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";

/** Same side margin as `.shell`, so slide 1 lines up with the page grid. */
const EDGE = "max(var(--page-x), calc((100% - 1200px) / 2))";

/** Autoplay: one slide every 5s, each change takes 400ms. */
const SLIDE_MS = 5000;
const CHANGE_S = 0.4;

/**
 * Showcase carousel. Native horizontal scroll with snap points, so touch,
 * trackpad, keyboard (Tab moves through the cards) and screen readers all
 * work without JS. JS adds: prev/next, dots, ← / → keys, a counter, a
 * progress line, mouse drag (a drag never opens a card) and autoplay.
 *
 * Autoplay pauses while the pointer is over it, while anything inside has
 * keyboard focus, during a drag, when it's off screen or the tab is hidden,
 * and never runs with reduced motion. The pause button stops it for good
 * (WCAG 2.2.2).
 */
export function WorkCarousel({ projects }: { projects: Project[] }) {
  const t = useTranslations();
  const teamLabel = (p: Project) =>
    p.teamSize === null ? null : p.teamSize === 1 ? t("caseStudy.solo") : t("caseStudy.teamOf", { n: p.teamSize });
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const [paused, setPaused] = useState(false); // by the visitor (button)
  const [held, setHeld] = useState(false); // hover / focus / drag
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && document.visibilityState === "visible"), {
      threshold: 0.5,
    });
    io.observe(el);
    const onVis = () => {
      if (document.visibilityState !== "visible") setVisible(false);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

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
      duration: CHANGE_S,
      ease: EASE_OUT,
      onUpdate: (v) => (el.scrollLeft = v),
      onComplete: () => delete el.dataset.dragging,
    });
  };

  const playing = !paused && !held && visible && !reduced && projects.length > 1;
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => go(index >= projects.length - 1 ? 0 : index + 1), SLIDE_MS);
    return () => window.clearTimeout(id);
    // `go` only reads refs; re-arming on index keeps exactly one timer per slide.
  }, [playing, index, projects.length]);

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
    <section
      aria-roledescription="carousel"
      aria-label={t("carousel.region")}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowRight" && index < projects.length - 1) {
          e.preventDefault();
          go(index + 1);
        } else if (e.key === "ArrowLeft" && index > 0) {
          e.preventDefault();
          go(index - 1);
        }
      }}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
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
            aria-label={t("carousel.slide", { n: i + 1, total: projects.length, name: project.name })}
            className="w-[86vw] shrink-0 snap-start last:snap-end md:w-[68vw] lg:w-[min(56vw,800px)]"
          >
            <Link
              href={`/work/${project.slug}`}
              onClick={() => setMorphSource(project.slug, "primary")}
              className="group/card block"
            >
              <Morph slug={project.slug} part="frame">
                <div className="aspect-[16/10] w-full">
                  <BrowserFrame
                    url={frameUrl(project)}
                    tag={project.cover.src ? undefined : <LiveTag />}
                    className="transition-[border-color] duration-150 group-hover/card:border-muted"
                  >
                    <ProjectPreview
                      slug={project.slug}
                      media={project.cover}
                      priority={i === 0}
                      sizes="(min-width: 1024px) 56vw, (min-width: 768px) 68vw, 86vw"
                    />
                  </BrowserFrame>
                </div>
              </Morph>
              <div className="mt-6 grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2">
                <span className="text-label text-muted">{pad(i + 1)}</span>
                <h2 lang="en" className="text-h3">
                  <Morph slug={project.slug} part="title">
                    <span className="link-draw inline-block">{project.name}</span>
                  </Morph>
                </h2>
                {[filled(project.year), teamLabel(project)].some(Boolean) && (
                  <p className="text-label col-start-2 text-muted">
                    {[filled(project.year), teamLabel(project)].filter(Boolean).join(" · ")}
                  </p>
                )}
                <p className="col-start-2 line-clamp-3 max-w-[52ch] text-muted">{project.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* Controls */}
      <div className="shell mt-12 flex items-center gap-6">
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
        {projects.length > 1 && (
          <div className="-mx-3 flex">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-label={t("carousel.goTo", { n: i + 1 })}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className="group/dot flex size-11 items-center justify-center"
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-2 rounded-full border transition-colors duration-150",
                    i === index ? "border-fg bg-fg" : "border-muted group-hover/dot:border-fg",
                  )}
                />
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          {!reduced && projects.length > 1 && (
            <button
              type="button"
              aria-label={paused ? t("carousel.play") : t("carousel.pause")}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="flex size-12 items-center justify-center rounded-xs border border-muted transition-colors duration-150 hover:border-fg focus-visible:border-fg"
            >
              {paused ? <Play aria-hidden strokeWidth={1.5} className="size-4" /> : <Pause aria-hidden strokeWidth={1.5} className="size-4" />}
            </button>
          )}
          {(
            [
              { label: t("carousel.prev"), to: index - 1, disabled: index === 0, Icon: ArrowLeft },
              { label: t("carousel.next"), to: index + 1, disabled: index >= projects.length - 1, Icon: ArrowRight },
            ] as const
          ).map(({ label, to, disabled, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={disabled}
              onClick={() => go(to)}
              className={cn(
                "flex size-12 items-center justify-center rounded-xs border border-muted transition-colors duration-150",
                "hover:border-fg focus-visible:border-fg disabled:opacity-40 disabled:hover:border-muted",
              )}
            >
              <Icon aria-hidden strokeWidth={1.5} className="size-4" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
