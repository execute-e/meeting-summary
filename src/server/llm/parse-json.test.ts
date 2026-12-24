import { expect, it } from "vitest";
import { parseJson } from "./parse-json";

it("does not leak the text of the meeting into the error", () => {
  let error: unknown;
  try {
    parseJson("Аня: секретный план");
  } catch (caught) {
    error = caught;
  }

  expect(error).toMatchObject({ reason: "invalid-response" });
  expect((error as Error).cause).toBeUndefined();
});
