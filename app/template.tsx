import { PageEnter } from "@/components/motion/PageEnter";

export default function Template({ children }: LayoutProps<"/">) {
  return <PageEnter>{children}</PageEnter>;
}
