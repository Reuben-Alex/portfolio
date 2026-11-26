import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToStaticMarkup } from "react-dom/server";
import { ProjectViewer } from "@/components/ProjectViewer";
import { VideoEmbed } from "@/components/VideoEmbed";
import { career } from "@/data/trace";
import { flatten } from "@/lib/trace";

const projects = flatten(career)
  .map((f) => f.span)
  .filter((s) => s.kind === "project");
const viewer = <ProjectViewer projects={projects} />;
const tab = (name: RegExp) => screen.getByRole("tab", { name });

describe("ProjectViewer without scripts", () => {
  const html = renderToStaticMarkup(viewer);
  const doc = document.createElement("div");
  doc.innerHTML = html;

  it("shows every project in full, one after another", () => {
    expect(doc.querySelectorAll("[hidden]")).toHaveLength(0);
    const text = doc.textContent ?? "";
    for (const p of projects) {
      expect(doc.querySelector(`#span-${CSS.escape(p.id)}`), p.id).not.toBeNull();
      expect(text).toContain(p.title);
      expect(text).toContain(p.summary!);
      expect(text).toContain(p.description!);
    }
  });
});

describe("ProjectViewer", () => {
  it("lists the five projects and opens the first", () => {
    render(viewer);
    expect(screen.getAllByRole("tab")).toHaveLength(5);
    expect(tab(/ClinTrace/)).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent(projects[0].description!);
  });

  it("switches project in one click, with no scrolling involved", async () => {
    render(viewer);
    await userEvent.click(tab(/Re-entry/));
    expect(tab(/Re-entry/)).toHaveAttribute("aria-selected", "true");
    expect(tab(/ClinTrace/)).toHaveAttribute("aria-selected", "false");
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent("5 of 13");
    expect(within(panel).getByRole("button", { name: /play video/i })).toBeInTheDocument();
  });

  it("moves between projects with the arrow keys", async () => {
    render(viewer);
    tab(/ClinTrace/).focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(tab(/Re-entry/)).toHaveAttribute("aria-selected", "true");
    expect(tab(/Re-entry/)).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(tab(/adk-upgrade-check/)).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}");
    expect(tab(/ClinTrace/)).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowUp}");
    expect(tab(/adk-upgrade-check/)).toHaveAttribute("aria-selected", "true");
  });

  it("keeps only the open project reachable", () => {
    const { container } = render(viewer);
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    expect(container.querySelectorAll("[role=tabpanel][hidden]")).toHaveLength(4);
    expect(container.querySelectorAll('[tabindex="0"][role=tab]')).toHaveLength(1);
  });

  it("stops a playing video when another project is opened", async () => {
    const { container } = render(viewer);
    await userEvent.click(screen.getByRole("button", { name: /play video/i }));
    expect(container.querySelectorAll("iframe")).toHaveLength(1);
    await userEvent.click(tab(/Revenant/));
    expect(container.querySelectorAll("iframe")).toHaveLength(0);
  });

  it("opens a project from a link elsewhere on the page", async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    render(
      <>
        <a href="#span-tough_crowd">judges</a>
        {viewer}
      </>,
    );
    await userEvent.click(screen.getByText("judges"));
    expect(tab(/Tough Crowd/)).toHaveAttribute("aria-selected", "true");
    expect(scrollIntoView).toHaveBeenCalled();
  });
});

describe("VideoEmbed", () => {
  it("loads the player only when asked, and always links to YouTube", async () => {
    const { container } = render(<VideoEmbed id="hKs4fqzKKHw" title="ClinTrace demo" />);
    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByRole("link", { name: /watch on youtube/i })).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=hKs4fqzKKHw",
    );
    await userEvent.click(screen.getByRole("button", { name: "Play video: ClinTrace demo" }));
    expect(container.querySelector("iframe")!.getAttribute("src")).toContain(
      "https://www.youtube-nocookie.com/embed/hKs4fqzKKHw",
    );
  });
});
