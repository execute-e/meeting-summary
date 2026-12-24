import type { MeetingSummary } from "@/src/entities/meeting-summary";
import { cn } from "cn";
import { type Ref, useMemo } from "react";
import { markTranscript } from "../lib/mark-transcript";

interface TranscriptMarksProps {
  ref: Ref<HTMLDivElement>;
  transcript: string;
  tasks?: MeetingSummary["tasks"];
  className: string;
}

const NO_TASKS: MeetingSummary["tasks"] = [];

// * a textarea can't style its text, so an invisible copy under it carries the
// * marks. The form keeps the scroll of both in step
export function TranscriptMarks({
  ref,
  transcript,
  tasks = NO_TASKS,
  className,
}: TranscriptMarksProps) {
  const parts = useMemo(
    () => markTranscript(transcript, tasks),
    [transcript, tasks],
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none overflow-hidden whitespace-pre-wrap text-transparent select-none",
        className,
      )}
    >
      {parts.map(({ text, mark }, index) =>
        mark ? (
          <span
            key={index}
            className={cn(
              "marker-flat marker-draw",
              mark === "date" && "marker-date",
            )}
          >
            {text}
          </span>
        ) : (
          text
        ),
      )}
      {/* a div ignores the last line break, a textarea does not */}
      {"\u200b"}
    </div>
  );
}
