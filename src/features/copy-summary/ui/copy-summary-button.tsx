"use client";

import {
  formatSummary,
  type MeetingSummary,
} from "@/src/entities/meeting-summary";
import { Button } from "@/src/shared/components/ui/button";
import { useState } from "react";

type CopyStatus = "idle" | "copied" | "failed";

const LABELS: Record<CopyStatus, string> = {
  idle: "Скопировать",
  copied: "Скопировано",
  failed: "Не удалось скопировать",
};

interface CopySummaryButtonProps {
  summary: MeetingSummary;
}

export function CopySummaryButton({ summary }: CopySummaryButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(formatSummary(summary));
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <Button variant="link" onClick={copy} onBlur={() => setStatus("idle")}>
      <span aria-live="polite">{LABELS[status]}</span>
    </Button>
  );
}
