import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToStaticMarkup } from "react-dom/server";
import { career, type Span } from "@/data/trace";
import { UNIT_VH, scrollForIndex } from "@/lib/gallery";
import { flatten } from "@/lib/trace";

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock("motion/react", async (original) => ({
  ...(await original<typeof import("motion/react")>()),
  useReducedMotion: () => reduced.value,
}));

import { TraceGallery } from "@/components/TraceGallery";
import { VideoEmbed } from "@/components/VideoEmbed";

const spans = flatten(career)
  .map((f) => f.span)
  .filter((s: Span) => s.kind !== "group");
const indexOf = (id: string) => spans.findIndex((s) => s.id === id);
const gallery = <TraceGallery root={career} nowISO="2026-11-26" />;

const scrollTo = vi.fn();
beforeEach(() => {
  scrollTo.mockClear();
  window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});
afterEach(() => {
  vi.restoreAllMocks();
  reduced.value = false;
});

function scrollToPanel(index: number) {
  const y = (index * UNIT_VH * window.innerHeight) / 100;
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  // jsdom does no layout: a track at the top of the page sits at -scrollY in the viewport.
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ top: -y } as DOMRect);
  fireEvent.scroll(window);
}
const panel = (c: HTMLElement, id: string) =>
  c.querySelector<HTMLButtonElement>(`button[data-panel="${id}"]`)!;

describe("TraceGallery without scripts", () => {
  const html = renderToStaticMarkup(gallery);
  const doc = document.createElement("div");
  doc.innerHTML = html;

  it("renders every span as a readable card", () => {
    expect(doc.querySelectorAll("article[data-span]")).toHaveLength(14);
    const text = doc.textContent ?? "";
    for (const s of spans) {
      expect(text).toContain(s.id);
      expect(text).toContain(s.summary!);
      expect(text).toContain(s.description!);
    }
  });

  it("gives every card an anchor and hides nothing", () => {
    for (const s of spans) expect(doc.querySelector(`#span-${CSS.escape(s.id)}`)).not.toBeNull();
    expect(doc.querySelectorAll("[hidden]")).toHaveLength(0);
    expect(html).not.toContain("opacity:0");
  });
});

describe("TraceGallery, live", () => {
  it("shows every span as a panel and as a bar in the waterfall", () => {
    const { container } = render(gallery);
    expect(container.querySelectorAll("button[data-panel]")).toHaveLength(14);
    const nav = screen.getByRole("navigation", { name: "Span waterfall" });
    expect(within(nav).getAllByRole("button")).toHaveLength(14);
  });

  it("starts on the first span and reads it out like a trace viewer", () => {
    render(gallery);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(spans[0].title);
    const readout = screen.getByRole("group", { name: "Span inspector" });
    expect(readout).toHaveTextContent("01 / 14");
    expect(readout).toHaveTextContent("mu_sigma_trainee");
    expect(readout).toHaveTextContent("career");
  });

  it("follows the page scroll", async () => {
    render(gallery);
    scrollToPanel(indexOf("clintrace"));
    await waitFor(() =>
      expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("ClinTrace"),
    );
    expect(screen.getByRole("group", { name: "Span inspector" })).toHaveTextContent(
      "career / side_projects",
    );
  });

  it("turns to a span when its panel or its waterfall bar is clicked", async () => {
    const { container } = render(gallery);
    const i = indexOf("lease_agent");
    await userEvent.click(panel(container, "lease_agent"));
    expect(scrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ top: scrollForIndex(i, 0, window.innerHeight) }),
    );
    scrollTo.mockClear();
    const nav = screen.getByRole("navigation", { name: "Span waterfall" });
    await userEvent.click(within(nav).getByRole("button", { name: /^re_entry/ }));
    expect(scrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ top: scrollForIndex(indexOf("re_entry"), 0, window.innerHeight) }),
    );
  });

  it("steps with the arrow keys", async () => {
    const { container } = render(gallery);
    panel(container, spans[0].id).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(scrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ top: scrollForIndex(1, 0, window.innerHeight) }),
    );
  });

  it("opens the facing span in a dialog and closes it with Escape", async () => {
    const { container } = render(gallery);
    await userEvent.click(panel(container, spans[0].id));
    const dialog = screen.getByRole("dialog", { name: spans[0].title });
    expect(dialog).toHaveTextContent(spans[0].description!);
    expect(within(dialog).getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(panel(container, spans[0].id)).toHaveFocus();
  });

  it("opens the facing span from the inspect button, with its video", async () => {
    render(gallery);
    scrollToPanel(indexOf("re_entry"));
    await waitFor(() =>
      expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Re-entry"),
    );
    await userEvent.click(screen.getByRole("button", { name: /inspect span/i }));
    const dialog = screen.getByRole("dialog", { name: "Re-entry" });
    expect(within(dialog).getByRole("button", { name: /play video/i })).toBeInTheDocument();
    expect(dialog).toHaveTextContent("5 of 13");
  });

  it("jumps to a span from a link elsewhere on the page", async () => {
    const { container } = render(
      <>
        <a href="#span-tough_crowd">judges</a>
        {gallery}
      </>,
    );
    await userEvent.click(within(container).getByText("judges"));
    expect(scrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({
        top: scrollForIndex(indexOf("tough_crowd"), 0, window.innerHeight),
      }),
    );
  });

  it("falls back to plain cards for visitors who prefer reduced motion", () => {
    reduced.value = true;
    const { container } = render(gallery);
    expect(container.querySelectorAll("button[data-panel]")).toHaveLength(0);
    expect(container.querySelectorAll("article[data-span]")).toHaveLength(14);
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
