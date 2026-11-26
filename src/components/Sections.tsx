import type { Eval, Result, profile as Profile } from "@/data/trace";

const VERDICT: Record<Result["verdict"], { mark: string; className: string }> = {
  pass: { mark: "PASS", className: "bg-char text-ink" },
  mixed: { mark: "PART", className: "border border-char text-char" },
  miss: { mark: "MISS", className: "bg-signal text-char" },
};

/** The side-project thesis, with each kind of proof linking to the span that supplies it. */
export function ShowWork({ profile }: { profile: typeof Profile }) {
  const { proofs } = profile;
  return (
    <section className="bg-bg px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[100rem]">
        <p className="label text-mute">
          <span className="text-signal">#</span> thesis
        </p>
        <p className="mt-5 font-display text-[clamp(2.6rem,8.6vw,9.5rem)] uppercase leading-[0.9]">
          {profile.thesis}
        </p>
        <p className="mt-8 max-w-5xl text-[clamp(1.3rem,2.8vw,2.6rem)] font-medium leading-[1.15] text-mute">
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
    <section id="results" className="bg-ink px-4 py-20 text-char sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[100rem]">
        <p className="label">
          <span className="text-signal">#</span> results
        </p>
        <h2 className="mt-4 font-display text-[clamp(2.6rem,8.6vw,9.5rem)] uppercase leading-[0.9]">
          Misses included.
        </h2>
        <p className="mt-5 max-w-2xl text-lg font-medium leading-snug">
          Every project here reports how it did, in its own README. When something did not work,
          that is in the table too.
        </p>

        <ul className="mt-12 border-t-2 border-char">
          {results.map((r) => (
            <li key={r.name} className="border-b border-char/30">
              <a
                href={`#span-${r.spanId}`}
                className="group grid gap-x-6 gap-y-1 py-4 transition-[padding,background-color] hover:bg-char hover:px-4 hover:text-ink sm:grid-cols-[5.5rem_minmax(0,16rem)_1fr_auto] sm:items-baseline"
              >
                <span
                  className={`label w-fit rounded px-2 py-0.5 group-hover:outline group-hover:outline-1 group-hover:outline-ink ${VERDICT[r.verdict].className}`}
                >
                  {VERDICT[r.verdict].mark}
                </span>
                <span className="font-display text-2xl uppercase leading-none sm:text-3xl">{r.name}</span>
                <span className="text-base font-medium leading-snug">{r.claim}</span>
                <span className="label">{r.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="label mt-20">
          <span className="text-signal">#</span> evals · {evals.length} of {evals.length} passing
        </h3>
        <ul className="mt-4 grid gap-x-10 border-t-2 border-char sm:grid-cols-2">
          {evals.map((e) => {
            const body = (
              <>
                <span className="label rounded bg-char px-2 py-0.5 text-ink">PASS</span>
                <span className="min-w-0 flex-1 font-medium leading-snug">{e.name}</span>
                <span className="label hidden shrink-0 lg:inline">{e.issuer}</span>
                {e.href && <span aria-hidden>↗</span>}
              </>
            );
            return (
              <li key={e.name} className="border-b border-char/30">
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-3 underline-offset-4 hover:underline"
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
    <section id="stack" className="bg-bg px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[100rem]">
        <p className="label text-mute">
          <span className="text-signal">#</span> attributes
        </p>
        <h2 className="mt-4 font-display text-[clamp(2.6rem,8.6vw,9.5rem)] uppercase leading-[0.9]">
          Built with.
        </h2>
        <dl className="mt-12 border-t border-line">
          {stack.map((group) => (
            <div
              key={group.name}
              className="grid gap-x-8 gap-y-2 border-b border-line py-5 sm:grid-cols-[16rem_1fr] sm:items-baseline"
            >
              <dt className="font-mono text-sm text-signal">stack.{group.name}</dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1 text-[clamp(1.15rem,2.2vw,2rem)] font-medium leading-tight">
                {group.items.map((item, i) => (
                  <span key={item} className="transition-colors hover:text-signal">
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

/** Earlier and smaller work, as an oversized index. */
export function Archive({ archive }: { archive: { name: string; note: string; year: string; href: string }[] }) {
  return (
    <section id="archive" className="bg-signal px-4 py-20 text-char sm:px-5 sm:py-24">
      <p className="label flex justify-between">
        <span>◆ archive · earlier spans</span>
        <span>{archive.length} entries</span>
      </p>
      <ul className="mt-4 border-t border-char">
        {archive.map((entry, i) => (
          <li key={entry.name} className="border-b border-char">
            <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="grid items-baseline gap-x-5 py-2 transition-[padding,background-color,color] hover:bg-char hover:px-4 hover:text-signal sm:grid-cols-[4ch_1fr_auto]"
            >
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(2rem,6.4vw,7.5rem)] uppercase leading-[0.98]">
                {entry.name}
              </span>
              <span className="text-base font-medium sm:text-right sm:text-lg">
                {entry.note} · {entry.year} <span aria-hidden>↗</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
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
    <footer id="contact" className="bg-bg px-4 pb-10 pt-20 sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-[100rem]">
        <div className="label flex items-center gap-4 text-mute" aria-hidden>
          <span className="h-px flex-1 bg-line" />
          end of trace
          <span className="h-px flex-1 bg-line" />
        </div>
        <p className="mt-14 font-display text-[clamp(3rem,13vw,15rem)] uppercase leading-[0.86]">
          Start the <span className="text-signal">next span.</span>
        </p>
        <p className="mt-6 max-w-xl text-xl font-medium leading-snug text-ink/80">
          If you are hiring for agentic AI work, I would like to hear from you.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all rounded-full bg-signal px-6 py-4 font-mono text-base text-char transition-transform hover:scale-[1.03] sm:text-xl"
        >
          {profile.email}
        </a>
        <ul className="label mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-mute">
          {links.map(([name, href]) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-ink hover:underline"
              >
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
