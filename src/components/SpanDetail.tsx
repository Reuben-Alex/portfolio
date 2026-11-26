import { VideoEmbed } from "@/components/VideoEmbed";
import type { Span } from "@/data/trace";
import { KIND_LABEL, dateRange } from "@/lib/trace";

const chip = "label rounded border border-line px-2 py-0.5 text-mute";
const heading = "label text-mute";

/** Everything known about one span: what it was, the result, how it works and where to find it. */
export function SpanDetail({ span }: { span: Span }) {
  const dates = dateRange(span);
  const steps = span.pipeline ?? [];
  const picture = span.panel?.type === "image" && !span.video ? span.panel : null;

  return (
    <div>
      <p className="label normal-case text-signal">{span.id}</p>
      <h3 className="mt-1 font-display text-4xl uppercase leading-none sm:text-5xl">{span.title}</h3>
      <p className="mt-3 text-lg font-medium leading-snug text-ink">{span.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <span className={chip}>{KIND_LABEL[span.kind]}</span>
        {dates && <span className={chip}>{dates}</span>}
        {span.status && <span className="label rounded border border-signal px-2 py-0.5 text-signal">{span.status}</span>}
      </div>

      {span.metric && (
        <p className="mt-6 border-l-2 border-signal pl-3 font-mono text-base leading-snug text-signal">
          {span.metric}
        </p>
      )}

      {span.video && (
        <div className="mt-6">
          <VideoEmbed id={span.video.id} title={span.video.title} />
        </div>
      )}
      {picture && (
        // eslint-disable-next-line @next/next/no-img-element -- a remote screenshot, lazy-loaded
        <img
          src={picture.srcs[0]}
          alt={picture.alt}
          loading="lazy"
          className="mt-6 w-full rounded-xl border border-line"
        />
      )}

      <p className="mt-6 leading-relaxed text-ink/85">{span.description}</p>

      {steps.length > 0 && (
        <div className="mt-6">
          <p className={heading}>pipeline</p>
          <ol className="mt-2 flex flex-wrap items-center gap-y-2 font-mono text-xs">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center">
                {i > 0 && (
                  <span className="mx-1.5 text-mute" aria-hidden>
                    →
                  </span>
                )}
                <span
                  className="pipeline-step rounded border border-line bg-bg px-2 py-1"
                  style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${steps.length * 0.7}s` }}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {span.stack && (
        <div className="mt-6">
          <p className={heading}>stack</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {span.stack.map((s) => (
              <li key={s} className={chip}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {span.caveat && (
        <p className="mt-6 rounded-lg border border-line bg-bg p-3 text-sm leading-relaxed text-mute">
          <span className="text-ink">Caveat:</span> {span.caveat}
        </p>
      )}

      {span.links && span.links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {span.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="label inline-flex items-center gap-1 rounded-full border border-ink px-4 py-2 transition-colors hover:bg-ink hover:text-char"
              >
                {l.label} <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
