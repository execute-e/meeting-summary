import type { CSSProperties } from "react";
import type { MeetingTask } from "../model/schema";
import { getPersonColor } from "./get-person-color";

// * the colour depends only on the order of people in the tasks, so the source
// * text and the results agree without sharing state
export function getPersonMarkers(tasks: MeetingTask[]) {
  const colors = new Map<string, string>();

  for (const { assignee } of tasks) {
    const key = assignee?.toLowerCase();
    if (key && !colors.has(key)) colors.set(key, getPersonColor(colors.size));
  }

  return (name: string) =>
    ({ "--marker": colors.get(name.toLowerCase()) }) as CSSProperties;
}
