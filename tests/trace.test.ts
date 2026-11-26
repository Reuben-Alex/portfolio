import { describe, expect, it } from "vitest";
import { career, type Span } from "@/data/trace";
import {
  MIN_BAR_PCT,
  axisRange,
  barFor,
  flatten,
  formatMonth,
} from "@/lib/trace";

const d = (s: string) => new Date(`${s}T00:00:00Z`);
const now = d("2026-11-16");

const tree: Span = {
  id: "root",
  title: "Root",
  kind: "group",
  children: [
    {
      id: "job",
      title: "Job",
      kind: "role",
      start: "2020-01-01",
      end: "2021-01-01",
      children: [{ id: "gig", title: "Gig", kind: "engagement" }],
    },
    { id: "proj", title: "Proj", kind: "project", start: "2021-06-01", end: "2021-06-02" },
  ],
};

describe("flatten and count", () => {
  it("flattens depth-first with depth and parent", () => {
    const flat = flatten(tree);
    expect(flat.map((f) => [f.span.id, f.depth, f.parent?.id ?? null])).toEqual([
      ["root", 0, null],
      ["job", 1, "root"],
      ["gig", 2, "job"],
      ["proj", 1, "root"],
    ]);
  });
});

describe("axis", () => {
  it("runs from January of the earliest year to the month after now", () => {
    const range = axisRange(career, now);
    expect(range.start.toISOString().slice(0, 10)).toBe("2023-01-01");
    expect(range.end.toISOString().slice(0, 10)).toBe("2026-12-01");
  });
});

describe("barFor", () => {
  const range = { start: d("2020-01-01"), end: d("2022-01-01") };
  const flat = flatten(tree);
  const item = (id: string) => flat.find((f) => f.span.id === id)!;

  it("maps a dated span onto the range", () => {
    const bar = barFor(item("job"), range, now)!;
    expect(bar.leftPct).toBe(0);
    expect(Math.abs(bar.widthPct - 50)).toBeLessThan(1);
    expect(bar.dashed).toBe(false);
  });

  it("gives very short spans the minimum width", () => {
    const bar = barFor(item("proj"), range, now)!;
    expect(bar.widthPct).toBe(MIN_BAR_PCT);
    expect(bar.dashed).toBe(false);
  });

  it("draws an engagement as a dashed copy of its parent's bar", () => {
    const parent = barFor(item("job"), range, now)!;
    expect(barFor(item("gig"), range, now)).toEqual({ ...parent, dashed: true });
  });

  it("gives groups no bar", () => {
    expect(barFor(item("root"), range, now)).toBeNull();
  });

  it("still fits when the site is built months later", () => {
    const later = d("2027-08-10");
    const laterRange = axisRange(career, later);
    const role = flatten(career).find((f) => f.span.id === "associate_engineer")!;
    const bar = barFor(role, laterRange, later)!;
    expect(bar.leftPct + bar.widthPct).toBeGreaterThan(97);
    expect(bar.leftPct + bar.widthPct).toBeLessThanOrEqual(100);
  });
});

describe("formatMonth", () => {
  it("names the month and year in UTC", () => {
    expect(formatMonth(d("2026-06-08"))).toBe("Jun 2026");
    expect(formatMonth(d("2025-01-01"))).toBe("Jan 2025");
    expect(formatMonth(d("2024-09-01"))).toBe("Sep 2024");
  });
});
