"use client";

import { useEffect, useState } from "react";
import Toggle from "./toggleButton";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function AccessToggle({ token }: { token: string }) {
  // allow = the app is public (the access gate is OFF)
  const [allow, setAllow] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/api/access/status`, { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d) => setAllow(d.gateEnabled === false))
      .catch(() => setError("Could not load the setting."))
      .finally(() => setLoading(false));
  }, []);

  async function toggle() {
    const next = !allow;
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`${API}/api/admin/access-gate`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        // public = gate off
        body: JSON.stringify({ gateEnabled: !next }),
      });
      if (!res.ok) throw new Error();
      setAllow(next);
    } catch {
      setError("Could not save. Try again.");
    } finally {
      setSaving(false);
    }
  }

  const toggleDetails = {
    type: "button" as const,
    onClick: toggle,
    disabled: loading || saving,
    role: "switch",
    "aria-checked": allow,
  };

  return (
    <section className="flex items-center justify-between rounded-2xl border border-border bg-card p-6">
      <div>
        <h3 className="text-lg font-bold">Public Access</h3>
        <p className="mt-1 text-sm text-muted">
          {allow
            ? "Anyone can open Trace. No access code needed."
            : "Visitors need the access code to enter."}
        </p>
        {error && <p className="mt-2 text-sm text-error">{error}</p>}
      </div>
      <Toggle toggleDetails={toggleDetails} enabled={allow} />
    </section>
  );
}