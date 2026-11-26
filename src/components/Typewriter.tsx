"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const HOLD_MS = 1600;
const TYPE_MS = 75;
const DELETE_MS = 35;

/**
 * Types each phrase, holds it, deletes it and moves to the next, forever. The first
 * phrase is rendered in full on the server, so the line reads correctly before scripts
 * run and for visitors who prefer reduced motion.
 */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState(phrases[0]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let phrase = 0;
    let length = phrases[0].length;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      if (!deleting && length === phrases[phrase].length) {
        deleting = true;
        timer = window.setTimeout(tick, HOLD_MS);
        return;
      }
      if (deleting && length === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
      }
      length += deleting ? -1 : 1;
      setText(phrases[phrase].slice(0, length));
      timer = window.setTimeout(tick, deleting ? DELETE_MS : TYPE_MS);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [phrases, reduced]);

  return (
    <>
      <span data-typed>{text}</span>
      <span aria-hidden className="caret ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.08em] bg-signal" />
    </>
  );
}
