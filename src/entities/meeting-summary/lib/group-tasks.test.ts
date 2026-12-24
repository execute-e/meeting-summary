import { expect, it } from "vitest";
import { groupTasksByAssignee } from "./group-tasks";

const task = (title: string, assignee: string | null) => ({
  title,
  assignee,
  deadline: null,
});

it("groups tasks by person and puts tasks without an owner last", () => {
  const groups = groupTasksByAssignee([
    task("a", null),
    task("b", "Борис"),
    task("c", "Аня"),
    task("d", "Борис"),
  ]);

  expect(
    groups.map(({ assignee, tasks }) => [assignee, tasks.map((t) => t.title)]),
  ).toEqual([
    ["Борис", ["b", "d"]],
    ["Аня", ["c"]],
    [null, ["a"]],
  ]);
});
