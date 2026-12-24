import { NO_TASKS_MESSAGE } from "../const/messages";
import { groupTasksByAssignee } from "../lib/group-tasks";
import { getPersonMarkers } from "../lib/person-markers";
import type { MeetingTask } from "../model/schema";
import { TaskGroup } from "./task-group";

interface TaskListProps {
  tasks: MeetingTask[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) return <p className="pt-2">{NO_TASKS_MESSAGE}</p>;

  const getPersonMarker = getPersonMarkers(tasks);

  return (
    <div className="divide-y divide-foreground/25">
      {groupTasksByAssignee(tasks).map((group) => (
        <TaskGroup
          key={group.assignee}
          group={group}
          markerStyle={
            group.assignee ? getPersonMarker(group.assignee) : undefined
          }
        />
      ))}
    </div>
  );
}
