import type { MeetingSummary } from "@/src/entities/meeting-summary";
import { cn } from "cn";
import {
  type KeyboardEvent,
  type UIEvent,
  useEffect,
  useRef,
} from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { TEXT_LAYOUT } from "../const/text-layout";
import { isSubmitKey } from "../lib/is-submit-key";
import { TranscriptMarks } from "./transcript-marks";

interface TranscriptFieldProps {
  field: UseFormRegisterReturn;
  transcript: string;
  tasks?: MeetingSummary["tasks"];
  isPending: boolean;
  isInvalid: boolean;
  errorId?: string;
}

export function TranscriptField({
  field,
  transcript,
  tasks,
  isPending,
  isInvalid,
  errorId,
}: TranscriptFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const marksRef = useRef<HTMLDivElement>(null);

  // * after a paste the end is visible, but the reading stroke starts at the top
  useEffect(() => {
    if (isPending)
      containerRef.current?.querySelector("textarea")?.scrollTo(0, 0);
  }, [isPending]);

  const syncMarks = (event: UIEvent<HTMLTextAreaElement>) =>
    marksRef.current?.scrollTo(0, event.currentTarget.scrollTop);

  const submitOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!isSubmitKey(event)) return;

    event.preventDefault();
    // * requestSubmit ignores the disabled button, and a held key repeats
    if (!isPending && !event.repeat) event.currentTarget.form?.requestSubmit();
  };

  return (
    <div
      ref={containerRef}
      className="relative h-[36svh] min-h-40 overflow-hidden rounded-t-2xl lg:h-auto lg:min-h-0 lg:flex-1"
    >
      <TranscriptMarks
        ref={marksRef}
        transcript={transcript}
        tasks={tasks}
        isReading={isPending}
        className={TEXT_LAYOUT}
      />
      <textarea
        {...field}
        aria-label="Текст встречи"
        onKeyDown={submitOnEnter}
        onScroll={syncMarks}
        readOnly={isPending}
        placeholder="Вставьте расшифровку или заметки"
        aria-invalid={isInvalid}
        aria-describedby={errorId}
        className={cn(
          TEXT_LAYOUT,
          "resize-none overflow-y-auto bg-transparent outline-none placeholder:text-muted-foreground",
        )}
      />
    </div>
  );
}
