import { ImageResponse } from "next/og";

/** The site mark: a sand "K" on navy with a coral dot, same drawing as app/icon.svg. */
export const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#0F1626"/><circle cx="48" cy="16" r="6" fill="#FF6B5B"/><path d="M22 16v32M22 33l16-17M27 28l13 20" fill="none" stroke="#E8DCC8" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** The mark as a PNG (home-screen icon). Full-bleed square: iOS rounds it. */
export function monogram(px: number) {
  const src = `data:image/svg+xml;base64,${Buffer.from(MARK_SVG.replace('rx="18"', 'rx="0"')).toString("base64")}`;
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} width={px} height={px} alt="" />
    ),
    { width: px, height: px },
  );
}
