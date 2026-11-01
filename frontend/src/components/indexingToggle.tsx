"use client";

import { useEffect, useState } from "react";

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
      <button
        type="button"
        onClick={toggle}
        disabled={loading || saving}
        role="switch"
        aria-checked={allow}
        className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
          allow ? "bg-brand" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-hardbg transition-transform ${
            allow ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </section>
  );
}
