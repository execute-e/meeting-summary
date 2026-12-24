import { nextApi } from "@/src/shared/api/instances/next-api";
import { API_ROUTES } from "@/src/shared/const/routes";
import type { MeetingSummary, TranscriptPayload } from "../model/schema";

export function createMeetingSummary(
  payload: TranscriptPayload,
): Promise<MeetingSummary> {
  return nextApi.post(API_ROUTES.meetingSummary(), payload);
}
