import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "@/app/page";
import { career, evals, profile, results, stack } from "@/data/trace";
import { siteMetadata } from "@/lib/site";
import { dateRange, flatten } from "@/lib/trace";

// What a visitor without JavaScript receives.
const html = renderToStaticMarkup(<Home />);
const doc = document.createElement("div");
doc.innerHTML = html;
const text = (doc.textContent ?? "").replace(/\s+/g, " ");
const spans = flatten(career).map((f) => f.span);

describe("server-rendered page", () => {
  it("opens with who he is and what he does", () => {
    expect(doc.querySelector("h1")).toHaveTextContent(/reuben\s*alex/i);
    expect(text).toContain(profile.tagline);
    expect(text).toContain(profile.role);
    for (const p of profile.proofs) expect(text).toContain(p.text);
  });

  it("contains every span's result and description", () => {
    for (const span of spans.filter((s) => s.kind !== "group")) {
      expect(text, span.id).toContain(span.summary!);
      expect(text, span.id).toContain(span.description!);
    }
  });

  it("shows work history as text, with no pictures or video", () => {
    const experience = doc.querySelector("#experience")!;
    expect(experience).not.toBeNull();
    for (const span of spans.filter((s) => s.kind === "role" || s.kind === "engagement")) {
      expect(experience.textContent, span.id).toContain(span.summary!);
    }
    expect(experience.querySelectorAll("img, iframe, video, button")).toHaveLength(0);
  });

  it("contains the results, the certifications and the stack", () => {
    for (const r of results) expect(text).toContain(r.claim);
    for (const e of evals) expect(text).toContain(e.name);
    for (const g of stack) for (const item of g.items) expect(text).toContain(item);
  });

  it("links to every way of reaching him", () => {
    const hrefs = [...doc.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const href of [`mailto:${profile.email}`, profile.github, profile.linkedin, profile.devpost]) {
      expect(hrefs).toContain(href);
    }
  });

  it("points in-page links at things that exist", () => {
    const targets = [...doc.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")!);
    expect(targets.length).toBeGreaterThan(8);
    for (const t of targets) expect(doc.querySelector(`#${CSS.escape(t.slice(1))}`), t).not.toBeNull();
  });

  it("leaves out what was excluded", () => {
    expect(text.toLowerCase()).not.toContain("university");
    expect(text.toLowerCase()).not.toContain("résumé");
    expect(text.toLowerCase()).not.toContain("keyring");
    expect(text.toLowerCase()).not.toContain("trellis");
  });
});

describe("dateRange", () => {
  const span = (start?: string, end?: string | null) => ({ id: "x", title: "X", kind: "role" as const, start, end });
  it("describes when a span ran", () => {
    expect(dateRange(span("2025-06-01", null))).toBe("Jun 2025 – present");
    expect(dateRange(span("2024-09-01", "2025-06-01"))).toBe("Sep 2024 – Jun 2025");
    expect(dateRange(span("2026-06-08", "2026-06-09"))).toBe("Jun 2026");
    expect(dateRange(span())).toBeNull();
  });
});

describe("metadata", () => {
  it("names him and carries the sourced hackathon wording", () => {
    expect(String(siteMetadata.title)).toContain("Reuben Alex");
    expect(siteMetadata.description).toContain("3rd of 245 final-round submissions");
  });
});
