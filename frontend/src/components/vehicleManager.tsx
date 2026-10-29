"use client";

import { FormEvent, useEffect, useState } from "react";
import { API_URL } from "@/components/access";
import { ghostButton, inputClass, primaryButton } from "@/components/gateShell";

type Vehicle = {
  id: string;
  type: string;
  segments: string[];
  status: string;
};

type Props = { token: string; setToken: (token: string | null) => void };

async function adminFetch(
  token: string,
  setToken: (token: string | null) => void,
  path: string,
  options: RequestInit = {},
) {
  const res = await fetch(`${API_URL}/api/admin${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (res.status === 401) setToken(null); // session expired
  return res;
}

export default function VehicleManager({ token, setToken }: Props) {
  const [places, setPlaces] = useState<string[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const [id, setId] = useState("");
  const [type, setType] = useState("bus");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);

  function showMessage(text: string, error: boolean) {
    setMessage(text);
    setIsError(error);
  }

  // Places for the start/end boxes
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await adminFetch(token, setToken, "/places");
        if (!res.ok) return;
        const data: string[] = await res.json();
        if (!cancelled) setPlaces(data);
      } catch {
        // the boxes just stay empty
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [token, setToken]);

  // Running vehicles: now, every 5 seconds, and after a create or remove
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await adminFetch(token, setToken, "/vehicles");
        if (!res.ok) return;
        const data: Vehicle[] = await res.json();
        if (!cancelled) setVehicles(data);
      } catch {
        // keep showing the last list
      }
    }
    load();
    const timer = setInterval(load, 5000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [token, setToken, refreshKey]);

  async function handleBuildRoute() {
    showMessage("", false);
    try {
      const res = await adminFetch(token, setToken, "/random-trip");
      if (!res.ok) {
        showMessage("Could not build a route. Try again.", true);
        return;
      }
      const data: { start: string; end: string } = await res.json();
      setStart(data.start);
      setEnd(data.end);
    } catch {
      showMessage("Can't reach the server.", true);
    }
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    showMessage("", false);
    try {
      const res = await adminFetch(token, setToken, "/vehicles", {
        method: "POST",
        body: JSON.stringify({ id, type, start, end }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showMessage(data.error ?? "Could not create the vehicle.", true);
      } else {
        showMessage(`Vehicle ${data.id} created.`, false);
        setId("");
        setRefreshKey((k) => k + 1);
      }
    } catch {
      showMessage("Can't reach the server.", true);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove(vehicleId: string) {
    if (!window.confirm(`Remove ${vehicleId}?`)) return;
    showMessage("", false);
    try {
      const res = await adminFetch(
        token,
        setToken,
        `/vehicles/${encodeURIComponent(vehicleId)}`,
        { method: "DELETE" },
      );
      if (!res.ok) {
        showMessage("Could not remove that vehicle.", true);
        return;
      }
      setRefreshKey((k) => k + 1);
    } catch {
      showMessage("Can't reach the server.", true);
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-bold">Vehicles</h2>
      <p className="mt-1 text-sm text-muted">
        Pick where a new vehicle starts and ends. After that trip it keeps
        going on random routes.
      </p>

      <form onSubmit={handleCreate} className="mt-5 flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Vehicle ID (2-12 letters or numbers)"
            autoComplete="off"
            className={inputClass}
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={inputClass}
          >
            <option value="bus">Bus</option>
            <option value="keke">Keke</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <select
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className={inputClass}
          >
            <option value="">Start place</option>
            {places.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className={inputClass}
          >
            <option value="">End place</option>
            {places.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {message && (
          <p
            role="alert"
            className={`text-sm ${
              isError ? "text-error" : "text-live"
            }`}
          >
            {message}
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={handleBuildRoute} className={ghostButton}>
            Build a route for me
          </button>
          <button
            type="submit"
            disabled={busy || id.trim().length === 0 || !start || !end}
            className={primaryButton}
          >
            {busy ? "Creating..." : "Create vehicle"}
          </button>
        </div>
      </form>

      <h3 className="mt-8 text-sm font-bold">
        Running now ({vehicles.length})
      </h3>
      <ul className="mt-3 flex flex-col gap-2">
        {vehicles.length === 0 && (
          <li className="text-sm text-muted">
            No vehicles running.
          </li>
        )}
        {vehicles.map((v) => (
          <li
            key={v.id}
            className="flex items-center justify-between gap-4 rounded-xl border border-border px-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-bold">
                {v.id}{" "}
                <span className="font-medium text-muted">
                  {v.type} · {v.status}
                </span>
              </p>
              <p className="truncate text-xs text-muted">
                {v.segments.join(" + ")}
              </p>
            </div>
            <button onClick={() => handleRemove(v.id)} className={ghostButton}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}