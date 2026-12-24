import { expect, it } from "vitest";
import { NO_TASKS_MESSAGE } from "../const/messages";
import { formatSummary } from "./format-summary";

it("adds the assignee and the deadline only when they are known", () => {
  const text = formatSummary({
    summary: "Итог.",
    tasks: [
      { title: "подготовить макет", assignee: "Аня", deadline: "среда" },
      { title: "проверить форму", assignee: null, deadline: null },
    ],
  });

  expect(text).toBe(
    "Резюме встречи\nИтог.\n\nЗадачи\n- Аня: подготовить макет (срок: среда)\n- проверить форму",
  );
});

it("says that there are no tasks", () => {
  expect(formatSummary({ summary: "Итог.", tasks: [] })).toContain(
    NO_TASKS_MESSAGE,
  );
});
