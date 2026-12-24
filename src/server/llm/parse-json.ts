import { LlmError } from "./llm-error";

export function parseJson(content: string | null | undefined): unknown {
  try {
    return JSON.parse(content ?? "");
  } catch {
    // * no cause: the message of a SyntaxError quotes the text of the meeting
    throw new LlmError("invalid-response");
  }
}
