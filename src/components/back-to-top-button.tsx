"use client";

export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="text-sm text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 cursor-pointer"
      aria-label="Back to top"
    >
      Back to top ↑
    </button>
  );
}
