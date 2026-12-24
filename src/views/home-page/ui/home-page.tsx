"use client";

import {
  TranscriptForm,
  useSummarizeMeeting,
} from "@/src/features/summarize-meeting";
import { getErrorMessage } from "@/src/shared/api/lib/get-error-message";
import { SplitPane } from "@/src/shared/components/ui/split-pane";
import { useEffect, useRef } from "react";
import { PageHeader } from "./page-header";
import { ResultPanel } from "./result-panel";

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
            <PageHeader />
            <TranscriptForm
              isPending={isPending}
              tasks={data?.tasks}
              requestError={error && getErrorMessage(error)}
              onSubmit={(payload) => mutate(payload)}
            />
          </div>
        }
        right={
          <ResultPanel ref={resultRef} summary={data} isPending={isPending} />
        }
      />
    </main>
  );
}
