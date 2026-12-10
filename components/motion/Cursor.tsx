"use client";

import { useEffect, useRef } from "react";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

type CursorState = "default" | "link" | "view";

/**
 * Small accent dot that follows the pointer. Over links/buttons it becomes
 * a thin ring; over `[data-cursor="view"]` it grows into a filled circle
 * with a label (`data-cursor-label`, default "View").
 *
 * Only mounted on fine pointers. Position is written straight to
 * `transform` in a rAF loop — no React re-renders while moving.
 */
export function Cursor() {
  const enabled = useMediaQuery(FINE_POINTER);
  if (!enabled) return null;
  return <CursorInner />;
}

function CursorInner() {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const label = labelRef.current;
    if (!root || !label) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;
    let state: CursorState = "default";

    const setState = (next: CursorState, text = "View") => {
      if (next === state && next !== "view") return;
      state = next;
      root.dataset.state = next;
      label.textContent = next === "view" ? text : "";
    };

    const loop = () => {
      // Light easing on the ring; instant with reduced motion.
      const k = reduced ? 1 : 0.22;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      root.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      root.dataset.visible = "true";
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      const view = el?.closest<HTMLElement>("[data-cursor='view']");
      if (view) return setState("view", view.dataset.cursorLabel ?? "View");
      if (el?.closest("a, button, [role='button'], label, select, summary")) return setState("link");
      setState("default");
    };

    const onLeave = () => (root.dataset.visible = "false");
    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-state="default"
      data-visible="false"
      className="group/cursor pointer-events-none fixed top-0 left-0 z-(--z-cursor) opacity-0 transition-opacity duration-200 data-[visible=true]:opacity-100"
    >
      {/* Three layers centred on the pointer, each at its real size so
          borders stay crisp; only scale/opacity animate. */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute top-1/2 left-1/2 size-2 -translate-1/2 rounded-full bg-accent transition-transform duration-300 ease-out group-data-[pressed=true]/cursor:scale-75 group-data-[state=link]/cursor:scale-0 group-data-[state=view]/cursor:scale-0" />
        <span className="absolute top-1/2 left-1/2 size-11 -translate-1/2 scale-50 rounded-full border border-accent opacity-0 transition-[transform,scale,rotate,opacity] duration-500 ease-out group-data-[pressed=true]/cursor:scale-90 group-data-[state=link]/cursor:scale-100 group-data-[state=link]/cursor:opacity-100" />
        <span className="absolute top-1/2 left-1/2 flex size-24 -translate-1/2 scale-0 items-center justify-center rounded-full bg-accent transition-transform duration-500 ease-out group-data-[state=view]/cursor:scale-100">
          <span
            ref={labelRef}
            className="text-label text-on-accent opacity-0 transition-opacity duration-200 group-data-[state=view]/cursor:opacity-100 group-data-[state=view]/cursor:delay-150"
          />
        </span>
      </div>
    </div>
  );
}
