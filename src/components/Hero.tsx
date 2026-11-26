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
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Results", "#results"],
  ["Stack", "#stack"],
  ["Contact", "#contact"],
] as const;

/** The opening screen: the name at full width over the trace drawn as quiet flowing lines. */
export function Hero({ profile, spanCount, duration, firstYear, lastYear }: Props) {
  return (
    <header className="flex min-h-[86svh] flex-col">
      <div className="label flex items-center justify-between gap-4 border-b border-line px-4 py-3 text-mute sm:px-6">
        <span className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-signal" aria-hidden />
          <span className="truncate">trace / reuben-alex / career</span>
          <span className="hidden sm:inline">— status ok</span>
        </span>
        <nav aria-label="Sections" className="flex gap-4 sm:gap-6">
          {NAV.map(([name, href]) => (
            <a key={href} href={href} className="hidden transition-colors hover:text-ink sm:inline">
              {name}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ink sm:hidden">
            Email ↗
          </a>
        </nav>
      </div>

      <div className="relative min-h-[18svh] flex-1">
        <FlowLines className="absolute inset-0 h-full w-full" />
      </div>

      <div className="label flex justify-between gap-4 border-y border-line px-4 py-1.5 text-mute sm:px-6">
        <span>{spanCount} spans recorded</span>
        <span className="hidden sm:inline">
          {firstYear} ——————— {lastYear}
        </span>
        <span>{duration}</span>
      </div>

      <h1 className="hero-name" aria-label={profile.name}>
        {profile.name.split(" ").map((word, w) => (
          <span key={word} aria-hidden className={w > 0 ? "sm:ml-[0.22em]" : undefined}>
            {word}
          </span>
        ))}
      </h1>

      <div className="grid gap-4 border-t border-line px-4 pb-6 pt-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end sm:px-6">
        <p className="max-w-[22ch] text-xl font-medium leading-[1.12] sm:text-[clamp(1.2rem,1.8vw,1.8rem)]">
          {profile.tagline}
        </p>
        <a href="#projects" className="label hidden text-mute transition-colors hover:text-ink sm:block">
          ↓ see the projects
        </a>
        <p className="text-xl font-medium leading-[1.12] text-mute sm:max-w-[22ch] sm:justify-self-end sm:text-right sm:text-[clamp(1.2rem,1.8vw,1.8rem)]">
          {profile.role}. {profile.location}.
        </p>
      </div>
    </header>
  );
}

/** The headline results, stated once and left still. */
export function Metrics({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px border-y border-line bg-line lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="bg-bg px-4 py-6 sm:px-6">
          <dt className="font-display text-[clamp(2rem,4.2vw,4.2rem)] leading-none">{item.value}</dt>
          <dd className="mt-2 max-w-[28ch] text-sm text-mute sm:text-base">{item.label}</dd>
        </div>
      ))}
    </dl>
  );
}
