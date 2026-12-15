import type { Metadata } from "next";
import { cv } from "@/content/cv";
import { CvSheet } from "@/features/resume/cv-sheet";

export const metadata: Metadata = {
  title: { absolute: `${cv.name} – CV` },
  description: `CV of ${cv.name}, ${cv.title}.`,
  robots: { index: false, follow: false },
};

export default function CvPage() {
  return <CvSheet />;
}
