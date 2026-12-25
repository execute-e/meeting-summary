import {
  getPersonMarkers,
  type MeetingSummary,
} from "@/src/entities/meeting-summary";
import { cn } from "cn";
import { type Ref, useCallback, useMemo, useState } from "react";
import { markTranscript } from "../lib/mark-transcript";
import { ReadingStroke } from "./reading-stroke";

interface TranscriptMarksProps {
  ref: Ref<HTMLDivElement>;
  transcript: string;
  tasks?: MeetingSummary["tasks"];
  isReading: boolean;
  className: string;
}

const NO_TASKS: MeetingSummary["tasks"] = [];

// * a textarea can't style its text, so an invisible copy under it carries the
// * marks. The form keeps the scroll of both in step
export function TranscriptMarks({
  ref,
  transcript,
  tasks = NO_TASKS,
  isReading,
  className,
}: TranscriptMarksProps) {
  const parts = useMemo(
    () => markTranscript(transcript, tasks),
    [transcript, tasks],
  );
  const getPersonMarker = useMemo(() => getPersonMarkers(tasks), [tasks]);

  // * the stroke outlives the request to reach the end of the text, but after an
  // * error it stops at once: nothing was read
  const [isStrokeShown, setIsStrokeShown] = useState(false);
  const hasAnswer = tasks !== NO_TASKS;
  if (isReading && !isStrokeShown) setIsStrokeShown(true);
  if (!isReading && !hasAnswer && isStrokeShown) setIsStrokeShown(false);
  const hideStroke = useCallback(() => setIsStrokeShown(false), []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none overflow-hidden whitespace-pre-wrap text-transparent select-none",
        className,
      )}
    >
      {isStrokeShown ? (
        <ReadingStroke
          transcript={transcript}
          isDone={!isReading}
          onFinish={hideStroke}
        />
      ) : (
        parts.map(({ text, mark }, index) =>
          mark ? (
            <span
              key={index}
              className={cn(
                "marker-flat marker-draw",
                mark === "date" && "marker-date",
              )}
              style={mark === "person" ? getPersonMarker(text) : undefined}
            >
              {text}
            </span>
          ) : (
            text
          ),
        )
      )}
      {/* a div ignores the last line break, a textarea does not */}
      {"\u200b"}
    </div>
  );
}
