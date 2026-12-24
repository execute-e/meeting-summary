import type { MeetingTask } from "../model/schema";

interface TaskItemProps {
  task: MeetingTask;
}

export function TaskItem({ task: { title, deadline } }: TaskItemProps) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-2.5">
      <p className="min-w-0 flex-1 basis-60 wrap-anywhere first-letter:uppercase">
        {title}
      </p>
      {deadline && (
        <p className="wrap-anywhere">
          <span className="sr-only">Срок: </span>
          <span className="marker marker-date marker-draw">{deadline}</span>
        </p>
      )}
    </li>
  );
}
