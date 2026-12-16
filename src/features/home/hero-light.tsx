"use client";

import { useEffect, type RefObject } from "react";
import { DUR } from "@/lib/motion";
import { subscribeTheme, getTheme } from "@/lib/theme-client";

const vertex = /* glsl */ `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0, 1);
}
`;

/*
 * The stage light: a soft radial glow in the accent colour, matching the
 * CSS gradient it replaces (about 55% at the centre, 20% at 45%), whose
 * edge breathes very slowly with two layers of value noise, plus a fine
 * film grain. Output is premultiplied alpha over the page.
 */
const fragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform vec3 uColor;
uniform float uAlpha;
uniform float uGrain;
varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  vec2 p = vUv - 0.5;
  float t = uTime * 0.05;
  float n = noise(p * 2.2 + vec2(t, -t * 0.7)) * 0.6 + noise(p * 4.5 - vec2(t * 0.8, t)) * 0.4;
  float d = length(p) * 2.0 + (n - 0.5) * 0.16;
  float glow = pow(smoothstep(1.0, 0.0, d), 1.6);
  float a = glow * uAlpha;
  float grain = (hash(vUv * uRes + fract(uTime * 7.0) * 100.0) - 0.5) * uGrain;
  // Grain only where there is light: the box's edges never show
  a = clamp(a + grain * a * 2.0, 0.0, 1.0);
  gl_FragColor = vec4(uColor * a, a);
}
`;

/** The accent colour as 0–1 RGB, from the theme's CSS variable */
function accent(): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().replace("#", "");
  const n = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
  return Number.isFinite(n) ? [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] : [0.43, 0.12, 0.18];
}

/** Low-power devices keep the CSS gradient (same look, no movement) */
function lowPower() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || nav.connection?.saveData === true;
}

type GL = typeof import("@/features/home/hero-gl");
type Look = { alpha: number; grain: number };

/**
 * The one WebGL context of the visit. Created the first time Home shows the
 * light and re-used on every later visit (the canvas moves into the new
 * hero), so returning to Home never makes another context. Released when
 * the page itself goes away (pagehide), or if the browser drops it.
 */
let shared: { canvas: HTMLCanvasElement; renderer: InstanceType<GL["Renderer"]>; program: InstanceType<GL["Program"]>; mesh: InstanceType<GL["Mesh"]>; time: number } | null = null;

function create({ Renderer, Program, Mesh, Triangle }: GL, look: Look) {
  if (shared && !shared.renderer.gl.isContextLost()) return shared;
  let renderer: InstanceType<GL["Renderer"]>;
  try {
    renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" });
  } catch {
    return null;
  }
  const gl = renderer.gl;
  if (!gl) return null;
  const canvas = gl.canvas as HTMLCanvasElement;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", opacity: "0", pointerEvents: "none" });
  gl.clearColor(0, 0, 0, 0);
  const program = new Program(gl, {
    vertex,
    fragment,
    transparent: true,
    uniforms: { uTime: { value: 0 }, uRes: { value: [1, 1] }, uColor: { value: accent() }, uAlpha: { value: look.alpha }, uGrain: { value: look.grain } },
  });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
  shared = { canvas, renderer, program, mesh, time: 0 };
  const release = (e: PageTransitionEvent) => {
    if (e.persisted) return; // kept in the back/forward cache: keep it too
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    shared = null;
  };
  window.addEventListener("pagehide", release, { once: true });
  canvas.addEventListener("webglcontextlost", () => void (shared = null), { once: true });
  return shared;
}

/** Frames per second, at most, while it moves */
const FPS = 30;
/** Seconds it keeps moving after the last scroll (and after arriving) */
const AWAKE = 1.5;

/**
 * The hero's stage light in WebGL (OGL), inside the light element, so the
 * hero's GSAP timelines (intro swell, fade on scroll) carry it like the
 * CSS glow it covers.
 *
 * Cost: one context for the whole visit (see `shared`); OGL's core only,
 * loaded on Home. Renders on GSAP's ticker (no loop of its own) at 30fps
 * at most, devicePixelRatio ≤ 1.25 (and ≤ 1400px a side), and only while
 * something moves: for a moment after arriving and while scrolling. When
 * the page is still, the light holds its last frame and nothing runs.
 * Off screen or in a hidden tab: nothing runs. Unmount: stops, observers
 * go, the canvas leaves the page. No mouse input.
 * Reduced motion, low-power devices or no WebGL: the CSS gradient stays.
 */
export function HeroLight({ host }: { host: RefObject<HTMLElement | null> }) {
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || lowPower()) return;

    let dispose = () => {};
    let cancelled = false;

    const start = window.setTimeout(() => {
      Promise.all([import("@/features/home/hero-gl"), import("@/lib/gsap")]).then(([ogl, { gsap }]) => {
        if (cancelled) return;
        const look = (): Look => (getTheme() === "light" ? { alpha: 0.32, grain: 0.04 } : { alpha: 0.9, grain: 0.09 });
        const ctx = create(ogl, look());
        if (!ctx) return;
        const { canvas, renderer, program, mesh } = ctx;
        program.uniforms.uColor.value = accent();
        program.uniforms.uAlpha.value = look().alpha;
        program.uniforms.uGrain.value = look().grain;

        const resize = () => {
          const w = el.clientWidth;
          const h = el.clientHeight;
          if (!w || !h) return;
          renderer.dpr = Math.min(1.25, window.devicePixelRatio || 1, 1400 / Math.max(w, h));
          renderer.setSize(w, h);
          program.uniforms.uRes.value = [w * renderer.dpr, h * renderer.dpr];
          if (!running) draw();
        };
        const draw = () => renderer.render({ scene: mesh });

        // Its own clock, advanced only while it renders: after a pause the
        // light picks up where it stopped instead of jumping
        let last = -1;
        const render = (time: number) => {
          if (last >= 0 && time - last < 1 / FPS - 0.002) return;
          ctx.time += last < 0 ? 0 : Math.min(time - last, 0.1);
          last = time;
          program.uniforms.uTime.value = ctx.time;
          draw();
        };

        let running = false;
        let onScreen = true;
        let awakeUntil = 0;
        const sync = () => {
          const go = onScreen && document.visibilityState === "visible" && performance.now() < awakeUntil;
          if (go && !running) {
            last = -1;
            gsap.ticker.add(render);
          }
          if (!go && running) gsap.ticker.remove(render);
          running = go;
        };
        let sleep = 0;
        const wake = () => {
          awakeUntil = performance.now() + AWAKE * 1000;
          sync();
          window.clearTimeout(sleep);
          sleep = window.setTimeout(sync, AWAKE * 1000 + 50);
        };

        resize();
        el.appendChild(canvas);
        draw();
        wake();
        // First visit: fade in over the CSS glow, then retire it
        if (canvas.style.opacity === "1") el.dataset.webgl = "on";
        else gsap.to(canvas, { opacity: 1, duration: DUR.medium, ease: "out", onComplete: () => void (el.dataset.webgl = "on") });

        const io = new IntersectionObserver(([e]) => {
          onScreen = e.isIntersecting;
          sync();
        });
        io.observe(el);
        const ro = new ResizeObserver(resize);
        ro.observe(el);
        document.addEventListener("visibilitychange", sync);
        window.addEventListener("scroll", wake, { passive: true });
        const unTheme = subscribeTheme(() => {
          const l = look();
          program.uniforms.uColor.value = accent();
          program.uniforms.uAlpha.value = l.alpha;
          program.uniforms.uGrain.value = l.grain;
          if (!running) draw();
        });

        dispose = () => {
          gsap.ticker.remove(render);
          gsap.killTweensOf(canvas);
          window.clearTimeout(sleep);
          io.disconnect();
          ro.disconnect();
          unTheme();
          document.removeEventListener("visibilitychange", sync);
          window.removeEventListener("scroll", wake);
          delete el.dataset.webgl;
          // The context stays for the next visit; only the canvas leaves
          canvas.remove();
        };
      });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(start);
      dispose();
    };
  }, [host]);

  return null;
}
