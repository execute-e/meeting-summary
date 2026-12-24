import {
  type TranscriptPayload,
  transcriptSchema,
} from "@/src/entities/meeting-summary";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { EXAMPLE_TRANSCRIPT } from "../const/example-transcript";

export function useTranscriptForm(
  onSubmit: (payload: TranscriptPayload) => void,
) {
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
