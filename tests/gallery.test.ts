import { describe, expect, it } from "vitest";
import {
  UNIT_VH,
  indexForProgress,
  progressForScroll,
  ringFactor,
  scrollForIndex,
  stepDeg,
  trackHeightVh,
} from "@/lib/gallery";

describe("ring geometry", () => {
  it("spaces panels evenly round the ring", () => {
    expect(stepDeg(14)).toBeCloseTo(360 / 14);
  });

  it("sets the radius so neighbouring panels do not overlap", () => {
    const n = 14;
    // The chord between neighbouring panel centres, in panel widths.
    const chord = 2 * ringFactor(n) * Math.sin(Math.PI / n);
    expect(chord).toBeGreaterThan(1);
    expect(chord).toBeLessThan(1.25);
  });
});

describe("scroll mapping", () => {
  const top = 1000;
  const vh = 800;
  const unit = (UNIT_VH / 100) * vh;

  it("turns scroll position into a fractional panel index", () => {
    expect(progressForScroll(top, top, vh, 14)).toBe(0);
    expect(progressForScroll(top + unit * 2.5, top, vh, 14)).toBeCloseTo(2.5);
  });

  it("clamps before the first and after the last panel", () => {
    expect(progressForScroll(0, top, vh, 14)).toBe(0);
    expect(progressForScroll(top + unit * 99, top, vh, 14)).toBe(13);
  });

  it("round-trips an index through scroll position", () => {
    for (const i of [0, 5, 13]) {
      expect(progressForScroll(scrollForIndex(i, top, vh), top, vh, 14)).toBeCloseTo(i);
    }
  });

  it("gives the track enough height to reach the last panel", () => {
    expect(trackHeightVh(14)).toBe(100 + 13 * UNIT_VH);
  });

  it("picks the nearest panel", () => {
    expect(indexForProgress(2.4, 14)).toBe(2);
    expect(indexForProgress(2.6, 14)).toBe(3);
    expect(indexForProgress(99, 14)).toBe(13);
    expect(indexForProgress(-3, 14)).toBe(0);
  });
});
