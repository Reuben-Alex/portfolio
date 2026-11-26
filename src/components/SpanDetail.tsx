import { VideoEmbed } from "@/components/VideoEmbed";
import type { Span } from "@/data/trace";
import { KIND_LABEL, dateRange } from "@/lib/trace";

const chip = "label rounded border border-line px-2 py-0.5 text-mute";
const heading = "label text-mute";

/** One project, opened: what it looks like, the result, how it works and where to find it. */
export function SpanDetail({ span }: { span: Span }) {
  const steps = span.pipeline ?? [];

  return (
    <div>
      {/* The span header, as a trace viewer would show it. */}
      <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line pb-3 text-mute">
        <span className="flex items-center gap-2 normal-case text-signal">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
          {span.id}
        </span>
        <span>{KIND_LABEL[span.kind]}</span>
        <span>{dateRange(span)}</span>
        {span.status && <span className="rounded border border-signal px-1.5 text-signal">{span.status}</span>}
        <span className="ml-auto hidden sm:inline">status ok</span>
      </p>

      <div className="mt-5 grid gap-x-8 gap-y-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          {span.video ? (
            <VideoEmbed id={span.video.id} title={span.video.title} />
          ) : (
            span.image && (
              <a
                href={span.image.srcs[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-line bg-bg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- a remote screenshot, lazy-loaded */}
                <img
                  src={span.image.srcs[0]}
                  alt={span.image.alt}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-top"
                />
              </a>
            )
          )}

          {steps.length > 0 && (
            <div className="mt-5">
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
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-4xl uppercase leading-none sm:text-5xl">{span.title}</h3>
          <p className="mt-3 text-lg font-medium leading-snug">{span.summary}</p>

          {span.metric && (
            <p className="mt-5 border-l-2 border-signal pl-3 font-mono text-sm leading-snug text-signal">
              {span.metric}
            </p>
          )}

          <p className="mt-5 leading-relaxed text-ink/80">{span.description}</p>

          {span.caveat && (
            <p className="mt-5 rounded-lg border border-line bg-bg p-3 text-sm leading-relaxed text-mute">
              <span className="text-ink">Caveat:</span> {span.caveat}
            </p>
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
      </div>
    </div>
  );
}
