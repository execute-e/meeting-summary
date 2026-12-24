"use client";

import {
  type MeetingSummary,
  type TranscriptPayload,
  transcriptSchema,
} from "@/src/entities/meeting-summary";
import { Button } from "@/src/shared/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { type KeyboardEvent, type UIEvent, useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { EXAMPLE_TRANSCRIPT } from "../const/example-transcript";
import { TEXT_LAYOUT } from "../const/text-layout";
import { isSubmitKey } from "../lib/is-submit-key";
import { ReadingStrokes } from "./reading-strokes";
import { TranscriptMarks } from "./transcript-marks";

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
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TranscriptPayload>({
    resolver: zodResolver(transcriptSchema),
    defaultValues: { transcript: "" },
  });
  const transcript = useWatch({ control, name: "transcript" });
  const formRef = useRef<HTMLFormElement>(null);
  const marksRef = useRef<HTMLDivElement>(null);
  const fieldError = errors.transcript?.message;
  const error = fieldError ?? requestError;

  const fillExample = () =>
    setValue("transcript", EXAMPLE_TRANSCRIPT, { shouldValidate: true });

  // * after a paste the end is visible, but the reading strokes start at the top
  useEffect(() => {
    if (isPending) formRef.current?.querySelector("textarea")?.scrollTo(0, 0);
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
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      // * the ring is outside, an inset one would be covered by the scrollbar
      className="flex min-h-0 flex-1 flex-col rounded-2xl bg-background ring-[0.5px] ring-foreground/10 transition-shadow has-[textarea:focus-visible]:ring-1 has-[textarea:focus-visible]:ring-foreground/45"
    >
      <div className="relative h-[36svh] min-h-40 overflow-hidden rounded-t-2xl lg:h-auto lg:min-h-0 lg:flex-1">
        <TranscriptMarks
          ref={marksRef}
          transcript={transcript}
          tasks={tasks}
          className={TEXT_LAYOUT}
        />
        <textarea
          {...register("transcript")}
          aria-label="Текст встречи"
          onKeyDown={submitOnEnter}
          onScroll={syncMarks}
          readOnly={isPending}
          placeholder="Вставьте расшифровку или заметки"
          aria-invalid={Boolean(fieldError)}
          aria-describedby={error ? ERROR_ID : undefined}
          className={cn(
            TEXT_LAYOUT,
            "resize-none overflow-y-auto bg-transparent outline-none placeholder:text-muted-foreground",
          )}
        />
        {isPending && <ReadingStrokes />}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1 p-2 lg:justify-end lg:gap-2 lg:p-3">
        <Button
          type="submit"
          disabled={isPending}
          title="Enter. Новая строка: Shift + Enter"
          className="order-last grow lg:grow-0"
        >
          {isPending
            ? "Отмечаем главное…"
            : requestError
              ? "Повторить"
              : "Получить итоги"}
        </Button>
        {error ? (
          <p
            id={ERROR_ID}
            role="alert"
            className="min-w-0 flex-1 basis-full text-center text-sm text-destructive lg:basis-48 lg:pl-2 lg:text-left"
          >
            {error}
          </p>
        ) : (
          !isPending && (
            <Button
              variant="ghost"
              onClick={fillExample}
              className="grow lg:grow-0"
            >
              Вставить пример
            </Button>
          )
        )}
      </div>
    </form>
  );
}
