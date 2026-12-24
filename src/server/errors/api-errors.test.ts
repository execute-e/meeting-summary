import { expect, it } from "vitest";
import { LlmError } from "../llm/llm-error";
import { toApiError } from "./api-errors";

it("answers with the status of the model error", () => {
  expect(toApiError(new LlmError("timeout"))).toMatchObject({
    statusCode: 504,
  });
});

it("does not show the details of an unexpected error", () => {
  const error = toApiError(new Error("DEEPSEEK_API_KEY is not set"));

  expect(error.statusCode).toBe(500);
  expect(error.message).not.toContain("DEEPSEEK_API_KEY");
});
