import { useEffect, useState } from "react";

import { getHelpOptions } from "@/services/help/get-help-options";
import type { HelpOptions } from "@/types/help";

let pending: Promise<HelpOptions> | null = null;

/** One request per page load. A failure can be retried by reloading. */
function loadOnce(): Promise<HelpOptions> {
  if (!pending) {
    pending = getHelpOptions().catch((error) => {
      pending = null;
      throw error;
    });
  }
  return pending;
}

export function useHelpOptions() {
  const [options, setOptions] = useState<HelpOptions | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    loadOnce()
      .then((loaded) => current && setOptions(loaded))
      .catch((err) => current && setError(err instanceof Error ? err.message : "Could not load the help form."));
    return () => {
      current = false;
    };
  }, []);

  return { options, error };
}