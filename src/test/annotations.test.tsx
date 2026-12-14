import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

import { JunctionBody } from "@/components/JunctionModal";
import { Dialog } from "@/components/ui/dialog";
import type { JunctionData } from "@/lib/junctions";
import { lessons } from "@/lib/lessons";

vi.mock("@/components/StreetView", () => ({
  DrawingOrStreetView: ({
    children,
    mapOverlay,
  }: {
    children: ReactNode;
    mapOverlay: ReactNode;
  }) => (
    <div>
      {children}
      {mapOverlay}
    </div>
  ),
}));

describe("Detail annotation tabs", () => {
  it("switches letter callouts and priority numbers together in drawing and map, keeping street details and real markings", () => {
    const lesson = lessons[0];
    if (!lesson) throw new Error("Missing first lesson");
    const data = JSON.parse(
      readFileSync(`public/junctions/${lesson.junction.id}.json`, "utf8"),
    ) as JunctionData;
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
