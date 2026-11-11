import { getSetting } from "./settings.js";

// The gate is ON unless it was explicitly switched off.
// A missing or odd value counts as ON, so the app is never opened by accident.
export async function isGateEnabled() {
  const value = await getSetting("access_gate_enabled");
  return value !== "false";
}