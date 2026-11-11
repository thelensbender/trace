"use client";

import { FormEvent, useEffect, useState } from "react";
import { API_URL } from "@/components/access";
import GateShell, {
  ghostButton,
  inputClass,
  primaryButton,
} from "@/components/gateShell";
import VehicleManager from "@/components/vehicleManager";
import IndexingToggle from "@/components/indexingToggle";
import AccessToggle from "@/components/accessToggle";

type Stats = { connectedNow: number; totalVisits: number };

export default function AdminPage() {
  // Kept in memory only: refreshing the page asks for the password again
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [stats, setStats] = useState<Stats | null>(null);

  const [newCode, setNewCode] = useState("");
  const [codeMessage, setCodeMessage] = useState("");
  const [codeIsError, setCodeIsError] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load the numbers now and every 10 seconds while logged in
  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(`${API_URL}/api/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          setToken(null); // session expired
          return;
        }
        if (!res.ok) return;
        const data: Stats = await res.json();
        if (!cancelled) setStats(data);
      } catch {
        // keep showing the last numbers
      }
    }

    load();
    const id = setInterval(load, 10000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [token]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (loggingIn) return;
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.status === 401) {
        setLoginError("Wrong password");
      } else if (res.status === 429) {
        setLoginError("Too many attempts. Try again in a few minutes.");
      } else if (!res.ok) {
        setLoginError("Something went wrong. Try again.");
      } else {
        const data = await res.json();
        setPassword("");
        setToken(data.token);
      }
    } catch {
      setLoginError("Can't reach the server.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleChangeCode(e: FormEvent) {
    e.preventDefault();
    if (saving) return;
    setCodeMessage("");
    if (newCode.length < 10) {
      setCodeIsError(true);
      setCodeMessage("The code must be at least 10 characters.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API_URL}/api/admin/access-code`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code: newCode }),
      });
      if (res.status === 401) {
        setToken(null);
      } else if (!res.ok) {
        setCodeIsError(true);
        setCodeMessage("Could not save the code. Try again.");
      } else {
        setCodeIsError(false);
        setCodeMessage(
          "Code changed. Everyone who was unlocked is now signed out.",
        );
        setNewCode("");
      }
    } catch {
      setCodeIsError(true);
      setCodeMessage("Can't reach the server.");
    } finally {
      setSaving(false);
    }
  }

  if (!token) {
    return (
      <GateShell title="Admin" subtitle="Log in to manage Trace.">
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            autoComplete="off"
            className={inputClass}
          />
          {loginError && (
            <p role="alert" className="text-sm text-error">
              {loginError}
            </p>
          )}
          <button
            type="submit"
            disabled={loggingIn || password.length === 0}
            className={primaryButton}
          >
            {loggingIn ? "Checking..." : "Log in →"}
          </button>
        </form>
      </GateShell>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border bg-card px-8 py-4">
        <span className="text-sm font-bold">
          Trace <span className="font-medium text-muted">/ Admin</span>
        </span>
        <button onClick={() => setToken(null)} className={ghostButton}>
          Log out
        </button>
      </header>

      <div className="mx-auto flex max-w-3xl flex-col gap-6 p-6">
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="flex items-center gap-2 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-live" />
              Connected now
            </p>
            <p className="mt-2 text-4xl font-bold tracking-tight">
              {stats ? stats.connectedNow : "–"}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-sm text-muted">Total visits</p>
            <p className="mt-2 text-4xl font-bold tracking-tight">
              {stats ? stats.totalVisits : "–"}
            </p>
          </div>
        </section>
        {/* Switch indexing */}
        <IndexingToggle token={token} />

        {/* Access section */}
        <section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
          {/* Switch public access */}
          <AccessToggle token={token} />
          <div>
            <h2 className="text-lg font-bold">Change access code</h2>
            <p className="mt-1 text-sm text-muted">
              Everyone currently unlocked is signed out as soon as you save.
            </p>
            <form
              onSubmit={handleChangeCode}
              className="mt-5 flex flex-col gap-4"
            >
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="New code (at least 10 characters)"
                autoComplete="off"
                className={inputClass}
              />
              {codeMessage && (
                <p
                  role="alert"
                  className={`text-sm ${
                    codeIsError ? "text-error" : "text-live"
                  }`}
                >
                  {codeMessage}
                </p>
              )}
              <button
                type="submit"
                disabled={saving || newCode.length === 0}
                className={`${primaryButton} self-start`}
              >
                {saving ? "Saving..." : "Save new code"}
              </button>
            </form>
          </div>
        </section>
        <VehicleManager token={token} setToken={setToken} />
      </div>
    </main>
  );
}
