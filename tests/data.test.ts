import { describe, expect, it } from "vitest";
import { archive, career, evals, profile, results, stack, type Span } from "@/data/trace";

function walk(span: Span): Span[] {
  return [span, ...(span.children ?? []).flatMap(walk)];
}
const all = walk(career);
const byId = (id: string) => all.find((s) => s.id === id)!;
const selectable = all.filter((s) => s.kind !== "group");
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
      "keyring",
      "revenant",
      "trellis",
      "tough_crowd",
      "adk_upgrade_check",
    ]);
    expect(new Set(all.map((s) => s.id)).size).toBe(all.length);
  });

  it("gives every selectable span a result, a description and a panel", () => {
    for (const s of selectable) {
      expect(s.summary?.trim(), s.id).toBeTruthy();
      expect(s.description?.trim(), s.id).toBeTruthy();
      expect(s.panel, s.id).toBeDefined();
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

  it("orders side projects by start date", () => {
    const starts = byId("side_projects").children!.map((s) => s.start!);
    expect([...starts].sort()).toEqual(starts);
  });

  it("uses only https and mailto links, everywhere", () => {
    const hrefs = [
      ...all.flatMap((s) => (s.links ?? []).map((l) => l.href)),
      ...archive.map((a) => a.href),
      ...evals.flatMap((e) => (e.href ? [e.href] : [])),
    ];
    for (const href of hrefs) expect(href).toMatch(/^(https:\/\/|mailto:)/);
  });

  it("keeps the private repo unlinked", () => {
    expect(byId("trellis").links ?? []).toHaveLength(0);
  });

  it("attaches the three project videos", () => {
    expect(byId("clintrace").video?.id).toBe("hKs4fqzKKHw");
    expect(byId("re_entry").video?.id).toBe("LTIwdPee_do");
    expect(byId("keyring").video?.id).toBe("4wwa72Qe9cY");
    expect(all.filter((s) => s.video)).toHaveLength(3);
  });

  it("publishes the misses alongside the wins", () => {
    expect(results.some((r) => r.verdict === "miss")).toBe(true);
    expect(results.some((r) => r.verdict === "pass")).toBe(true);
    for (const r of results) expect(byId(r.spanId), r.spanId).toBeDefined();
  });

  it("has contact details and nothing excluded", () => {
    expect(profile.email).toBe("reubenalexa@gmail.com");
    const text = JSON.stringify({ career, evals, profile, archive, stack, results }).toLowerCase();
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
