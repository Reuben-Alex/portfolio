"use client";

import { useEffect, useState } from "react";

// Preview only (NEXT_PUBLIC_PREVIEW=1): try accent colours before one is chosen.
const ACCENTS = [
  ["Blue", "#5b8cff"],
  ["Violet", "#a58bff"],
  ["Teal", "#3ecfb2"],
  ["Green", "#7bd88f"],
  ["Gold", "#e3b341"],
  ["Rose", "#ff6b8a"],
  ["Red", "#ff5a4d"],
  ["None", "#eceef1"],
] as const;

const KEY = "preview-accent";

export function AccentPicker() {
  const [current, setCurrent] = useState<string>(ACCENTS[0][1]);

  function apply(value: string) {
    document.documentElement.style.setProperty("--color-signal", value);
    setCurrent(value);
    try {
      localStorage.setItem(KEY, value);
    } catch {}
  }

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved) requestAnimationFrame(() => apply(saved));
  }, []);

  return (
    <div className="label fixed bottom-3 right-3 z-40 flex items-center gap-2 rounded-full border border-line bg-surface/95 px-3 py-2 text-mute backdrop-blur">
      <span>accent</span>
      {ACCENTS.map(([name, value]) => (
        <button
          key={value}
          type="button"
          title={name}
          aria-label={`${name} accent`}
          aria-pressed={current === value}
          onClick={() => apply(value)}
          className="h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110"
          style={{ background: value, borderColor: current === value ? "#fff" : "transparent" }}
        />
      ))}
    </div>
  );
}
