import { AccentPicker } from "@/components/AccentPicker";
import { Hero, Metrics } from "@/components/Hero";
import { EndOfTrace, Experience, Projects, Results, ShowWork, Stack } from "@/components/Sections";
import { career, evals, profile, results, stack } from "@/data/trace";
import { buildDay } from "@/lib/build";
import { axisRange, countSpans, earliestStart, flatten, formatDuration, parseDay } from "@/lib/trace";

export default function Home() {
  const nowISO = buildDay();
  const now = parseDay(nowISO);
  const start = earliestStart(career);
  const flat = flatten(career);
  const projects = flat.filter((f) => f.span.kind === "project").map((f) => f.span);
  // Most recent role first, as on a CV.
  const roles = flat.filter((f) => f.span.kind === "role").reverse();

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
      <Projects projects={projects} />
      <Experience roles={roles} range={axisRange(career, now)} now={now} />
      <Results results={results} evals={evals} />
      <Stack stack={stack} />
      <EndOfTrace profile={profile} />
      {process.env.NEXT_PUBLIC_PREVIEW === "1" && <AccentPicker />}
    </main>
  );
}
