"use client";

/** SplitText, loaded on demand by <RevealText> (not in the shared bundle). */
import { SplitText } from "gsap/SplitText";
import { gsap } from "@/lib/gsap";

gsap.registerPlugin(SplitText);

export { SplitText };
