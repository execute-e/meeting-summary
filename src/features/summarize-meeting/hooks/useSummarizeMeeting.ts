import { createMeetingSummary } from "@/src/entities/meeting-summary";
import { useMutation } from "@tanstack/react-query";

export function useSummarizeMeeting() {
  return useMutation({
    mutationFn: createMeetingSummary,
    // * by default an offline mutation waits for the network and looks like
    // * endless loading, the user should see an error instead
    networkMode: "always",
  });
}
