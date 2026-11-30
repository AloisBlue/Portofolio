import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_SECTION, isSectionId, type SectionId } from "../sections/registry";

export interface NavigateOptions {
  /** Move keyboard focus to the new section's heading once it appears. */
  focusContent?: boolean;
}

export type Navigate = (id: SectionId, options?: NavigateOptions) => void;

/** Reads the section from the URL hash. Unknown or empty hashes fall back to Home. */
function readHash(): SectionId {
  const hash = window.location.hash.replace(/^#/, "");
  return isSectionId(hash) ? hash : DEFAULT_SECTION;
}

/**
 * Keeps the active section in React state and in the URL hash.
 * - navigate() switches section without a page load and adds a history entry.
 * - Back / Forward and hand-edited hashes switch the section too.
 */
export function useHashSection() {
  const [active, setActive] = useState<SectionId>(readHash);
  const pendingFocus = useRef(false);

  useEffect(() => {
    const sync = () => {
      const next = readHash();
      setActive((prev) => {
        if (prev !== next) pendingFocus.current = true;
        return next;
      });
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const navigate = useCallback<Navigate>((id, options = {}) => {
    pendingFocus.current = options.focusContent ?? false;
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
    setActive(id);
  }, []);

  /** Returns true once if the last switch asked for focus to move into the content. */
  const takeFocusRequest = useCallback(() => {
    const wanted = pendingFocus.current;
    pendingFocus.current = false;
    return wanted;
  }, []);

  return { active, navigate, takeFocusRequest };
}
