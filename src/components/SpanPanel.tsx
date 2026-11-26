import type { Span } from "@/data/trace";
import { dateRange } from "@/lib/trace";

/**
 * A span drawn as a screen: the trace viewer's row header on top, and under it either
 * the span's headline number, a picture of the work, or a terminal transcript.
 */
export function SpanPanel({ span, className = "" }: { span: Span; className?: string }) {
  const panel = span.panel!;
  const when = dateRange(span) ?? "undated";
  const image =
    panel.type === "image" ? { backgroundImage: panel.srcs.map((src) => `url(${src})`).join(", ") } : undefined;

  return (
    <span
      className={`panel ${className}`}
      data-type={panel.type}
      data-tone={panel.type === "metric" ? panel.tone : undefined}
      style={image}
      role={panel.type === "image" ? "img" : undefined}
      aria-label={panel.type === "image" ? panel.alt : undefined}
    >
      <span className="panel-chrome label">
        <span className="flex min-w-0 items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
          <span className="truncate normal-case">{span.id}</span>
        </span>
        <span className="shrink-0 text-mute">{when}</span>
      </span>

      <span className="panel-body">
        {panel.type === "metric" && (
          <>
            <span className="panel-big">{panel.big}</span>
            <span className="panel-caption mt-2 block max-w-[26ch] text-[clamp(0.85rem,1.4vw,1.35rem)] font-medium leading-tight">
              {panel.caption}
            </span>
          </>
        )}
        {panel.type === "terminal" && <code className="term">{panel.lines.join("\n")}</code>}
        {panel.type === "image" && (
          <span className="relative z-10 flex items-end justify-between gap-3 text-ink">
            <span className="font-display text-[clamp(1.4rem,3vw,3rem)] uppercase leading-none">
              {span.title}
            </span>
            {span.video && (
              <span
                aria-hidden
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-signal text-char"
              >
                <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            )}
          </span>
        )}
      </span>
    </span>
  );
}
