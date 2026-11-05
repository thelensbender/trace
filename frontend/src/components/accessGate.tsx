"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import { API_URL, saveToken, getToken, subscribeToken } from "./access";
import GateShell, { inputClass, primaryButton } from "./gateShell";
import WakeGate from "./wakeGate";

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

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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

  return (
    <WakeGate>
      <GateShell
        title="Enter access code"
        subtitle="Enter the access code you were given to continue."
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 select-none"
        >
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
    </WakeGate>
  );
}
