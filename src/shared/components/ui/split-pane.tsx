"use client";

import { useSplit } from "@/src/shared/hooks/useSplit";
import type { CSSProperties, ReactNode } from "react";

interface SplitPaneProps {
  /** Must leave a 0.75rem gap on its right side, the resizer lies in it */
  left: ReactNode;
  right: ReactNode;
  resizerLabel: string;
}

// * the panes come as props, so dragging doesn't render them again. Below lg they
// * stack and there is nothing to resize
export function SplitPane({ left, right, resizerLabel }: SplitPaneProps) {
  const { split, resizerProps } = useSplit();

  return (
    <div
      style={{ "--split": `${split}%` } as CSSProperties}
      className="relative flex flex-1 flex-col lg:grid lg:h-dvh lg:min-h-100 lg:flex-none lg:grid-cols-[var(--split)_minmax(0,1fr)]"
    >
      {left}
      {right}
      <div
        role="separator"
        tabIndex={0}
        aria-orientation="vertical"
        aria-label={resizerLabel}
        {...resizerProps}
        className="group absolute inset-y-3 left-(--split) hidden w-3 -translate-x-full cursor-col-resize touch-none items-center justify-center outline-none select-none lg:flex"
      >
        <div className="h-10 w-1 rounded-full bg-foreground/15 transition-colors group-hover:bg-foreground/40 group-focus-visible:bg-foreground group-active:bg-foreground/60" />
      </div>
    </div>
  );
}
