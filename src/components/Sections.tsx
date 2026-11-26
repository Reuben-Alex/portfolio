import { ProjectViewer } from "@/components/ProjectViewer";
import type { Eval, Span, profile as Profile } from "@/data/trace";
import { googleCloudIcon, iconFor } from "@/lib/icons";
import { barFor, dateRange, type FlatSpan, type Range } from "@/lib/trace";

const wrap = "mx-auto max-w-6xl";
const section = "border-t border-line px-5 py-20 sm:py-24";
const eyebrow = "text-xs uppercase tracking-[0.35em] text-mute";
const h2 = "mt-4 text-3xl font-semibold tracking-tight sm:text-4xl";
const chip = "label rounded border border-line px-2 py-0.5 text-mute";

/** A brand mark drawn in the text colour, so logos sit quietly beside the words. */
function Logo({ path, className }: { path: string; className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d={path} />
    </svg>
  );
}

/** What he does, specifically: the job, the engagements, and how each side project shows its work. */
export function About({ profile }: { profile: typeof Profile }) {
  return (
    <section id="about" className={section}>
      <div className={`${wrap} grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]`}>
        <div>
          <p className={eyebrow}>About</p>
          <h2 className={h2}>Forward-deployed, from discovery to production.</h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8">
            {profile.metrics.map((m) => (
              <div key={m.label}>
                <dt className="text-2xl font-semibold tracking-tight sm:text-3xl">{m.value}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-mute">{m.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="mb-5 text-lg leading-relaxed text-ink/85">
              {paragraph}
            </p>
          ))}
          <p className="mt-10 text-lg font-semibold">{profile.thesis}</p>
          <ul className="mt-4 border-t border-line">
            {profile.proofs.map((proof) => (
              <li key={proof.spanId} className="border-b border-line py-3 leading-relaxed text-ink/80">
                <a
                  href={`#span-${proof.spanId}`}
                  className="font-semibold text-ink underline decoration-signal underline-offset-4 transition-colors hover:text-signal"
                >
                  {proof.name}
                </a>{" "}
                {proof.text}.
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The five projects, opened one at a time. */
export function Projects({ projects }: { projects: Span[] }) {
  return (
    <section id="projects" className={`${section} bg-surface`}>
      <div className={wrap}>
        <p className={eyebrow}>Projects</p>
        <h2 className={h2}>Things I built on the side.</h2>
        <div className="mt-10">
          <ProjectViewer projects={projects} />
        </div>
      </div>
    </section>
  );
}

interface ExperienceProps {
  /** Roles, most recent first, each with its place in the tree. */
  roles: FlatSpan[];
  range: Range;
  now: Date;
}

/** Work history as text: each role with its dates, and client engagements as child spans. */
export function Experience({ roles, range, now }: ExperienceProps) {
  return (
    <section id="experience" className={section}>
      <div className={wrap}>
        <p className={eyebrow}>Experience</p>
        <h2 className={h2}>Where I have worked.</h2>
        <ol className="mt-10 border-t border-line">
          {roles.map((item) => {
            const { span } = item;
            const bar = barFor(item, range, now);
            return (
              <li
                key={span.id}
                className="grid gap-x-10 gap-y-3 border-b border-line py-8 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]"
              >
                <div>
                  <p className="label text-mute">{dateRange(span)}</p>
                  {/* Where this role sits on the whole timeline. */}
                  {bar && (
                    <div className="relative mt-3 hidden h-1 rounded-full bg-line lg:block" aria-hidden>
                      <span
                        className="absolute inset-y-0 rounded-full bg-signal"
                        style={{ left: `${bar.leftPct}%`, width: `${bar.widthPct}%` }}
                      />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold leading-tight">{span.title}</h3>
                  <p className="mt-1 text-signal">{span.summary}</p>
                  <p className="mt-3 max-w-3xl leading-relaxed text-ink/80">{span.description}</p>

                  {span.children && (
                    <ul className="mt-5 max-w-3xl border-l border-line">
                      {span.children.map((child) => (
                        <li key={child.id} className="relative py-3 pl-6">
                          <span className="absolute left-0 top-[1.45rem] h-px w-4 bg-line" aria-hidden />
                          <p className="font-mono text-xs text-mute">{child.id}</p>
                          <p className="mt-0.5 font-semibold">{child.summary}</p>
                          <p className="mt-1 text-sm leading-relaxed text-ink/70">{child.description}</p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {span.stack && (
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                      {span.stack.map((s) => (
                        <li key={s} className={chip}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Certifications({ evals }: { evals: Eval[] }) {
  return (
    <section id="certifications" className={`${section} bg-surface`}>
      <div className={wrap}>
        <p className={eyebrow}>Certifications</p>
        <h2 className={h2}>Verified on Credly.</h2>
        <ul className="mt-10 grid gap-x-12 border-t border-line sm:grid-cols-2">
          {evals.map((e) => {
            const body = (
              <>
                {e.badge ? (
                  // eslint-disable-next-line @next/next/no-img-element -- a small remote badge, lazy-loaded
                  <img src={e.badge} alt="" width={32} height={32} loading="lazy" className="h-8 w-8 shrink-0 rounded-full bg-white object-cover" />
                ) : (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line">
                    <Logo path={googleCloudIcon.path} className="h-4 w-4 text-mute" />
                  </span>
                )}
                <span className="min-w-0 flex-1 leading-snug">{e.name}</span>
                <span className="label hidden shrink-0 text-mute lg:inline">{e.issuer}</span>
                {e.href && (
                  <span aria-hidden className="text-mute">
                    ↗
                  </span>
                )}
              </>
            );
            return (
              <li key={e.name} className="border-b border-line">
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 py-3 transition-colors hover:text-signal"
                  >
                    {body}
                  </a>
                ) : (
                  <span className="flex items-center gap-3.5 py-3">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Stack({ stack }: { stack: { name: string; items: string[] }[] }) {
  return (
    <section id="stack" className={section}>
      <div className={wrap}>
        <p className={eyebrow}>Stack</p>
        <h2 className={h2}>What I build with.</h2>
        <dl className="mt-10 border-t border-line">
          {stack.map((group) => (
            <div
              key={group.name}
              className="grid gap-x-10 gap-y-2 border-b border-line py-5 sm:grid-cols-[14rem_1fr] sm:items-baseline"
            >
              <dt className="font-mono text-sm text-mute">{group.name}</dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1 text-lg leading-snug">
                {group.items.map((item, i) => {
                  const icon = iconFor(item);
                  return (
                    <span key={item} className="inline-flex items-center">
                      {icon && <Logo path={icon.path} className="mr-2 h-3.5 w-3.5 shrink-0 text-mute" />}
                      {item}
                      {i < group.items.length - 1 && <span className="ml-3 text-line">/</span>}
                    </span>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Contact({ profile }: { profile: typeof Profile }) {
  const links = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Devpost", profile.devpost],
  ] as const;
  return (
    <footer id="contact" className={`${section} bg-surface pb-10`}>
      <div className={`${wrap} text-center`}>
        <p className={eyebrow}>Contact</p>
        <h2 className={h2}>Get in touch.</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-mute">
          If you are hiring for agentic AI work, I would like to hear from you.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all rounded-full border border-ink px-6 py-3 font-mono transition-colors hover:bg-ink hover:text-char"
        >
          {profile.email}
        </a>
        <ul className="label mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-line pt-6 text-mute">
          {links.map(([name, href]) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                {name} ↗
              </a>
            </li>
          ))}
          <li>
            {profile.name} · {profile.location}
          </li>
        </ul>
      </div>
    </footer>
  );
}
