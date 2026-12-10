import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/** Shared look for generated social images (1200×630). Uses Geist, built in. */
export const OG_SIZE = { width: 1200, height: 630 };

const C = { bg: "#0E0E0C", line: "#2A2A26", text: "#EDE8DF", muted: "#8C877D", accent: "#FF5B1F" };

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
          background: C.bg,
          color: C.text,
          padding: "64px 72px",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, letterSpacing: 3, color: C.muted }}>
          <div style={{ width: 12, height: 12, background: C.accent, transform: "rotate(45deg)" }} />
          {kicker.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: title.length > 14 ? 104 : 136, lineHeight: 0.95, letterSpacing: -4 }}>{title}</div>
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
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
