import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock("motion/react", async (original) => ({
  ...(await original<typeof import("motion/react")>()),
  useReducedMotion: () => reduced.value,
}));

import { Typewriter } from "@/components/Typewriter";

const phrases = ["Reuben Alex", "I build AI agents"];
const shown = (c: HTMLElement) => c.querySelector("[data-typed]")!.textContent;

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  reduced.value = false;
});

describe("Typewriter", () => {
  it("shows the first phrase in full before any script runs", () => {
    expect(renderToStaticMarkup(<Typewriter phrases={phrases} />)).toContain(phrases[0]);
  });

  it("deletes the phrase and types the next one", () => {
    const { container } = render(<Typewriter phrases={phrases} />);
    expect(shown(container)).toBe(phrases[0]);
    // Long enough to pause, delete and start typing; not long enough to finish and move on.
    act(() => void vi.advanceTimersByTime(3000));
    const partial = shown(container)!;
    expect(phrases[1].startsWith(partial)).toBe(true);
    expect(partial.length).toBeGreaterThan(0);
    act(() => void vi.advanceTimersByTime(700));
    expect(shown(container)).toBe(phrases[1]);
  });

  it("comes back round to the first phrase", () => {
    const { container } = render(<Typewriter phrases={phrases} />);
    const seen = new Set<string>();
    for (let i = 0; i < 200; i++) {
      act(() => void vi.advanceTimersByTime(100));
      seen.add(shown(container)!);
    }
    expect(seen.has(phrases[1])).toBe(true);
    expect([...seen].some((t) => t.length > 0 && t.length < 5)).toBe(true);
    expect(seen.has(phrases[0])).toBe(true);
  });

  it("stays still for visitors who prefer reduced motion", () => {
    reduced.value = true;
    const { container } = render(<Typewriter phrases={phrases} />);
    act(() => void vi.advanceTimersByTime(10000));
    expect(shown(container)).toBe(phrases[0]);
  });
});
