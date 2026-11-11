export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const KEY = "trace_access_token";
const CHANGE_EVENT = "trace:token-changed";

export function getToken(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function saveToken(token: string) {
  try {
    localStorage.setItem(KEY, token);
  } catch {}
  notify();
}

// Forget the token; the gate shows the code screen again
export function lock() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  notify();
}

// Lets React follow token changes (this tab, and other tabs via "storage")
export function subscribeToken(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const VISIT_KEY = "trace_visit_counted";
const VISIT_WINDOW_MS = 24 * 60 * 60 * 1000;

// Public mode: count this browser once a day
export function countPublicVisit() {
  try {
    const last = Number(localStorage.getItem(VISIT_KEY) ?? 0);
    if (Date.now() - last < VISIT_WINDOW_MS) return;
    // mark it first so two quick renders can't both count
    localStorage.setItem(VISIT_KEY, String(Date.now()));
  } catch {
    return;
  }
  fetch(`${API_URL}/api/access/visit`, { method: "POST" }).catch(() => {});
}