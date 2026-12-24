import z from "zod";

// * roughly two hours of speech
const MAX_TRANSCRIPT_LENGTH = 100_000;

// * one schema for the form and the route, so both sides apply the same rules
export const transcriptSchema = z.object({
  transcript: z
    .string()
    .trim()
    .min(1, "Введите текст встречи, чтобы получить итоги")
    .max(
      MAX_TRANSCRIPT_LENGTH,
      `Текст длиннее ${MAX_TRANSCRIPT_LENGTH.toLocaleString("ru-RU")} символов. Сократите его или разделите на части`,
    ),
});

// * a model may answer "" instead of null when nothing was said
const optionalTextSchema = z
  .string()
  .trim()
  .nullish()
  .transform((value) => value || null);

const meetingTaskSchema = z.object({
  title: z.string().trim().min(1),
  assignee: optionalTextSchema,
  deadline: optionalTextSchema,
});

export const meetingSummarySchema = z.object({
  summary: z.string().trim().min(1),
  tasks: z.array(meetingTaskSchema),
});

export type TranscriptPayload = z.infer<typeof transcriptSchema>;
export type MeetingTask = z.infer<typeof meetingTaskSchema>;
export type MeetingSummary = z.infer<typeof meetingSummarySchema>;
