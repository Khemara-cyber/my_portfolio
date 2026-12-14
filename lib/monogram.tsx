import { ImageResponse } from "next/og";

/** The site mark: a cream "K" on black with a red rim and dot, same drawing as app/icon.svg. */
export const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0A0A0A"/><rect x="1" y="1" width="62" height="62" rx="15" fill="none" stroke="#B3161E" stroke-opacity=".55" stroke-width="2"/><circle cx="47" cy="17" r="6" fill="#E0302F"/><path d="M22 16v32M22 33l16-17M27 28l13 20" fill="none" stroke="#F2E6D6" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** The mark as a PNG (home-screen icon). Full-bleed square: iOS rounds it. */
export function monogram(px: number) {
  const src = `data:image/svg+xml;base64,${Buffer.from(MARK_SVG.replace('rx="16"', 'rx="0"').replace(/<rect x="1"[^>]*\/>/, "")).toString("base64")}`;
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} width={px} height={px} alt="" />
    ),
    { width: px, height: px },
  );
}
