import type { ReactNode } from "react";
import type { MeetingSummary } from "../model/schema";
import { TaskList } from "./task-list";

interface MeetingSummaryViewProps {
  summary: MeetingSummary;
  action?: ReactNode;
}

export function MeetingSummaryView({
  summary: { summary, tasks },
  action,
}: MeetingSummaryViewProps) {
  return (
    <div className="@container space-y-8 lg:space-y-12">
      <section className="space-y-2 lg:space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="font-display text-2xl font-medium lg:text-[1.75rem]">
            Резюме
          </h2>
          {action}
        </div>
        <p className="font-display text-lg leading-normal text-pretty whitespace-pre-line wrap-anywhere lg:text-xl lg:leading-normal">
          {summary}
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-2xl font-medium lg:text-[1.75rem]">
          Задачи
        </h2>
        <TaskList tasks={tasks} />
      </section>
    </div>
  );
}
