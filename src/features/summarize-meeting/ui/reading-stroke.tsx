import { useEffect, useRef } from "react";

const CHARS_PER_SECOND = 300;
const MIN_SECONDS = 2;
// * the stroke itself takes 80% of this, 96s, which is longer than a request may
// * last (maxDuration), so it never gets to the cut. A box with the whole of a
// * very long text is too slow to repaint
const MAX_SECONDS = 120;
const FINISH_MS = 500;

interface ReadingStrokeProps {
  transcript: string;
  isDone: boolean;
  onFinish: () => void;
}

// * one inline box, so its background runs through the real lines of the text in
// * reading order and skips the empty ones
export function ReadingStroke({
  transcript,
  isDone,
  onFinish,
}: ReadingStrokeProps) {
  const strokeRef = useRef<HTMLSpanElement>(null);
  const reachable = transcript.slice(0, MAX_SECONDS * CHARS_PER_SECOND);
  const seconds = Math.max(MIN_SECONDS, reachable.length / CHARS_PER_SECOND);

  // * the answer comes at any moment, so the stroke quickly runs to the end from
  // * where it is instead of breaking off in the middle of the text
  useEffect(() => {
    const stroke = strokeRef.current;
    if (!isDone || !stroke) return;

    const { backgroundSize, opacity, animationName } = getComputedStyle(stroke);
    // * no animation with prefers-reduced-motion
    const duration = animationName === "none" ? 0 : FINISH_MS;
    const finish = stroke.animate(
      [
        { backgroundSize, opacity },
        { backgroundSize: "100% 100%", opacity, offset: 0.7 },
        { backgroundSize: "100% 100%", opacity: 0 },
      ],
      { duration, fill: "forwards" },
    );
    finish.onfinish = onFinish;

    return () => finish.cancel();
  }, [isDone, onFinish]);

  return (
    <>
      <span
        ref={strokeRef}
        className="marker-flat animate-reading"
        style={{ animationDuration: `${seconds}s` }}
      >
        {reachable}
      </span>
      {transcript.slice(reachable.length)}
    </>
  );
}
