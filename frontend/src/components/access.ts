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