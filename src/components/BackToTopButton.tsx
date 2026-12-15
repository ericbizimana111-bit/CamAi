"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#38A9E8] text-xs font-medium text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70C9F5]"
    >
      Back to Top
      <ArrowUp className="w-3.5 h-3.5" />
    </button>
  );
}
