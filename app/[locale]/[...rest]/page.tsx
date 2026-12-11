import { notFound } from "next/navigation";

/**
 * Any unknown path under /en or /km shows the localized 404. This segment
 * never renders a page of its own (it always calls notFound), so there is
 * no instant UI to validate for it.
 */
export const instant = false;

export default function CatchAll() {
  notFound();
}
