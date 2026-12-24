import { NO_TASKS_MESSAGE } from "../lib/format-summary";
import { groupTasksByAssignee } from "../lib/group-tasks";
import type { MeetingTask } from "../model/schema";

interface TaskListProps {
  tasks: MeetingTask[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) return <p className="pt-2">{NO_TASKS_MESSAGE}</p>;

  return (
    <div className="divide-y divide-border">
      {groupTasksByAssignee(tasks).map(({ assignee, tasks }) => (
        <section
          key={assignee}
          className="grid gap-x-8 gap-y-2 py-4 lg:py-5 @xl:grid-cols-[11rem_minmax(0,1fr)]"
        >
          <h3 className="font-medium wrap-anywhere hyphens-auto">
            {assignee ? (
              <span className="marker marker-draw">{assignee}</span>
            ) : (
              <span className="font-normal text-muted-foreground">
                Без ответственного
              </span>
            )}
          </h3>
          <ul className="space-y-3">
            {/* the list is static and titles may repeat, so the index is a safe key */}
            {tasks.map(({ title, deadline }, index) => (
              <li
                key={index}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
              >
                <p className="min-w-0 flex-1 basis-60 wrap-anywhere first-letter:uppercase">
                  {title}
                </p>
                {deadline && (
                  <p className="wrap-anywhere">
                    <span className="sr-only">Срок: </span>
                    <span className="marker marker-date marker-draw">
                      {deadline}
                    </span>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
