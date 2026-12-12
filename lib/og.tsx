import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/** Shared look for generated social images (1200×630): navy, a sand pill and a gold dot. Uses the built-in font. */
export const OG_SIZE = { width: 1200, height: 630 };

const C = { bg: "#080B13", line: "#222838", text: "#EDE3D1", muted: "#A3A9B8", accent: "#D4B483", sand: "#E8DCC8", navy: "#0F1626" };

export function ogImage({ kicker, title, subtitle, footer }: { kicker: string; title: string; subtitle: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: `radial-gradient(circle at 85% 20%, rgba(212,180,131,0.16), transparent 45%), ${C.bg}`,
          color: C.text,
          padding: "64px 72px",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 24px",
              background: C.sand,
              color: C.navy,
              fontSize: 24,
              fontWeight: 600,
              borderRadius: 999,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, background: C.accent }} />
            {kicker}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: title.length > 14 ? 112 : 148, lineHeight: 0.9, letterSpacing: -5, fontWeight: 800, textTransform: "uppercase" }}>{title}</div>
          <div style={{ fontSize: 34, color: C.muted, maxWidth: 900, lineHeight: 1.3 }}>{subtitle}</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${C.line}`,
            paddingTop: 24,
            fontSize: 22,
            letterSpacing: 2,
            color: C.muted,
          }}
        >
          <span>{footer.toUpperCase()}</span>
          <span style={{ color: C.accent }}>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
