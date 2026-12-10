export function SkipLink() {
  return (
    <a
      href="#content"
      className="text-label fixed top-4 left-4 z-(--z-overlay) -translate-y-24 rounded-xs bg-accent px-4 py-3 text-on-accent transition-transform duration-200 focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
