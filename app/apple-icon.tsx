import { monogram } from "@/lib/monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the purple "K" mark. */
export default function AppleIcon() {
  return monogram(180);
}
