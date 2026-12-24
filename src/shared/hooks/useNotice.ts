import { useEffect, useState } from "react";

// * a short message that goes away on its own
export function useNotice(durationMs: number) {
  // * a new object for each call, so a repeated text is shown again
  const [notice, setNotice] = useState<{ id: number; text: string } | null>(
    null,
  );

  // * a timer and not animationend: with reduced motion there is no animation
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), durationMs);
    return () => clearTimeout(timer);
  }, [notice, durationMs]);

  const showNotice = (text: string) =>
    setNotice((previous) => ({ id: (previous?.id ?? 0) + 1, text }));

  return { notice, showNotice };
}
