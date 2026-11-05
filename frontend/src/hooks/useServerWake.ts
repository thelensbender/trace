"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/components/access";

type WakeStatus = "waking" | "awake" | "failed";

export function useServerWake() {
  const [status, setStatus] = useState<WakeStatus>("waking");
  const [attempt, setAttempt] = useState(0); // retry() bumps this to restart

  useEffect(() => {
    let cancelled = false; // set to true when the component goes away

    async function check() {
      const deadline = Date.now() + 90_000; // give up after 90 seconds

      while (!cancelled && Date.now() < deadline) {
        try {
          const res = await fetch(`${API_URL}/api/health`, {
            signal: AbortSignal.timeout(8000), // one request waits 8s at most
          });
          if (res.ok) {
            if (!cancelled) setStatus("awake");
            return; // done, stop looping
          }
        } catch {
          // no answer yet, which is normal while the server boots
        }
        // pause 2 seconds before the next try
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }

      if (!cancelled) setStatus("failed");
    }

    check();

    return () => {
      cancelled = true; // stops the loop if the component unmounts
    };
  }, [attempt]);

  function retry() {
    setStatus("waking");
    setAttempt((n) => n + 1);
  }

  return { status, retry };
}