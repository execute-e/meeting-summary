import {
  type MeetingSummary,
  meetingSummarySchema,
} from "@/src/entities/meeting-summary/model/schema";
import type { CompleteJson } from "../llm/llm-client";
import { LlmError } from "../llm/llm-error";
import { SYSTEM_PROMPT } from "./prompt";

export async function summarizeMeeting(
  transcript: string,
  completeJson: CompleteJson,
): Promise<MeetingSummary> {
  const answer = await completeJson({
    system: SYSTEM_PROMPT,
    user: transcript,
  });

  // * json mode guarantees valid json, but not the fields we asked for
  const result = meetingSummarySchema.safeParse(answer);
  if (!result.success) {
    throw new LlmError("invalid-response", { cause: result.error });
  }

  return result.data;
}
