import type { MeetingSummary } from "@/src/entities/meeting-summary";

export interface TranscriptPart {
  text: string;
  mark: "person" | "date" | null;
}

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// * finds the people and dates of the summary in the source text. The model may
// * rephrase a date, then it is simply not marked
export function markTranscript(
  transcript: string,
  tasks: MeetingSummary["tasks"],
): TranscriptPart[] {
  const marks = new Map<string, "person" | "date">();
  for (const { assignee, deadline } of tasks) {
    if (deadline) marks.set(deadline.toLowerCase(), "date");
    if (assignee) marks.set(assignee.toLowerCase(), "person");
  }
  if (marks.size === 0) return [{ text: transcript, mark: null }];

  // * longer terms first, otherwise "Анна" wins over "Анна Петрова"
  const terms = [...marks.keys()]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|");
  // * \b knows only latin letters
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}])(${terms})(?![\\p{L}\\p{N}])`,
    "giu",
  );

  return transcript
    .split(pattern)
    .map((text, index) => ({
      text,
      // * split puts the captured terms at odd positions
      mark: index % 2 ? (marks.get(text.toLowerCase()) ?? null) : null,
    }))
    .filter(({ text }) => text);
}
