import type { MeetingTask } from "../model/schema";

export interface TaskGroup {
  assignee: string | null;
  tasks: MeetingTask[];
}

// * people keep the order of the meeting, tasks without an owner go last
export function groupTasksByAssignee(tasks: MeetingTask[]): TaskGroup[] {
  const groups = new Map<string | null, MeetingTask[]>();

  for (const task of tasks) {
    const group = groups.get(task.assignee);
    if (group) group.push(task);
    else groups.set(task.assignee, [task]);
  }

  return Array.from(groups, ([assignee, tasks]) => ({ assignee, tasks })).sort(
    (a, b) => Number(a.assignee === null) - Number(b.assignee === null),
  );
}
