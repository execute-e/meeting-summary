import { expect, it, vi } from "vitest";
import { summarizeMeeting } from "./summarize-meeting";

it("sends the transcript to the model and returns its answer", async () => {
  const answer = {
    summary: "Выпускаем в пятницу.",
    tasks: [{ title: "подготовить макет", assignee: "Аня", deadline: null }],
  };
  const completeJson = vi.fn().mockResolvedValue(answer);

  await expect(summarizeMeeting("текст", completeJson)).resolves.toEqual(
    answer,
  );
  expect(completeJson).toHaveBeenCalledWith(
    expect.objectContaining({ user: "текст" }),
  );
});

it("treats empty and missing details as not mentioned", async () => {
  const completeJson = async () => ({
    summary: "Итог.",
    tasks: [{ title: "проверить форму", assignee: " " }],
  });

  await expect(summarizeMeeting("текст", completeJson)).resolves.toEqual({
    summary: "Итог.",
    tasks: [{ title: "проверить форму", assignee: null, deadline: null }],
  });
});

it("rejects an answer of the wrong shape", async () => {
  await expect(
    summarizeMeeting("текст", async () => ({ tasks: "нет" })),
  ).rejects.toMatchObject({ reason: "invalid-response" });
});
