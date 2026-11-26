import { describe, expect, it } from "vitest";
import * as data from "@/data/trace";
import { career, evals, profile, stack, type Span } from "@/data/trace";

function walk(span: Span): Span[] {
  return [span, ...(span.children ?? []).flatMap(walk)];
}
const all = walk(career);
const byId = (id: string) => all.find((s) => s.id === id)!;
const selectable = all.filter((s) => s.kind !== "group");
const projects = all.filter((s) => s.kind === "project");
const DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("trace data", () => {
  it("lists the spans in trace order", () => {
    expect(all.map((s) => s.id)).toEqual([
      "career",
      "mu_sigma_trainee",
      "66degrees",
      "intern_sam2",
      "associate_engineer",
      "it_hr_multi_agent",
      "lease_agent",
      "contact_centre_dashboard",
      "healthcare_voice_bot",
      "side_projects",
      "clintrace",
      "re_entry",
      "revenant",
      "tough_crowd",
      "adk_upgrade_check",
    ]);
    expect(new Set(all.map((s) => s.id)).size).toBe(all.length);
  });

  it("features exactly the five chosen projects", () => {
    expect(projects.map((s) => s.title)).toEqual([
      "ClinTrace",
      "Re-entry",
      "Revenant",
      "Tough Crowd",
      "adk-upgrade-check",
    ]);
    const text = JSON.stringify({ career, stack, profile }).toLowerCase();
    for (const dropped of ["keyring", "trellis", "tft", "notebook"]) expect(text).not.toContain(dropped);
  });

  it("gives every selectable span a result and a description", () => {
    for (const s of selectable) {
      expect(s.summary?.trim(), s.id).toBeTruthy();
      expect(s.description?.trim(), s.id).toBeTruthy();
    }
  });

  it("gives every project something to look at, and work nothing", () => {
    for (const s of projects) expect(s.image ?? s.video, s.id).toBeDefined();
    for (const s of selectable.filter((s) => s.kind !== "project")) {
      expect(s.image, s.id).toBeUndefined();
      expect(s.video, s.id).toBeUndefined();
    }
  });

  it("gives roles and projects valid dates, and engagements none", () => {
    for (const s of selectable) {
      if (s.kind === "engagement") {
        expect(s.start, s.id).toBeUndefined();
        expect(s.end, s.id).toBeUndefined();
        continue;
      }
      expect(s.start, s.id).toMatch(DATE);
      const start = new Date(s.start!).getTime();
      expect(Number.isNaN(start), s.id).toBe(false);
      if (s.end != null) {
        expect(s.end, s.id).toMatch(DATE);
        expect(new Date(s.end).getTime(), s.id).toBeGreaterThanOrEqual(start);
      }
    }
  });

  it("uses only https and mailto links, everywhere", () => {
    const hrefs = [
      ...all.flatMap((s) => (s.links ?? []).map((l) => l.href)),
      ...evals.flatMap((e) => (e.href ? [e.href] : [])),
    ];
    for (const href of hrefs) expect(href).toMatch(/^(https:\/\/|mailto:)/);
  });

  it("attaches the two project videos", () => {
    expect(byId("clintrace").video?.id).toBe("hKs4fqzKKHw");
    expect(byId("re_entry").video?.id).toBe("LTIwdPee_do");
    expect(all.filter((s) => s.video)).toHaveLength(2);
  });

  it("links each proof to a featured project, by name", () => {
    for (const p of profile.proofs) {
      expect(byId(p.spanId)?.kind, p.spanId).toBe("project");
      expect(p.name).toBe(byId(p.spanId).title);
      expect(p.text.trim().length).toBeGreaterThan(20);
    }
  });

  it("types an introduction that goes past the generic", () => {
    expect(profile.intro).toHaveLength(3);
    expect(profile.intro[0]).toBe("Hi, I'm Reuben Alex");
    expect(profile.intro[1]).toBe("I build AI agents in production");
    expect(profile.intro[2]).not.toMatch(/build AI agents|production/i);
  });

  it("says specifically what he does", () => {
    expect(profile.about.length).toBeGreaterThanOrEqual(2);
    const about = profile.about.join(" ");
    for (const fact of ["66degrees", "Google ADK", "ServiceNow", "Genesys", "healthcare", "six"]) {
      expect(about, fact).toContain(fact);
    }
  });

  it("leaves caveats and misses to the READMEs", () => {
    expect("results" in data).toBe(false);
    for (const s of all) expect("caveat" in s, s.id).toBe(false);
    const text = JSON.stringify(career).toLowerCase();
    for (const word of ["caveat", "misses", "not yet", "1 loss", "did not beat"]) {
      expect(text).not.toContain(word);
    }
  });

  it("has contact details and nothing excluded", () => {
    expect(profile.email).toBe("reubenalexa@gmail.com");
    const text = JSON.stringify({ career, evals, profile, stack }).toLowerCase();
    expect(text).not.toContain("résumé");
    expect(text).not.toContain("resume");
    expect(text).not.toContain("university");
  });

  it("lists certifications and stack topics", () => {
    expect(evals.length).toBeGreaterThanOrEqual(8);
    expect(stack.length).toBeGreaterThanOrEqual(5);
    for (const g of stack) expect(g.items.length, g.name).toBeGreaterThan(1);
  });
});
