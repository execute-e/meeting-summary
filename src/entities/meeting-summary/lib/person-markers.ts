import type { CSSProperties } from "react";
import { PERSON_COLORS } from "../const/person-colors";
import type { MeetingTask } from "../model/schema";

// * the colour depends only on the order of people in the tasks, so the source
// * text and the results agree without sharing state
export function getPersonMarkers(tasks: MeetingTask[]) {
  const colors = new Map<string, string>();

  for (const { assignee } of tasks) {
    const key = assignee?.toLowerCase();
    if (key && !colors.has(key))
      colors.set(key, PERSON_COLORS[colors.size % PERSON_COLORS.length]);
  }

  return (name: string) =>
    ({ "--marker": colors.get(name.toLowerCase()) }) as CSSProperties;
}
