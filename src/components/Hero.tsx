import { FlowLines } from "@/components/FlowLines";
import type { profile as Profile } from "@/data/trace";

interface Props {
  profile: typeof Profile;
  spanCount: number;
  duration: string;
  firstYear: number;
  lastYear: number;
}

const NAV = [
  ["Trace", "#trace"],
  ["Results", "#results"],
  ["Stack", "#stack"],
  ["Archive", "#archive"],
  ["Contact", "#contact"],
] as const;

/** The opening screen: the name at full width over the trace drawn as flowing lines. */
export function Hero({ profile, spanCount, duration, firstYear, lastYear }: Props) {
  return (
    <header className="flex min-h-[100svh] flex-col bg-signal text-char">
      <div className="label flex items-center justify-between gap-4 border-b border-char px-4 py-3 sm:px-5">
        <span className="flex min-w-0 items-center gap-2">
          <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-char" aria-hidden />
          <span className="truncate">trace / reuben-alex / career</span>
          <span className="hidden sm:inline">— status ok</span>
        </span>
        <nav aria-label="Sections" className="flex gap-4 sm:gap-6">
          {NAV.map(([name, href]) => (
            <a key={href} href={href} className="hidden underline-offset-4 hover:underline sm:inline">
              {name}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:underline sm:hidden">
            Email ↗
          </a>
        </nav>
      </div>

      <div className="relative min-h-[18svh] flex-1">
        <FlowLines className="absolute inset-0 h-full w-full cursor-crosshair" />
      </div>

      <div className="label flex justify-between gap-4 border-y border-char px-4 py-1.5 sm:px-5">
        <span>◆ {spanCount} spans recorded</span>
        <span className="hidden sm:inline">
          {firstYear} ——————— {lastYear}
        </span>
        <span>{duration} ◆</span>
      </div>

      <h1 className="hero-name" aria-label={profile.name}>
        {profile.name.split(" ").map((word, w) => (
          <span key={word} aria-hidden className={w > 0 ? "sm:ml-[0.22em]" : undefined}>
            {[...word].map((letter, i) => (
              <span key={i}>{letter}</span>
            ))}
          </span>
        ))}
      </h1>

      <div className="grid gap-4 border-t border-char px-4 pb-5 pt-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end sm:px-5">
        <p className="max-w-[22ch] text-xl font-medium leading-[1.1] sm:text-[clamp(1.2rem,1.9vw,1.9rem)]">
          {profile.tagline}
        </p>
        <a href="#trace" className="label hidden underline-offset-4 hover:underline sm:block">
          ↓ walk the trace
        </a>
        <p className="text-xl font-medium leading-[1.1] sm:max-w-[22ch] sm:justify-self-end sm:text-right sm:text-[clamp(1.2rem,1.9vw,1.9rem)]">
          {profile.role}. {profile.location}.
        </p>
      </div>
    </header>
  );
}

/** A band of results that scrolls past under the hero. */
export function Ticker({ items }: { items: string[] }) {
  const run = (hidden: boolean) => (
    <span aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item}>
          <span className="mx-[0.6em]">{item}</span>
          <span className="opacity-40">◆</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="overflow-hidden bg-bg py-3 font-display text-[clamp(1.6rem,3.4vw,3.4rem)] uppercase leading-none text-signal">
      <div className="ticker-track">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
