import { cn } from "cn";
import { TEXT_LAYOUT } from "../const/text-layout";

const STROKE_WIDTHS = ["96%", "88%", "93%", "71%", "95%", "84%", "90%", "58%"];
const STROKE_DELAY_MS = 380;

// * lies over the textarea and repeats its padding and line height (1lh), so the
// * marker goes along the lines of the user's own text
export function ReadingStrokes() {
  return (
    <div
      aria-hidden
      className={cn(
        TEXT_LAYOUT,
        "pointer-events-none overflow-hidden mix-blend-multiply",
      )}
    >
      {STROKE_WIDTHS.map((width, index) => (
        <div
          key={width}
          className="h-[1lh] origin-left animate-reading border-y-2 border-transparent bg-marker bg-clip-padding"
          style={{ width, animationDelay: `${index * STROKE_DELAY_MS}ms` }}
        />
      ))}
    </div>
  );
}
