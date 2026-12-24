"use client";

import type {
  MeetingSummary,
  TranscriptPayload,
} from "@/src/entities/meeting-summary";
import { useTranscriptForm } from "../hooks/useTranscriptForm";
import { FormActions } from "./form-actions";
import { TranscriptField } from "./transcript-field";

const ERROR_ID = "transcript-error";

interface TranscriptFormProps {
  isPending: boolean;
  tasks?: MeetingSummary["tasks"];
  requestError: string | null;
  onSubmit: (payload: TranscriptPayload) => void;
}

export function TranscriptForm({
  isPending,
  tasks,
  requestError,
  onSubmit,
}: TranscriptFormProps) {
  const { field, transcript, fieldError, fillExample, submit } =
    useTranscriptForm(onSubmit);
  const error = fieldError ?? requestError;

  return (
    <form
      noValidate
      onSubmit={submit}
      // * the ring is outside, an inset one would be covered by the scrollbar
      className="flex min-h-0 flex-1 flex-col rounded-2xl bg-background ring-[0.5px] ring-foreground/10 transition-shadow has-[textarea:focus-visible]:ring-1 has-[textarea:focus-visible]:ring-foreground/45"
    >
      <TranscriptField
        field={field}
        transcript={transcript}
        tasks={tasks}
        isPending={isPending}
        isInvalid={Boolean(fieldError)}
        errorId={error ? ERROR_ID : undefined}
      />
      <FormActions
        isPending={isPending}
        canRetry={Boolean(requestError)}
        error={error}
        errorId={ERROR_ID}
        onFillExample={fillExample}
      />
    </form>
  );
}
