import "server-only";
import { completeJsonWithDeepseek } from "./deepseek";
import type { CompleteJson } from "./llm-client";
import { completeJsonWithMock } from "./mock";

// * a deployed app must never answer with made-up summaries
const isMockEnabled =
  process.env.NODE_ENV === "development" && process.env.LLM_MOCK === "true";

export const completeJson: CompleteJson = isMockEnabled
  ? completeJsonWithMock
  : completeJsonWithDeepseek;

export { LlmError, type LlmErrorReason } from "./llm-client";
