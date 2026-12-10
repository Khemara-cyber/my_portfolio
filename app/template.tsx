import { PageEnter } from "@/components/motion/PageEnter";

/** Remounts on every navigation: each new page fades in (see PageEnter). */
export default function Template({ children }: LayoutProps<"/">) {
  return <PageEnter>{children}</PageEnter>;
}
