import { AccentPicker } from "@/components/AccentPicker";
import { Hero, Metrics } from "@/components/Hero";
import { Archive, EndOfTrace, Results, ShowWork, Stack } from "@/components/Sections";
import { TraceGallery } from "@/components/TraceGallery";
import { archive, career, evals, profile, results, stack } from "@/data/trace";
import { buildDay } from "@/lib/build";
import { countSpans, earliestStart, flatten, formatDuration, parseDay } from "@/lib/trace";

export default function Home() {
  const nowISO = buildDay();
  const now = parseDay(nowISO);
  const start = earliestStart(career);
  // Group headings are part of the trace too; name them for readers who never see the 3D stage.
  const groups = flatten(career)
    .filter((f) => f.span.kind === "group")
    .map((f) => f.span.id);

  return (
    <main>
      <Hero
        profile={profile}
        spanCount={countSpans(career)}
        duration={formatDuration(start, now)}
        firstYear={start.getUTCFullYear()}
        lastYear={now.getUTCFullYear()}
      />
      <Metrics items={profile.metrics} />
      <ShowWork profile={profile} />
      <TraceGallery root={career} nowISO={nowISO} />
      <p className="sr-only">Span groups: {groups.join(", ")}.</p>
      <Results results={results} evals={evals} />
      <Stack stack={stack} />
      <Archive archive={archive} />
      <EndOfTrace profile={profile} />
      {process.env.NEXT_PUBLIC_PREVIEW === "1" && <AccentPicker />}
    </main>
  );
}
