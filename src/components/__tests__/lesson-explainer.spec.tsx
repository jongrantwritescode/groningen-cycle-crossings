import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { LessonExplainer } from "@/components/LessonExplainer";
import { LessonSketch } from "@/components/LessonSketch";
import { Dialog } from "@/components/ui/dialog";
import { lessons } from "@/lib/lessons";

/** lesson-explainer spec - Each step's explainer card shows its sketch, its text and its links, and leads to the real junction. */

describe("A step's explainer card", () => {
  it.each(lessons.map((l) => [l.id, l] as const))(
    "%s has its own example sketch, described for people who can't see it",
    (_id, lesson) => {
      render(<LessonSketch id={lesson.id} label={lesson.sketchAlt} />);
      const sketch = screen.getByRole("img", { name: lesson.sketchAlt });
      expect(sketch.childElementCount).toBeGreaterThan(0);
    },
  );

  it("shows what the thing looks like, what it's for, a tip and links, then opens the real junction", () => {
    const lesson = lessons[0];
    if (!lesson) throw new Error("Missing first lesson");
    const onShowJunction = vi.fn();
    render(
      <Dialog open>
        <LessonExplainer
          lesson={lesson}
          eyebrow="Step 1 of 6"
          title={lesson.title}
          onShowJunction={onShowJunction}
        />
      </Dialog>,
    );
    expect(screen.getByRole("heading", { name: lesson.title })).toBeVisible();
    expect(screen.getByText(lesson.looks)).toBeVisible();
    expect(screen.getByText(lesson.purpose)).toBeVisible();
    expect(screen.getByText(lesson.tip)).toBeVisible();
    expect(screen.getByText("Example sketch, not a real place")).toBeVisible();
    for (const link of lesson.links) {
      const anchor = screen.getByRole("link", {
        name: new RegExp(link.title.replace(/[()]/g, "\\$&")),
      });
      expect(anchor).toHaveAttribute("href", link.url);
      expect(anchor).toHaveAttribute("target", "_blank");
    }
    fireEvent.click(screen.getByRole("button", { name: "See the real junction" }));
    expect(onShowJunction).toHaveBeenCalledOnce();
  });
});
