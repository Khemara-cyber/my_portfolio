import { ImageResponse } from "next/og";

/** Site colours for the icons (same as the dark theme tokens). */
const BG = "#0e0e0c";
const ACCENT = "#ff5b1f";

/**
 * Loads just the glyphs "SC" of Instrument Serif (the display font) at build
 * time. If the font can't be fetched, the icon falls back to a plain serif.
 */
async function serifGlyphs(): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch("https://fonts.googleapis.com/css2?family=Instrument+Serif&text=SC")).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** "SC" monogram on the dark ground, with a thin accent rule under it. */
export async function monogram(px: number) {
  const font = await serifGlyphs();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: BG,
          color: "#ede8df",
          fontFamily: font ? "Instrument Serif" : "serif",
        }}
      >
        <div style={{ fontSize: px * 0.56, lineHeight: 1, letterSpacing: -px * 0.02 }}>SC</div>
        <div style={{ width: px * 0.36, height: Math.max(1, Math.round(px * 0.035)), background: ACCENT, marginTop: px * 0.06 }} />
      </div>
    ),
    {
      width: px,
      height: px,
      fonts: font ? [{ name: "Instrument Serif", data: font, style: "normal", weight: 400 }] : undefined,
    },
  );
}
