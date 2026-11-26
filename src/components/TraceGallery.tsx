"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useInView, useReducedMotion } from "motion/react";
import type { Span } from "@/data/trace";
import {
  UNIT_VH,
  indexForProgress,
  progressForScroll,
  ringFactor,
  scrollForIndex,
  stepDeg,
  trackHeightVh,
} from "@/lib/gallery";
import { KIND_LABEL, axisRange, axisYears, barFor, dateRange, flatten, parseDay, pctOf } from "@/lib/trace";
import { useIsClient } from "@/lib/use-is-client";
import { SpanDetail } from "@/components/SpanDetail";
import { SpanDrawer } from "@/components/SpanDrawer";
import { SpanPanel } from "@/components/SpanPanel";

interface Props {
  root: Span;
  /** Build day, "YYYY-MM-DD". The time axis ends at this month. */
  nowISO: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Where the scroll track starts, in page coordinates. */
const topOf = (el: HTMLElement | null) => (el?.getBoundingClientRect().top ?? 0) + window.scrollY;

/**
 * The trace as a gallery. Every span is a screen on a ring; scrolling the page turns the
 * ring one span at a time, and the waterfall along the bottom shows where you are in the
 * trace and jumps to any span. Without scripts, or with reduced motion, the same spans
 * are laid out as plain cards.
 */
export function TraceGallery({ root, nowISO }: Props) {
  const now = useMemo(() => parseDay(nowISO), [nowISO]);
  const flat = useMemo(() => flatten(root), [root]);
  const items = useMemo(() => flat.filter((f) => f.span.kind !== "group"), [flat]);
  const range = useMemo(() => axisRange(root, now), [root, now]);
  const years = useMemo(() => axisYears(range), [range]);
  const paths = useMemo(() => {
    const map = new Map<string, string[]>();
    const walk = (span: Span, trail: string[]) => {
      map.set(span.id, trail);
      for (const child of span.children ?? []) walk(child, [...trail, span.id]);
    };
    walk(root, []);
    return map;
  }, [root]);
  const count = items.length;
  const step = stepDeg(count);

  const isClient = useIsClient();
  const reduced = Boolean(useReducedMotion()) && isClient;
  const live = isClient && !reduced;

  const trackRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const target = useRef(0);
  const angle = useRef(0);
  const dragged = useRef(false);
  const [active, setActive] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const onScreen = useInView(trackRef);

  const goTo = useCallback(
    (index: number) => {
      const i = Math.min(count - 1, Math.max(0, index));
      window.scrollTo({ top: scrollForIndex(i, topOf(trackRef.current), window.innerHeight), behavior: "smooth" });
    },
    [count],
  );

  // Page scroll is the single source of truth for which span faces the viewer.
  useEffect(() => {
    if (!live) return;
    let settle = 0;
    const read = () => {
      target.current = progressForScroll(window.scrollY, topOf(trackRef.current), window.innerHeight, count);
      setActive(indexForProgress(target.current, count));
      window.clearTimeout(settle);
      // Once scrolling stops, square the ring up on the nearest span.
      settle = window.setTimeout(() => {
        target.current = Math.round(target.current);
      }, 180);
    };
    const first = requestAnimationFrame(read);
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      cancelAnimationFrame(first);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [live, count]);

  // Ease the ring towards the target while the gallery is on screen.
  useEffect(() => {
    if (!live || !onScreen) return;
    let frame = 0;
    const tick = () => {
      angle.current += (target.current - angle.current) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(-2deg) rotateY(${-angle.current * step}deg)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [live, onScreen, step]);

  // Links elsewhere on the page ("#span-clintrace") turn the ring to that span.
  useEffect(() => {
    if (!live) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="#span-"]');
      if (!link) return;
      const index = items.findIndex((f) => `#span-${f.span.id}` === link.getAttribute("href"));
      if (index === -1) return;
      e.preventDefault();
      goTo(index);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [live, items, goTo]);

  const closeDrawer = useCallback(() => setOpenId(null), []);

  // When the sheet closes, hand focus back to the panel it was opened from.
  const lastOpen = useRef<string | null>(null);
  useEffect(() => {
    if (openId) {
      lastOpen.current = openId;
    } else if (lastOpen.current) {
      const index = items.findIndex((f) => f.span.id === lastOpen.current);
      lastOpen.current = null;
      panelRefs.current[index]?.focus({ preventScroll: true });
    }
  }, [openId, items]);

  if (!live) {
    return (
      <section id="trace" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="label text-mute">
          <span className="text-signal">#</span> the trace · {count} spans
        </h2>
        <div className="mt-6 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {items.map(({ span }) => (
            <article key={span.id} id={`span-${span.id}`} data-span={span.id}>
              <SpanPanel span={span} className="card-panel" />
              <p className="label mt-4 normal-case text-mute">{paths.get(span.id)!.join(" / ")} /</p>
              <div className="mt-1">
                <SpanDetail span={span} />
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  const current = items[active];
  const open = items.find((f) => f.span.id === openId)?.span;

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") goTo(active + 1);
    else if (e.key === "ArrowLeft") goTo(active - 1);
    else return;
    e.preventDefault();
  }

  // Dragging sideways scrolls the page, which turns the ring.
  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    const startX = e.clientX;
    const startScroll = window.scrollY;
    const perPixel = ((UNIT_VH / 100) * window.innerHeight) / (window.innerWidth * 0.42);
    dragged.current = false;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 6) dragged.current = true;
      if (dragged.current) window.scrollTo(0, startScroll - dx * perPixel);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  function onPanelClick(index: number) {
    if (dragged.current) return;
    if (index === active) setOpenId(items[index].span.id);
    else goTo(index);
  }

  return (
    <section
      id="trace"
      ref={trackRef}
      aria-label="The trace"
      style={{ height: `${trackHeightVh(count)}svh` }}
    >
      <div
        className="stage select-none"
        style={{ "--k": ringFactor(count), "--step": `${step}deg` } as CSSProperties}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
      >
        <div className="floor" aria-hidden />

        <div className="label absolute inset-x-0 top-0 z-20 flex justify-between gap-4 px-4 py-4 text-mute sm:px-6">
          <span>
            <span className="text-signal">#</span> the trace · {count} spans
          </span>
          <span className="hidden md:inline">scroll · drag · ← → · click a screen to inspect</span>
        </div>

        <div
          role="group"
          aria-label="Span inspector"
          className="label absolute left-6 top-14 z-20 hidden grid-cols-[5ch_1fr] gap-x-4 gap-y-1 normal-case text-mute md:grid"
        >
          <span>span</span>
          <span className="text-ink">
            {pad(active + 1)} / {pad(count)}
          </span>
          <span>id</span>
          <span className="text-signal">{current.span.id}</span>
          <span>path</span>
          <span>{paths.get(current.span.id)!.join(" / ")}</span>
          <span>kind</span>
          <span>{KIND_LABEL[current.span.kind]}</span>
          <span>when</span>
          <span>{dateRange(current.span) ?? "undated, within its parent span"}</span>
          <span>status</span>
          <span className="text-ink">● ok</span>
        </div>

        <div ref={ringRef} className="ring">
          {items.map(({ span, depth }, i) => (
            <div
              key={span.id}
              className="slot"
              data-dist={Math.min(Math.abs(i - active), 4)}
              style={{ "--i": i, "--drop": `${(depth - 2) * 22}px` } as CSSProperties}
            >
              <button
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                type="button"
                data-panel={span.id}
                aria-label={`${span.title}: ${span.summary}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => onPanelClick(i)}
                className="block h-full w-full cursor-pointer rounded-[14px]"
              >
                <SpanPanel span={span} />
              </button>
              <span className="rail" aria-hidden />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-bg via-bg/85 to-transparent px-4 pb-4 pt-24 sm:px-6">
          <p className="label text-signal">{KIND_LABEL[current.span.kind]}</p>
          <h2 className="font-display text-[clamp(2rem,5vw,5.2rem)] uppercase leading-[0.94]">
            {current.span.title}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="max-w-[52ch] text-base font-medium text-ink/80 sm:text-lg">
              {current.span.summary}
            </p>
            <button
              type="button"
              onClick={() => setOpenId(current.span.id)}
              className="label pointer-events-auto cursor-pointer rounded-full border border-signal px-4 py-2 text-signal transition-colors hover:bg-signal hover:text-char"
            >
              inspect span <span aria-hidden>↵</span>
            </button>
          </div>

          <nav
            aria-label="Span waterfall"
            className="waterfall pointer-events-auto mt-5"
            style={{ "--rows": count } as CSSProperties}
          >
            {years.map((year) => (
              <span
                key={year}
                aria-hidden
                className="label absolute inset-y-0 border-l border-line pl-1 text-[9px] text-mute"
                style={{ left: `${pctOf(new Date(Date.UTC(year, 0, 1)), range)}%` }}
              >
                <span className="absolute bottom-0">{year}</span>
              </span>
            ))}
            {items.map((item, i) => {
              const bar = barFor(item, range, now)!;
              return (
                <button
                  key={item.span.id}
                  type="button"
                  aria-label={`${item.span.id}: ${item.span.summary}`}
                  title={item.span.id}
                  aria-current={i === active ? "true" : undefined}
                  data-dashed={bar.dashed}
                  onClick={() => goTo(i)}
                  style={{
                    left: `${bar.leftPct}%`,
                    width: `${bar.widthPct}%`,
                    top: `calc(${i} * var(--row))`,
                  }}
                />
              );
            })}
          </nav>
        </div>
      </div>

      {open && <SpanDrawer span={open} onClose={closeDrawer} />}
    </section>
  );
}
