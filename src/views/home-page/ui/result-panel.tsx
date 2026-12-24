import {
  type MeetingSummary,
  MeetingSummaryView,
} from "@/src/entities/meeting-summary";
import { CopySummaryButton } from "@/src/features/copy-summary";
import type { Ref } from "react";
import { EmptyResult } from "./empty-result";

interface ResultPanelProps {
  ref: Ref<HTMLElement>;
  summary?: MeetingSummary;
  isPending: boolean;
}

export function ResultPanel({ ref, summary, isPending }: ResultPanelProps) {
  return (
    <article
      ref={ref}
      aria-label="Итоги встречи"
      aria-busy={isPending}
      className="mx-2 mb-2 flex flex-1 scroll-mt-2 flex-col rounded-2xl bg-background px-4 ring-[0.5px] ring-foreground/10 sm:px-10 lg:my-3 lg:mr-3 lg:ml-0 lg:min-h-0 lg:overflow-y-auto"
    >
      <p role="status" className="sr-only">
        {summary && "Итоги готовы"}
      </p>
      {summary ? (
        <div className="mx-auto w-full max-w-3xl py-5 lg:py-14">
          <MeetingSummaryView
            summary={summary}
            action={<CopySummaryButton summary={summary} />}
          />
        </div>
      ) : (
        <EmptyResult />
      )}
    </article>
  );
}
