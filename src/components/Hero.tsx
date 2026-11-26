import type { profile as Profile } from "@/data/trace";

const NAV = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Certifications", "#certifications"],
  ["Stack", "#stack"],
] as const;

/** Ring diameters, as a share of the smaller viewport side. The last one runs off screen. */
const RINGS = [26, 39, 52, 65, 104];

const quiet = "text-mute transition-colors hover:text-ink";

/** The first screen: name, role, one line, and the way in. Nothing else competes with it. */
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

      <div className="relative flex flex-1 flex-col items-center justify-center px-5 pb-24 text-center">
        {/* Concentric rings centred on the name. */}
        <div data-rings aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(50%-3rem)]">
          {RINGS.map((size) => (
            <span
              key={size}
              className="absolute rounded-full border border-line"
              style={{ width: `${size}vmin`, height: `${size}vmin`, left: `${-size / 2}vmin`, top: `${-size / 2}vmin` }}
            />
          ))}
        </div>

        <p className="relative text-xs uppercase tracking-[0.45em] text-mute">{title}</p>
        <h1 className="relative mt-5 text-[clamp(2.75rem,6.5vw,5rem)] font-semibold leading-none tracking-tight">
          {profile.name}
        </h1>
        <p className="relative mt-5 max-w-xl text-lg text-mute">{profile.tagline}</p>
        <nav aria-label="Sections" className="label relative mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3">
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
