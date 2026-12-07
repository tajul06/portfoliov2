"use client";

import { useState } from "react";
import { FileText, ChevronUp, ChevronDown } from "lucide-react";

export default function ChatPreview() {
  const [isExcerptOpen, setIsExcerptOpen] = useState(true);

  return (
    <div className="w-full rounded-xl border border-border/80 bg-card/90 p-5 space-y-4 shadow-lg">
      {/* Top Document Bar */}
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-medium">Subject · Physics</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-foreground/90">
          <FileText className="w-3.5 h-3.5 text-muted-foreground" />
          <span>Physics_Ch4.pdf</span>
        </span>
      </div>

      {/* Question */}
      <div className="border-b border-border/60 pb-3.5">
        <h4 className="text-base sm:text-[17px] font-serif text-foreground leading-snug">
          Why does momentum stay conserved during an elastic collision?
        </h4>
      </div>

      {/* Answer */}
      <div className="space-y-3">
        <div className="text-xs font-serif text-muted-foreground">AI Sensei</div>

        <p className="text-sm text-foreground/95 leading-relaxed">
          In an isolated system with no net external force, the internal impulse exerted by object A
          on B is equal and opposite to B on A, so total linear momentum before and after impact
          remains constant.{" "}
          <button
            type="button"
            onClick={() => setIsExcerptOpen((prev) => !prev)}
            className="inline-flex items-center px-1.5 py-0.5 rounded bg-secondary/90 border border-border/80 font-mono text-[11px] text-muted-foreground hover:text-foreground hover:border-accent/60 transition-colors align-baseline cursor-pointer"
            aria-expanded={isExcerptOpen}
          >
            [1]
          </button>
        </p>

        {/* Citation Pill */}
        <div>
          <button
            type="button"
            onClick={() => setIsExcerptOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-accent/70 bg-accent/5 text-accent font-mono text-xs hover:bg-accent/10 transition-colors cursor-pointer"
            aria-expanded={isExcerptOpen}
          >
            <span>[1] Physics_Ch4.pdf · p. 94</span>
            {isExcerptOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Source Excerpt */}
        {isExcerptOpen && (
          <div className="rounded-lg border border-border/80 border-l-2 border-l-accent bg-background/60 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted-foreground">
              <span>Source Excerpt · Page 94</span>
              <span>Chapter 4: Conservation Laws</span>
            </div>
            <p className="text-xs sm:text-[13px] text-foreground/90 leading-relaxed">
              &ldquo;By Newton&apos;s third law, F₁₂ = −F₂₁ at every instant of contact. Integrating
              over the collision interval Δt yields Δp₁ + Δp₂ = 0, confirming that total momentum P =
              p₁ + p₂ is conserved whenever external impulse is zero.&rdquo;
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
