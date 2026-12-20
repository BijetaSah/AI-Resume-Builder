import { useEffect, useRef, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { saveResumeDraft } from "../utils/resumeStorage";
import type { ResumeFormValues } from "../types/resume";

const DELAY_MS = 600;

/**
 * Saves the form to localStorage shortly after the user stops typing.
 * Returns when the draft was last saved, for a "Saved" indicator.
 */
export default function useResumeAutosave(
  { watch, getValues }: UseFormReturn<ResumeFormValues>,
  initialSavedAt: Date | null,
) {
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(initialSavedAt);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const save = () => {
      window.clearTimeout(timer.current);
      timer.current = undefined;
      setLastSavedAt(saveResumeDraft(getValues()));
    };

    // Runs on every change; wait for a pause in typing before writing
    const subscription = watch(() => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(save, DELAY_MS);
    });

    // Don't lose the last few keystrokes if the tab is closed or the user navigates away
    const flush = () => timer.current !== undefined && save();
    window.addEventListener("pagehide", flush);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [watch, getValues]);

  return lastSavedAt;
}
