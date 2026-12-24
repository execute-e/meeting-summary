import "server-only";
import type { CompleteJson } from "./llm-client";
import { DEFAULT_ANSWER, SCENARIOS } from "./mock-scenarios";

const DELAY_MS = 2_000;

export const completeJsonWithMock: CompleteJson = async ({ user }) => {
  console.warn("LLM_MOCK is on: the answer does not depend on the transcript");
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  const scenario = SCENARIOS[user];
  return scenario ? scenario() : DEFAULT_ANSWER;
};
