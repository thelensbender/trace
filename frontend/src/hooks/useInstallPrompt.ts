"use client";

import { useEffect } from "react";
import { create } from "zustand";

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const useInstallStore = create<{
  saved: InstallEvent | null;
  setSaved: (e: InstallEvent | null) => void;
}>((set) => ({
  saved: null,
  setSaved: (saved) => set({ saved }),
}));

// Call this ONCE, in registerSW.tsx. It catches the event and saves it.
export function useInstallListener() {
  const setSaved = useInstallStore((s) => s.setSaved);

  useEffect(() => {
    function onBeforeInstall(e: Event) {
      e.preventDefault();
      setSaved(e as InstallEvent);
    }
    function onInstalled() {
      setSaved(null);
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [setSaved]);
}

// Use this in the banner and the button.
export function useInstallPrompt() {
  const saved = useInstallStore((s) => s.saved);
  const setSaved = useInstallStore((s) => s.setSaved);

  async function install() {
    if (!saved) return;
    await saved.prompt();
    await saved.userChoice;
    setSaved(null);
  }

  return { canInstall: saved !== null, install };
}