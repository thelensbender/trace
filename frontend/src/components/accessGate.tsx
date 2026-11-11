"use client";

import { FormEvent, useEffect, useState, useSyncExternalStore } from "react";
import {
  API_URL,
  saveToken,
  getToken,
  subscribeToken,
  countPublicVisit,
} from "./access";
import GateShell, { inputClass, primaryButton } from "./gateShell";

export default function AccessGate({
  children,
}: {
  children: React.ReactNode;
}) {
  // null while rendering on the server, then true/false in the browser
  const hasToken = useSyncExternalStore(
    subscribeToken,
    () => getToken() !== null,
    () => null,
  );

  // null = still asking the server, true = code needed, false = app is public
  const [gateOn, setGateOn] = useState<boolean | null>(null);

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Ask once, and again whenever the token changes (lock() or a new code)
  useEffect(() => {
    let cancelled = false;

    function check() {
      fetch(`${API_URL}/api/access/status`, { cache: "no-store" })
        .then((res) => {
          if (!res.ok) throw new Error("bad status");
          return res.json();
        })
        .then((data) => {
          if (cancelled) return;
          const on = data.gateEnabled !== false;
          setGateOn(on);
          // public and no code entered: count this visit
          if (!on && getToken() === null) countPublicVisit();
        })
        .catch(() => {
          if (!cancelled) setGateOn(true); // can't tell: stay locked
        });
    }

    check();
    const unsubscribe = subscribeToken(check);
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/access/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (res.status === 401) {
        setError("Wrong code");
      } else if (res.status === 429) {
        setError("Too many attempts. Try again in a few minutes.");
      } else if (!res.ok) {
        setError("Something went wrong. Try again.");
      } else {
        const data = await res.json();
        setCode("");
        saveToken(data.token); // this also opens the gate
      }
    } catch {
      setError("Can't reach the server.");
    } finally {
      setBusy(false);
    }
  }

  if (hasToken === null) return null;
  if (hasToken) return <>{children}</>;
  if (gateOn === null) return null;
  if (!gateOn) return <>{children}</>;

  return (
    <GateShell
      title="Enter access code"
      subtitle="Enter the access code you were given to continue."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 select-none">
        <input
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Access code"
          autoComplete="off"
          className={inputClass}
        />
        {error && (
          <p role="alert" className="text-sm text-error">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || code.length === 0}
          className={primaryButton}
        >
          {busy ? "Checking..." : "Continue →"}
        </button>
      </form>
    </GateShell>
  );
}
