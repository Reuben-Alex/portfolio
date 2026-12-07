import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "@/app/page";
import { evals, profile, stack } from "@/data/trace";
import { STACK_ICONS, iconFor } from "@/lib/icons";

const doc = document.createElement("div");
doc.innerHTML = renderToStaticMarkup(<Home />);
const items = stack.flatMap((g) => g.items);

describe("stack logos", () => {
  it("has a logo for the well-known tools and none for plain techniques", () => {
    for (const name of ["Python", "TypeScript", "LangChain", "BigQuery", "Gemini", "OpenTelemetry"]) {
      expect(iconFor(name), name).toBeDefined();
    }
    for (const name of ["RAG", "OCR", "NL-to-SQL", "Static analysis"]) {
      expect(iconFor(name), name).toBeUndefined();
    }
  });

  it("lists the Claude API beside Gemini, with the Claude logo", () => {
    const genai = stack.find((g) => g.name === "Generative AI")!;
    expect(genai.items.slice(0, 2)).toEqual(["Gemini", "Claude API"]);
    expect(iconFor("Claude API")?.title).toBe("Claude");
  });

  it("maps only items that are actually in the stack", () => {
    for (const name of Object.keys(STACK_ICONS)) expect(items, name).toContain(name);
  });

  it("draws one small logo beside each item that has one, and keeps every name as text", () => {
    const section = doc.querySelector("#stack")!;
    const withLogo = items.filter((name) => iconFor(name));
    expect(section.querySelectorAll("svg")).toHaveLength(withLogo.length);
    for (const svg of section.querySelectorAll("svg")) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg.getAttribute("class")).toContain("h-3.5");
    }
    for (const name of items) expect(section.textContent).toContain(name);
  });
});

describe("certification badges", () => {
  it("lists the Claude developer certification, verified on Credly", () => {
    const cert = evals.find((e) => e.name === "Claude Certified Developer - Foundations")!;
    expect(cert).toBeDefined();
    expect(cert.issuer).toBe("Anthropic");
    expect(cert.href).toBe("https://www.credly.com/badges/73f46b30-1aba-46d6-9a8a-3a9c1cf7f84d");
    expect(evals).toHaveLength(10);
  });

  it("lists the Claude developer Professional certification first among the Claude ones", () => {
    const names = evals.map((e) => e.name);
    const pro = evals.find((e) => e.name === "Claude Certified Developer - Professional")!;
    expect(pro).toBeDefined();
    expect(pro.issuer).toBe("Anthropic");
    expect(pro.href).toBe("https://www.credly.com/badges/fab3e426-54e7-4560-9617-dc0fabd3ef84");
    expect(names.indexOf(pro.name)).toBe(names.indexOf("Claude Certified Developer - Foundations") - 1);
  });

  it("has a badge image for every certification verified on Credly", () => {
    for (const e of evals.filter((e) => e.href)) {
      expect(e.badge, e.name).toMatch(/^https:\/\/images\.credly\.com\//);
    }
  });

  it("shows one small badge or mark per certification", () => {
    const section = doc.querySelector("#certifications")!;
    const rows = section.querySelectorAll("li");
    expect(rows).toHaveLength(evals.length);
    for (const row of rows) expect(row.querySelectorAll("img, svg")).toHaveLength(1);
    const images = section.querySelectorAll("img");
    expect(images).toHaveLength(evals.filter((e) => e.badge).length);
    for (const img of images) {
      expect(img).toHaveAttribute("alt", "");
      expect(img).toHaveAttribute("width", "32");
    }
  });
});

describe("thesis", () => {
  it("does not call every side project an agent", () => {
    expect(profile.thesis).not.toMatch(/agents/i);
    expect(profile.thesis).toMatch(/show (its|their) work/);
  });
});
