import type { MeetingTask } from "../model/schema";

interface TaskItemProps {
  task: MeetingTask;
}

export function TaskItem({ task: { title, deadline } }: TaskItemProps) {
  return (
    // * every task is its own grid, so only a fixed column keeps the dates of
    // * different people on one line
    <li className="grid items-baseline gap-x-6 gap-y-1 py-2.5 @2xl:grid-cols-[minmax(0,1fr)_13rem]">
      <p className="min-w-0 wrap-anywhere first-letter:uppercase">
        {title}
      </p>
      {deadline && (
        <p className="min-w-0 text-balance wrap-anywhere">
          <span className="sr-only">Срок: </span>
          <span className="marker marker-date marker-draw">{deadline}</span>
        </p>
      )}
    </li>
  );
}
