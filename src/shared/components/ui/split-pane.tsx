"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useState,
} from "react";

const DEFAULT_SPLIT = 40;
const MIN_SPLIT = 30;
const MAX_SPLIT = 65;
const KEY_STEP = 2;

const clamp = (value: number) =>
  Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, value));

interface SplitPaneProps {
  /** Must leave a 0.75rem gap on its right side, the resizer lies in it */
  left: ReactNode;
  right: ReactNode;
  resizerLabel: string;
}

// * the panes come as props, so dragging doesn't render them again. Below lg they
// * stack and there is nothing to resize
export function SplitPane({ left, right, resizerLabel }: SplitPaneProps) {
  const [split, setSplit] = useState(DEFAULT_SPLIT);

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button === 0) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const resizer = event.currentTarget;
    const container = resizer.parentElement;
    if (!container || !resizer.hasPointerCapture(event.pointerId)) return;

    const { left, width } = container.getBoundingClientRect();
    // * the split is the right edge of the resizer, the pointer holds its middle
    const edge = event.clientX - left + resizer.offsetWidth / 2;
    setSplit(clamp((edge / width) * 100));
  };

  const resizeWithKeys = (event: KeyboardEvent) => {
    const next = {
      ArrowLeft: split - KEY_STEP,
      ArrowRight: split + KEY_STEP,
      Home: MIN_SPLIT,
      End: MAX_SPLIT,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setSplit(clamp(next));
  };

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
        aria-valuenow={Math.round(split)}
        aria-valuemin={MIN_SPLIT}
        aria-valuemax={MAX_SPLIT}
        onPointerDown={startDrag}
        onPointerMove={drag}
        onDoubleClick={() => setSplit(DEFAULT_SPLIT)}
        onKeyDown={resizeWithKeys}
        className="group absolute inset-y-3 left-(--split) hidden w-3 -translate-x-full cursor-col-resize touch-none items-center justify-center outline-none select-none lg:flex"
      >
        <div className="h-10 w-1 rounded-full bg-foreground/15 transition-colors group-hover:bg-foreground/40 group-focus-visible:bg-foreground group-active:bg-foreground/60" />
      </div>
    </div>
  );
}
