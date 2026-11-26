"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * The hero's backdrop: the trace drawn as flowing lines, one per span, that bend
 * away from the pointer. Purely decorative.
 */
export function FlowLines({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = Math.round(rect.width * dpr);
      height = canvas.height = Math.round(rect.height * dpr);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const lines = Math.max(8, Math.round(height / (14 * dpr)));
      const reach = 220 * dpr;
      ctx.strokeStyle = "#eceef1";
      ctx.lineWidth = dpr;
      for (let i = 0; i < lines; i++) {
        const base = ((i + 0.5) * height) / lines;
        const v = i / lines;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 10 * dpr) {
          const u = x / width;
          let y =
            base +
            Math.sin(u * 5 + v * 9 + time * 0.0003) * Math.cos(u * 2.3 - time * 0.0002 + v * 4) * 46 * dpr +
            Math.sin(u * 13 + v * 22 - time * 0.0004) * 9 * dpr;
          const dx = x - pointerX;
          const dy = y - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < reach) y += (dy / (dist || 1)) * (1 - dist / reach) ** 2 * 60 * dpr;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.globalAlpha = 0.04 + 0.14 * Math.abs(Math.sin(i * 0.37 + time * 0.0003));
        ctx.stroke();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = visible && !reduced ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) * dpr;
      pointerY = (e.clientY - rect.top) * dpr;
    };
    const onLeave = () => {
      pointerX = pointerY = -9999;
    };
    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });

    resize();
    start();
    observer.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
