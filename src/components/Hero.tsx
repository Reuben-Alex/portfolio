import { Typewriter } from "@/components/Typewriter";
import type { profile as Profile } from "@/data/trace";

const NAV = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Certifications", "#certifications"],
  ["Stack", "#stack"],
] as const;

/** Ring diameters in pixels. These ripple outward; the accent ring between them only breathes. */
const RIPPLES = [200, 300, 500, 800];

const quiet = "text-mute transition-colors hover:text-ink";
const centred = (size: string) => ({ width: size, height: size, left: `calc(${size} / -2)`, top: `calc(${size} / -2)` });

/** The first screen: portrait, role, a line that types itself, and the way in. */
export function Hero({ profile }: { profile: typeof Profile }) {
  const [title] = profile.role.split(" at ");
  return (
    <header className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="label relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-6">
        <div className="flex gap-5">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={quiet}>
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={quiet}>
            LinkedIn
          </a>
          <a href={profile.devpost} target="_blank" rel="noopener noreferrer" className={quiet}>
            Devpost
          </a>
        </div>
        <a href={`mailto:${profile.email}`} className={quiet}>
          Get in touch
        </a>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center px-5 pb-20 text-center">
        {/* Rings centred on the portrait, rippling outward like a signal. */}
        <div data-rings aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(50%-5.5rem)]">
          {RIPPLES.map((size) => (
            <span
              key={size}
              className="absolute animate-ping rounded-full border border-mute opacity-30 motion-reduce:animate-none"
              style={centred(`${size}px`)}
            />
          ))}
          <span
            className="absolute animate-pulse rounded-full border border-signal opacity-20 motion-reduce:animate-none"
            style={centred("min(650px, 130vw)")}
          />
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- a small local file, already sized */}
        <img
          src="/portrait.jpg"
          alt={profile.name}
          width={128}
          height={128}
          className="relative h-32 w-32 rounded-full object-cover grayscale transition duration-500 hover:grayscale-0"
        />
        <p className="relative mt-7 text-xs uppercase tracking-[0.45em] text-mute">{title}</p>
        <h1
          aria-label={profile.name}
          className="relative mt-4 min-h-[2.2em] sm:min-h-[1.1em] text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.1] tracking-tight"
        >
          <Typewriter phrases={profile.intro} />
        </h1>
        <p className="relative mt-4 max-w-xl text-lg text-mute">{profile.tagline}</p>
        <nav aria-label="Sections" className="label relative mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3">
          {NAV.map(([name, href]) => (
            <a key={href} href={href} className={quiet}>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
