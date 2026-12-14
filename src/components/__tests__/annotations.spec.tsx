import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

import { JunctionBody } from "@/components/JunctionModal";
import { Dialog } from "@/components/ui/dialog";
import { lessons } from "@/lib/lessons";

import type { ReactNode } from "react";
import type { JunctionData } from "@/lib/junctions";

vi.mock("@/components/StreetView", () => ({
  DrawingOrStreetView: ({
    children,
    mapOverlay,
    controls,
  }: {
    children: ReactNode;
    mapOverlay: ReactNode;
    controls?: ReactNode;
  }) => (
    <div>
      {controls}
      {children}
      {mapOverlay}
    </div>
  ),
}));

function isJunctionData(value: unknown): value is JunctionData {
  if (typeof value !== "object" || value === null) return false;
  return (
    "id" in value &&
    typeof value.id === "string" &&
    "r" in value &&
    typeof value.r === "number" &&
    "ways" in value &&
    Array.isArray(value.ways) &&
    "marks" in value &&
    Array.isArray(value.marks)
  );
}

function readJunction(id: string): JunctionData {
  const value: unknown = JSON.parse(readFileSync(`public/junctions/${id}.json`, "utf8"));
  if (!isJunctionData(value)) throw new Error(`public/junctions/${id}.json is not a junction`);
  return value;
}

describe("Detail annotation tabs", () => {
  it("independently hides annotations and traffic in both views without hiding road markings", () => {
    const lesson = lessons[0];
    if (!lesson) throw new Error("Missing first lesson");
    const data = readJunction(lesson.junction.id);
    const client = new QueryClient();
    client.setQueryData(["junction", lesson.junction.id], data);
    const { container } = render(
      <QueryClientProvider client={client}>
        <Dialog open>
          <JunctionBody junction={lesson.junction} />
        </Dialog>
      </QueryClientProvider>,
    );
    const annotations = screen.getByRole("switch", { name: "Annotations" });
    const traffic = screen.getByRole("switch", { name: "Traffic" });
    const check = (letters: boolean, flows: boolean) => {
      const views = container.querySelectorAll("svg[aria-label^='Drawing of']");
      expect(views).toHaveLength(2);
      for (const view of views) {
        expect(view.querySelectorAll(".scene-badge").length > 0).toBe(letters);
        expect(view.querySelectorAll(".flow").length > 0).toBe(flows);
        expect(view.querySelectorAll(".scene-teeth").length).toBeGreaterThan(0);
      }
    };
    check(true, true);
    fireEvent.click(annotations);
    expect(annotations).not.toBeChecked();
    expect(traffic).toBeChecked();
    check(false, true);
    fireEvent.click(traffic);
    check(false, false);
    fireEvent.click(annotations);
    check(true, false);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Priority" }), {
      button: 0,
      ctrlKey: false,
    });
    expect(container.querySelectorAll(".scene-order text").length).toBeGreaterThan(0);
    fireEvent.click(annotations);
    expect(container.querySelectorAll(".scene-order text")).toHaveLength(0);
    expect(screen.getByRole("heading", { name: "Who goes first" })).toBeVisible();
    fireEvent.click(traffic);
    check(false, true);
    fireEvent.click(annotations);
    expect(container.querySelectorAll(".scene-order text").length).toBeGreaterThan(0);
  });

  it("switches letter callouts and priority numbers together in drawing and map, keeping street details and real markings", () => {
    const lesson = lessons[0];
    if (!lesson) throw new Error("Missing first lesson");
    const data = readJunction(lesson.junction.id);
    const client = new QueryClient();
    client.setQueryData(["junction", lesson.junction.id], data);
    const { container } = render(
      <QueryClientProvider client={client}>
        <Dialog open>
          <JunctionBody
            junction={lesson.junction}
            step={{
              eyebrow: "Step 1",
              title: lesson.title,
              intro: lesson.intro,
              order: lesson.order,
              spots: lesson.spots,
              takeaway: lesson.takeaway,
            }}
          />
        </Dialog>
      </QueryClientProvider>,
    );
    const drawings = () => container.querySelectorAll("svg[aria-label^='Drawing of']");
    expect(drawings()).toHaveLength(2);
    const check = (mode: "markings" | "priority") => {
      for (const drawing of drawings()) {
        expect(drawing.querySelectorAll(".scene-badge").length > 0).toBe(mode === "markings");
        expect(drawing.querySelectorAll(".scene-order text").length > 0).toBe(mode === "priority");
        expect(drawing.querySelectorAll(".scene-teeth").length).toBeGreaterThan(0);
        for (const row of drawing.querySelectorAll(".scene-teeth")) {
          expect(row.querySelectorAll("polygon")).toHaveLength(3);
        }
      }
      expect(screen.getByText(`${lesson.junction.name}.`)).toBeVisible();
      expect(screen.getByText(lesson.intro, { exact: false })).toBeVisible();
    };
    check("markings");
    expect(screen.queryByRole("heading", { name: "Who goes first" })).not.toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Priority" }), {
      button: 0,
      ctrlKey: false,
    });
    check("priority");
    expect(screen.getByRole("heading", { name: "Who goes first" })).toBeVisible();
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Markings" }), {
      button: 0,
      ctrlKey: false,
    });
    check("markings");
  });
});
