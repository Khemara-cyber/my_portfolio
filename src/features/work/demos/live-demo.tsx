"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import dynamic from "next/dynamic";

/**
 * A project's live demo, loaded on demand: its code is fetched only when
 * the frame comes within ~a screen of the viewport, so the first load of the
 * page stays light. Once a demo has loaded it renders at once everywhere
 * (e.g. in the case study it morphs into).
 */
const loaded = new Set<string>();
const load = (slug: string, importer: () => Promise<ComponentType>) =>
  dynamic(
    () =>
      importer().then((C) => {
        loaded.add(slug);
        return C;
      }),
    { ssr: false, loading: () => null },
  );

const DEMOS: Record<string, ComponentType> = {
  nexhire: load("nexhire", () => import("@/features/work/demos/nex-hire-demo").then((m) => m.NexHireDemo)),
  esame: load("esame", () => import("@/features/work/demos/esame-demo").then((m) => m.EsameDemo)),
  khmercraft: load("khmercraft", () => import("@/features/work/demos/khmer-craft-demo").then((m) => m.KhmerCraftDemo)),
};

export function LiveDemo({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(() => loaded.has(slug));

  useEffect(() => {
    if (near || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near]);

  const Demo = DEMOS[slug];
  return <div ref={ref} className="absolute inset-0">{near && Demo ? <Demo /> : null}</div>;
}
