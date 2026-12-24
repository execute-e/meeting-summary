import { describe, expect, it } from "vitest";
import { markTranscript } from "./mark-transcript";

const task = (assignee: string | null, deadline: string | null) => ({
  title: "Задача",
  assignee,
  deadline,
});

const marked = (...args: Parameters<typeof markTranscript>) =>
  markTranscript(...args).filter(({ mark }) => mark);

describe("markTranscript", () => {
  it("marks people and dates and keeps the text intact", () => {
    const text = "Аня: пришлю макет до среды.\nБорис: хорошо";
    const parts = markTranscript(text, [task("Аня", "До среды")]);

    expect(parts.map((part) => part.text).join("")).toBe(text);
    expect(parts.filter(({ mark }) => mark)).toEqual([
      { text: "Аня", mark: "person" },
      { text: "до среды", mark: "date" },
    ]);
  });

  it("does not mark a part of a word", () => {
    expect(marked("Аняня и Танян", [task("Аня", null)])).toEqual([]);
  });

  it("prefers the longer name", () => {
    expect(
      marked("Анна Петрова", [task("Анна", null), task("Анна Петрова", null)]),
    ).toEqual([{ text: "Анна Петрова", mark: "person" }]);
  });

  it("treats special characters as text", () => {
    expect(marked("Срок (10.05)", [task(null, "(10.05)")])).toEqual([
      { text: "(10.05)", mark: "date" },
    ]);
  });
});
