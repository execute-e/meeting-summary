import OpenAI from "openai";
import type { LlmErrorReason } from "./llm-error";

export function getErrorReason(error: unknown): LlmErrorReason {
  if (error instanceof OpenAI.APIConnectionTimeoutError) return "timeout";
  if (
    error instanceof OpenAI.APIError &&
    (error.status === 429 || error.status === 503)
  ) {
    return "overloaded";
  }
  return "unavailable";
}
