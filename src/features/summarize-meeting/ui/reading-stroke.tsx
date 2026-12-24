const CHARS_PER_SECOND = 300;
const MIN_SECONDS = 2;
// * the stroke itself takes 80% of this, 96s, which is longer than a request may
// * last (maxDuration), so it never gets to the cut. A box with the whole of a
// * very long text is too slow to repaint
const MAX_SECONDS = 120;

interface ReadingStrokeProps {
  transcript: string;
}

// * one inline box, so its background runs through the real lines of the text in
// * reading order and skips the empty ones
export function ReadingStroke({ transcript }: ReadingStrokeProps) {
  const reachable = transcript.slice(0, MAX_SECONDS * CHARS_PER_SECOND);
  const seconds = Math.max(MIN_SECONDS, reachable.length / CHARS_PER_SECOND);

  return (
    <>
      <span
        className="marker-flat animate-reading"
        style={{ animationDuration: `${seconds}s` }}
      >
        {reachable}
      </span>
      {transcript.slice(reachable.length)}
    </>
  );
}
