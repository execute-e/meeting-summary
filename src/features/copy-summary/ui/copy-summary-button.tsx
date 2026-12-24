"use client";

import {
  formatSummary,
  type MeetingSummary,
} from "@/src/entities/meeting-summary";
import { Button } from "@/src/shared/components/ui/button";
import { useNotice } from "@/src/shared/hooks/useNotice";

// * equal to the duration of animate-notice
const NOTICE_MS = 1600;

interface CopySummaryButtonProps {
  summary: MeetingSummary;
}

export function CopySummaryButton({ summary }: CopySummaryButtonProps) {
  const { notice, showNotice } = useNotice(NOTICE_MS);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(formatSummary(summary));
      showNotice("Скопировано");
    } catch {
      showNotice("Не удалось скопировать");
    }
  };

  return (
    <div className="relative inline-flex">
      <Button variant="link" onClick={copy}>
        Скопировать
      </Button>
      <span
        role="status"
        className="pointer-events-none absolute right-0 bottom-full text-sm whitespace-nowrap"
      >
        {notice && (
          <span key={notice.id} className="block animate-notice">
            {notice.text}
          </span>
        )}
      </span>
    </div>
  );
}
