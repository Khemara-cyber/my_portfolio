/**
 * Placeholders are written "[TODO: …]". Prominent spots (hero, footer,
 * featured project) hide a field until it's real instead of printing the
 * placeholder; TODO.md lists everything that's still missing.
 */
export function isTodo(value: string | null | undefined): boolean {
  return !value || value.trim().startsWith("[TODO");
}

/** The value, or null while it's still a placeholder. */
export function filled(value: string | null | undefined): string | null {
  return isTodo(value) ? null : (value as string);
}
