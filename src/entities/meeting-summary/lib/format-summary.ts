import { NO_TASKS_MESSAGE } from "../const/messages";
import type { MeetingSummary, MeetingTask } from "../model/schema";

function formatTask({ title, assignee, deadline }: MeetingTask): string {
  const owner = assignee ? `${assignee}: ` : "";
  const due = deadline ? ` (срок: ${deadline})` : "";
  return `- ${owner}${title}${due}`;
}

export function formatSummary({ summary, tasks }: MeetingSummary): string {
  const taskLines = tasks.length
    ? tasks.map(formatTask).join("\n")
    : NO_TASKS_MESSAGE;

  return `Резюме встречи\n${summary}\n\nЗадачи\n${taskLines}`;
}
