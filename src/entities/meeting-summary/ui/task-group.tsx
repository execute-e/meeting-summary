import type { CSSProperties } from "react";
import type { TaskGroup as TaskGroupData } from "../lib/group-tasks";
import { TaskItem } from "./task-item";

interface TaskGroupProps {
  group: TaskGroupData;
  markerStyle?: CSSProperties;
}

export function TaskGroup({
  group: { assignee, tasks },
  markerStyle,
}: TaskGroupProps) {
  return (
    <section className="grid gap-x-8 gap-y-2 py-4 lg:py-5 @xl:grid-cols-[11rem_minmax(0,1fr)]">
      <h3 className="font-medium wrap-anywhere hyphens-auto">
        {assignee ? (
          <span className="marker marker-draw" style={markerStyle}>
            {assignee}
          </span>
        ) : (
          <span className="font-normal text-muted-foreground">
            Без ответственного
          </span>
        )}
      </h3>
      <ul className="-my-2.5 divide-y divide-border">
        {/* the list is static and titles may repeat, so the index is a safe key */}
        {tasks.map((task, index) => (
          <TaskItem key={index} task={task} />
        ))}
      </ul>
    </section>
  );
}
