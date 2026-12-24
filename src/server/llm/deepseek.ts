import "server-only";
import OpenAI from "openai";
import {
  type CompleteJson,
  LlmError,
  type LlmErrorReason,
} from "./llm-client";

const BASE_URL = "https://api.deepseek.com";
const DEFAULT_MODEL = "deepseek-v4-pro";
// * must stay below maxDuration of the route, so that we answer and not Vercel
const TIMEOUT_MS = 80_000;
// * includes the reasoning tokens
const MAX_TOKENS = 16_000;

function createClient(): OpenAI {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  // * without this check the sdk would silently fall back to OPENAI_API_KEY
  if (!apiKey) throw new Error("DEEPSEEK_API_KEY is not set");

  // * no automatic retries: with this timeout they would not fit in maxDuration
  return new OpenAI({
    apiKey,
    baseURL: BASE_URL,
    timeout: TIMEOUT_MS,
    maxRetries: 0,
  });
}

function getErrorReason(error: unknown): LlmErrorReason {
  if (error instanceof OpenAI.APIConnectionTimeoutError) return "timeout";
  if (
    error instanceof OpenAI.APIError &&
    (error.status === 429 || error.status === 503)
  ) {
    return "overloaded";
  }
  return "unavailable";
}

function parseJson(content: string | null | undefined): unknown {
  try {
    return JSON.parse(content ?? "");
  } catch {
    // * no cause: the message of a SyntaxError quotes the text of the meeting
    throw new LlmError("invalid-response");
  }
}

export const completeJsonWithDeepseek: CompleteJson = async ({
  system,
  user,
}) => {
  const client = createClient();

  const completion = await client.chat.completions
    .create({
      model: process.env.DEEPSEEK_MODEL || DEFAULT_MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      response_format: { type: "json_object" },
      reasoning_effort: "low",
      max_tokens: MAX_TOKENS,
    })
    .catch((cause: unknown) => {
      throw new LlmError(getErrorReason(cause), { cause });
    });

  return parseJson(completion.choices[0]?.message.content);
};
