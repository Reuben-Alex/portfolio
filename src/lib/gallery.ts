/** Geometry and scroll mapping for the trace gallery: panels on a ring, turned by page scroll. */

/** Page scroll, in viewport heights, that advances the gallery by one panel. */
export const UNIT_VH = 55;

export function stepDeg(count: number): number {
  return 360 / count;
}

/** Ring radius as a multiple of panel width, leaving a small gap between neighbours. */
export function ringFactor(count: number): number {
  return 1.08 / (2 * Math.sin(Math.PI / count));
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Fractional index of the panel facing the viewer, from how far the page has scrolled into the track. */
export function progressForScroll(scrollY: number, trackTop: number, viewportHeight: number, count: number): number {
  const unit = (UNIT_VH / 100) * viewportHeight;
  return clamp((scrollY - trackTop) / unit, 0, count - 1);
}

export function scrollForIndex(index: number, trackTop: number, viewportHeight: number): number {
  return trackTop + index * (UNIT_VH / 100) * viewportHeight;
}

/** Height of the scroll track: one screen for the pinned stage, plus one unit per further panel. */
export function trackHeightVh(count: number): number {
  return 100 + (count - 1) * UNIT_VH;
}

export function indexForProgress(progress: number, count: number): number {
  return clamp(Math.round(progress), 0, count - 1);
}
