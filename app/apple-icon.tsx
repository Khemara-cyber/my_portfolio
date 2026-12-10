import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the ornament diamond on the site's dark ground. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0E0E0C" }}>
        <div style={{ width: 88, height: 88, border: "7px solid #FF5B1F", transform: "rotate(45deg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 34, height: 34, background: "#FF5B1F" }} />
        </div>
      </div>
    ),
    size,
  );
}
