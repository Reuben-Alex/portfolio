"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Span } from "@/data/trace";
import { dateRange } from "@/lib/trace";
import { useIsClient } from "@/lib/use-is-client";
import { SpanDetail } from "@/components/SpanDetail";

/**
 * The projects as a trace viewer: the spans listed on one side, the selected span opened
 * on the other. One click (or an arrow key) switches project; nothing depends on scrolling.
 * Without scripts every project is shown in full, one after another.
 */
export function ProjectViewer({ projects }: { projects: Span[] }) {
  const live = useIsClient();
  const [activeId, setActiveId] = useState(projects[0].id);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Links elsewhere on the page ("#span-re_entry") open that project here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="#span-"]');
      const id = link?.getAttribute("href")?.slice("#span-".length);
      if (!id || !projects.some((p) => p.id === id)) return;
      e.preventDefault();
      setActiveId(id);
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [projects]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const at = projects.findIndex((p) => p.id === activeId);
    const last = projects.length - 1;
    const next = {
      ArrowDown: at === last ? 0 : at + 1,
      ArrowRight: at === last ? 0 : at + 1,
      ArrowUp: at === 0 ? last : at - 1,
      ArrowLeft: at === 0 ? last : at - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActiveId(projects[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div ref={rootRef} className="grid scroll-mt-6 gap-6 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-10">
      {live && (
        <div
          role="tablist"
          aria-label="Projects"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:pb-0"
        >
          {projects.map((p, i) => {
            const selected = p.id === activeId;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls={`span-${p.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(p.id)}
                className={`group relative shrink-0 cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:py-4 lg:pl-5 ${
                  selected
                    ? "border-signal bg-raised lg:border-line"
                    : "border-line hover:bg-surface lg:border-line"
                }`}
              >
                <span
                  aria-hidden
                  className={`absolute inset-y-0 left-0 hidden w-0.5 lg:block ${selected ? "bg-signal" : "bg-transparent"}`}
                />
                <span className="flex items-baseline justify-between gap-4">
                  <span
                    className={`font-display text-xl uppercase leading-none transition-colors lg:text-2xl ${
                      selected ? "text-ink" : "text-mute group-hover:text-ink"
                    }`}
                  >
                    {p.title}
                  </span>
                  <span className="label hidden text-mute lg:inline">{dateRange(p)}</span>
                </span>
                <span className="mt-1.5 hidden text-sm leading-snug text-mute lg:block">{p.summary}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className={live ? "min-w-0" : "min-w-0 space-y-16 lg:col-span-2"}>
        {projects.map((p) => {
          const open = !live || p.id === activeId;
          return (
            <article
              key={p.id}
              id={`span-${p.id}`}
              role={live ? "tabpanel" : undefined}
              aria-labelledby={live ? `tab-${p.id}` : undefined}
              hidden={!open}
              className="scroll-mt-6"
            >
              {/* Closed panels render nothing, so a playing video stops when you move on. */}
              {open && <SpanDetail span={p} />}
              {!open && <span className="sr-only">{p.title}</span>}
            </article>
          );
        })}
      </div>
    </div>
  );
}
