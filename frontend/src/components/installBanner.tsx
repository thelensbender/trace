"use client";

import { useEffect, useState } from "react";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";

const DISMISS_KEY = "trace-install-dismissed";

export default function InstallBanner() {
  const { canInstall, install } = useInstallPrompt();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!canInstall) return;
    try {
      if (localStorage.getItem(DISMISS_KEY)) return;
    } catch {}
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, [canInstall]);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  }

  if (!canInstall || !visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Install Trace"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-border text-foreground bg-background p-4 shadow-lg"
    >
      <div className="flex-1">
        <p className="text-sm font-semibold">Install Trace</p>
        <p className="text-xs opacity-70">
          Add it to your home screen to open it like an app.
        </p>
      </div>
      <button onClick={dismiss} className="px-2 py-2 text-sm opacity-70 cursor-pointer border border-border rounded-xl">
        Not now
      </button>
      <button
        onClick={install}
        className="rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
      >
        Install
      </button>
    </div>
  );
}