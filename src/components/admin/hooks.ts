import { useCallback, useEffect, useRef, useState } from "react";

/** Tracks a transient "saved" flag used for feedback after a save action. */
export function useSavedFeedback(durationMs = 2200) {
  const [saved, setSaved] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const notify = useCallback(() => {
    setSaved(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaved(false), durationMs);
  }, [durationMs]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { saved, notify };
}
