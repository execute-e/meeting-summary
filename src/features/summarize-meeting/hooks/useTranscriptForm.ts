import {
  type TranscriptPayload,
  transcriptSchema,
} from "@/src/entities/meeting-summary";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { EXAMPLE_TRANSCRIPT } from "../const/example-transcript";

export function useTranscriptForm(
  onSubmit: (payload: TranscriptPayload) => void,
) {
  const {
    control,
    register,
    getValues,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<TranscriptPayload>({
    resolver: zodResolver(transcriptSchema),
    defaultValues: { transcript: "" },
  });
  const transcript = useWatch({ control, name: "transcript" });

  // * after a reload Firefox puts the text back before React starts. The form
  // * knows it, but useWatch does not, and the marks would be drawn on an empty
  // * text. setValue skips an equal value, reset always notifies
  useEffect(() => {
    const restored = getValues();
    if (restored.transcript) reset(restored);
  }, [getValues, reset]);

  const fillExample = () =>
    setValue("transcript", EXAMPLE_TRANSCRIPT, { shouldValidate: true });

  return {
    field: register("transcript"),
    transcript,
    fieldError: errors.transcript?.message,
    fillExample,
    submit: handleSubmit(onSubmit),
  };
}
