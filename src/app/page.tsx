import { AccentPicker } from "@/components/AccentPicker";
import { Hero } from "@/components/Hero";
import { About, Certifications, Contact, Experience, Projects, Stack } from "@/components/Sections";
import { career, evals, profile, stack } from "@/data/trace";
import { buildDay } from "@/lib/build";
import { axisRange, flatten, parseDay } from "@/lib/trace";

export default function Home() {
  const now = parseDay(buildDay());
  const flat = flatten(career);
  const projects = flat.filter((f) => f.span.kind === "project").map((f) => f.span);
  // Most recent role first, as on a CV.
  const roles = flat.filter((f) => f.span.kind === "role").reverse();

  return (
    <main>
      <Hero profile={profile} />
      <About profile={profile} />
      <Projects projects={projects} />
      <Experience roles={roles} range={axisRange(career, now)} now={now} />
      <Certifications evals={evals} />
      <Stack stack={stack} />
      <Contact profile={profile} />
      {process.env.NEXT_PUBLIC_PREVIEW === "1" && <AccentPicker />}
    </main>
  );
}
