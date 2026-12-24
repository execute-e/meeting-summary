import {
  type MeetingSummary,
  transcriptSchema,
} from "@/src/entities/meeting-summary/model/schema";
import { invalidRequest, toApiError } from "@/src/server/errors/api-errors";
import { errorResponse } from "@/src/server/errors/error-response";
import { completeJson } from "@/src/server/llm";
import { summarizeMeeting } from "@/src/server/meeting-summary/summarize-meeting";
import type { ApiErrorShape } from "@/src/shared/api/lib/api-error";
import { NextResponse } from "next/server";

// * Next.js reads this setting only from the route file and only as a literal,
// * so it can't be imported from a file with constants
export const maxDuration = 90;

export async function POST(
  request: Request,
): Promise<NextResponse<MeetingSummary | ApiErrorShape>> {
  const body: unknown = await request.json().catch(() => null);
  const payload = transcriptSchema.safeParse(body);
  if (!payload.success) {
    return errorResponse(invalidRequest(payload.error.issues[0].message));
  }

  try {
    const summary = await summarizeMeeting(
      payload.data.transcript,
      completeJson,
    );
    return NextResponse.json(summary);
  } catch (error) {
    console.error("Failed to summarize a meeting:", error);
    return errorResponse(toApiError(error));
  }
}
