import type { Eval, Result, profile as Profile } from "@/data/trace";

const VERDICT: Record<Result["verdict"], { mark: string; className: string }> = {
  pass: { mark: "PASS", className: "bg-ink text-char" },
  mixed: { mark: "PART", className: "border border-mute text-ink" },
  miss: { mark: "MISS", className: "border border-signal text-signal" },
};

const wrap = "mx-auto max-w-[100rem]";
const eyebrow = "label text-mute";
const h2 = "mt-4 font-display text-[clamp(2.4rem,6vw,6rem)] uppercase leading-[0.92]";

/** The side-project thesis, with each kind of proof linking to the span that supplies it. */
export function ShowWork({ profile }: { profile: typeof Profile }) {
  const { proofs } = profile;
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className={wrap}>
        <p className={eyebrow}>
          <span className="text-signal">#</span> thesis
        </p>
        <p className={h2}>{profile.thesis}</p>
        <p className="mt-8 max-w-5xl text-[clamp(1.25rem,2.4vw,2.2rem)] font-medium leading-[1.2] text-mute">
          Through{" "}
          {proofs.map((proof, i) => (
            <span key={proof.text}>
              <a
                href={`#span-${proof.spanId}`}
                className="text-ink underline decoration-signal decoration-2 underline-offset-[0.18em] transition-colors hover:text-signal"
              >
                {proof.text}
              </a>
              {i < proofs.length - 2 ? ", " : i === proofs.length - 2 ? ", or " : "."}
            </span>
          ))}
        </p>
        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-ink/80">{profile.about}</p>
      </div>
    </section>
  );
}

/** Outcomes as the projects report them, misses included, then the certifications. */
export function Results({ results, evals }: { results: Result[]; evals: Eval[] }) {
  return (
    <section id="results" className="border-y border-line bg-surface px-4 py-20 sm:px-6 sm:py-28">
      <div className={wrap}>
        <p className={eyebrow}>
          <span className="text-signal">#</span> results
        </p>
        <h2 className={h2}>Misses included.</h2>
        <p className="mt-5 max-w-2xl text-lg leading-snug text-mute">
          Every project here reports how it did, in its own README. When something did not work,
          that is in the table too.
        </p>

        <ul className="mt-12 border-t border-line">
          {results.map((r) => (
            <li key={r.name} className="border-b border-line">
              <a
                href={`#span-${r.spanId}`}
                className="grid gap-x-6 gap-y-1 py-4 transition-colors hover:bg-raised sm:grid-cols-[5.5rem_minmax(0,17rem)_1fr_auto] sm:items-baseline sm:px-3"
              >
                <span className={`label w-fit rounded px-2 py-0.5 ${VERDICT[r.verdict].className}`}>
                  {VERDICT[r.verdict].mark}
                </span>
                <span className="text-xl font-semibold leading-tight">{r.name}</span>
                <span className="leading-snug text-ink/80">{r.claim}</span>
                <span className="label text-mute">{r.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className={`${eyebrow} mt-20`}>
          <span className="text-signal">#</span> evals · {evals.length} of {evals.length} passing
        </h3>
        <ul className="mt-4 grid gap-x-10 border-t border-line sm:grid-cols-2">
          {evals.map((e) => {
            const body = (
              <>
                <span className="label rounded border border-line px-2 py-0.5 text-signal">PASS</span>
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
                    className="flex items-center gap-3 py-3 transition-colors hover:text-signal"
                  >
                    {body}
                  </a>
                ) : (
                  <span className="flex items-center gap-3 py-3">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** What the work is built with, laid out like a span's attributes. */
export function Stack({ stack }: { stack: { name: string; items: string[] }[] }) {
  return (
    <section id="stack" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className={wrap}>
        <p className={eyebrow}>
          <span className="text-signal">#</span> attributes
        </p>
        <h2 className={h2}>Built with.</h2>
        <dl className="mt-12 border-t border-line">
          {stack.map((group) => (
            <div
              key={group.name}
              className="grid gap-x-8 gap-y-2 border-b border-line py-5 sm:grid-cols-[16rem_1fr] sm:items-baseline"
            >
              <dt className="font-mono text-sm text-mute">
                stack.<span className="text-signal">{group.name}</span>
              </dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1 text-[clamp(1.1rem,1.8vw,1.6rem)] font-medium leading-tight">
                {group.items.map((item, i) => (
                  <span key={item}>
                    {item}
                    {i < group.items.length - 1 && <span className="ml-3 text-line">/</span>}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Earlier and smaller work, as a plain index. */
export function Archive({ archive }: { archive: { name: string; note: string; year: string; href: string }[] }) {
  return (
    <section id="archive" className="border-t border-line bg-surface px-4 py-20 sm:px-6 sm:py-28">
      <div className={wrap}>
        <p className={`${eyebrow} flex justify-between`}>
          <span>
            <span className="text-signal">#</span> archive · earlier spans
          </span>
          <span>{archive.length} entries</span>
        </p>
        <ul className="mt-6 border-t border-line">
          {archive.map((entry, i) => (
            <li key={entry.name} className="border-b border-line">
              <a
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid items-baseline gap-x-5 gap-y-1 py-4 transition-colors hover:bg-raised sm:grid-cols-[4ch_1fr_auto] sm:px-3"
              >
                <span className="label text-mute">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(1.6rem,3.6vw,3.6rem)] uppercase leading-none transition-colors group-hover:text-signal">
                  {entry.name}
                </span>
                <span className="text-mute sm:text-right">
                  {entry.note} · {entry.year} <span aria-hidden>↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EndOfTrace({ profile }: { profile: typeof Profile }) {
  const links = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Devpost", profile.devpost],
  ] as const;
  return (
    <footer id="contact" className="border-t border-line px-4 pb-10 pt-20 sm:px-6 sm:pt-28">
      <div className={wrap}>
        <p className={eyebrow}>
          <span className="text-signal">#</span> end of trace
        </p>
        <p className="mt-4 font-display text-[clamp(2.8rem,9vw,9rem)] uppercase leading-[0.9]">
          Start the <span className="text-signal">next span.</span>
        </p>
        <p className="mt-6 max-w-xl text-xl leading-snug text-mute">
          If you are hiring for agentic AI work, I would like to hear from you.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all rounded-full border border-ink px-6 py-4 font-mono text-base transition-colors hover:bg-ink hover:text-char sm:text-xl"
        >
          {profile.email}
        </a>
        <ul className="label mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-mute">
          {links.map(([name, href]) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                {name} ↗
              </a>
            </li>
          ))}
          <li className="sm:ml-auto">
            {profile.name} · {profile.location}
          </li>
        </ul>
      </div>
    </footer>
  );
}
