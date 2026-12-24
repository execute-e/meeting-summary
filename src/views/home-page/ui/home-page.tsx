"use client";

import { MeetingSummaryView } from "@/src/entities/meeting-summary";
import { CopySummaryButton } from "@/src/features/copy-summary";
import {
  TranscriptForm,
  useSummarizeMeeting,
} from "@/src/features/summarize-meeting";
import { getErrorMessage } from "@/src/shared/api/lib/get-error-message";
import { SplitPane } from "@/src/shared/components/ui/split-pane";
import { SITE_NAME } from "@/src/shared/const/site";
import { useEffect, useRef } from "react";
import { EmptyResult } from "./empty-result";

export function HomePage() {
  const { mutate, data, error, isPending } = useSummarizeMeeting();
  const resultRef = useRef<HTMLElement>(null);

  // * on a phone the result is below the form, on a desktop it is already visible
  useEffect(() => {
    if (data) resultRef.current?.scrollIntoView();
  }, [data]);

  return (
    <main className="flex flex-1 flex-col bg-surface">
      <SplitPane
        resizerLabel="Ширина текста встречи"
        left={
          <div className="flex flex-col p-2 pt-0 lg:min-h-0 lg:p-3 lg:pt-0">
            <header className="flex h-12 shrink-0 items-center px-4 lg:h-14 lg:px-5">
              <h1 className="font-display text-lg font-medium">
                <span className="marker">{SITE_NAME}</span>
              </h1>
            </header>
            <TranscriptForm
              isPending={isPending}
              tasks={data?.tasks}
              requestError={error && getErrorMessage(error)}
              onSubmit={(payload) => mutate(payload)}
            />
          </div>
        }
        right={
          <article
            ref={resultRef}
            aria-label="Итоги встречи"
            aria-busy={isPending}
            className="mx-2 mb-2 flex flex-1 scroll-mt-2 flex-col rounded-2xl bg-background px-4 ring-[0.5px] ring-foreground/10 sm:px-10 lg:my-3 lg:mr-3 lg:ml-0 lg:min-h-0 lg:overflow-y-auto"
          >
            <p role="status" className="sr-only">
              {data && "Итоги готовы"}
            </p>
            {data ? (
              <div className="mx-auto w-full max-w-3xl py-5 lg:py-14">
                <MeetingSummaryView
                  summary={data}
                  action={<CopySummaryButton summary={data} />}
                />
              </div>
            ) : (
              <EmptyResult />
            )}
          </article>
        }
      />
    </main>
  );
}
