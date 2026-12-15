/**
 * Logo colours: each tool's real brand colour, adjusted only where it would
 * vanish on a theme. Black marks (Next.js, Vercel, GitHub) use their
 * official light version on dark; very light marks (React, Drizzle, Neon)
 * are deepened on the light theme so they stay visible.
 */
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/** Surfaces the logos sit on (--surface in globals.css). Keep in sync. */
const DARK = "#161616";
const LIGHT = "#fbfaf8";

/** The CSS colour for a logo, per theme (the theme sets color-scheme). */
export function logoColor(hex: string) {
  const dark = contrast(hex, DARK) < 1.6 ? "var(--text)" : hex;
  const light = contrast(hex, LIGHT) < 2.2 ? `color-mix(in oklab, ${hex} 62%, black)` : hex;
  return `light-dark(${light}, ${dark})`;
}
