"use client";

import { useEffect, useState } from "react";
import Toggle from "./toggleButton";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function IndexingToggle({ token }: { token: string }) {
  const [allow, setAllow] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    fetch(`${API}/api/admin/indexing`)
      .then((r) => r.json())
      .then((d) => setAllow(d.allowIndexing === true))
      .catch(() => setError("Could not load the setting."))
      .finally(() => setLoading(false));
  }, []);

  async function toggle() {
    const next = !allow;
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`${API}/api/admin/indexing`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ allowIndexing: next }),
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
        <h3 className="text-lg font-bold">Search engines</h3>
        <p className="mt-1 text-sm text-muted">
          {allow
            ? "Google can index Trace."
            : "Trace is hidden from search engines."}
        </p>
      </div>
      {error && <p className="text-error">{error}</p>}
      <Toggle toggleDetails={toggleDetails} enabled={allow} />
    </section>
  );
}
