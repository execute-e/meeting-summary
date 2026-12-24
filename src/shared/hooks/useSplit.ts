import { type KeyboardEvent, type PointerEvent, useState } from "react";

const DEFAULT_SPLIT = 40;
const MIN_SPLIT = 30;
const MAX_SPLIT = 65;
const KEY_STEP = 2;

const clamp = (value: number) =>
  Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, value));

// * the width of the left pane in percent and the handlers of its resizer
export function useSplit() {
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

  return {
    split,
    resizerProps: {
      "aria-valuenow": Math.round(split),
      "aria-valuemin": MIN_SPLIT,
      "aria-valuemax": MAX_SPLIT,
      onPointerDown: startDrag,
      onPointerMove: drag,
      onDoubleClick: () => setSplit(DEFAULT_SPLIT),
      onKeyDown: resizeWithKeys,
    },
  };
}
