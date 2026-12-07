"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-accent inline-flex items-center gap-2 text-sm print:hidden"
    >
      <Printer className="w-4 h-4" />
      <span>Print / Save PDF</span>
    </button>
  );
}
