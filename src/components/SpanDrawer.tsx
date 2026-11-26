"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Span } from "@/data/trace";
import { SpanDetail } from "@/components/SpanDetail";

/** A side sheet with one span's full detail. Closes on Escape, the scrim, or the button. */
export function SpanDrawer({ span, onClose }: { span: Span; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    // Everything behind the sheet is out of reach while it is open.
    const main = document.querySelector("main");
    main?.setAttribute("inert", "");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const scroll = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      main?.removeAttribute("inert");
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = scroll;
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={span.title}
        className="drawer relative flex h-full w-full max-w-2xl flex-col border-l border-line bg-surface"
      >
        <div className="label flex items-center justify-between border-b border-line px-5 py-3 text-mute">
          <span>span inspector</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="label cursor-pointer rounded-full border border-line px-3 py-1.5 text-ink transition-colors hover:bg-ink hover:text-char"
          >
            Close
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8">
          <SpanDetail span={span} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
