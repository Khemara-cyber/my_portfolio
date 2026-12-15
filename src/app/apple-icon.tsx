import { monogram } from "@/lib/monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the black and red "K" mark. */
export default function AppleIcon() {
  return monogram(180);
}
