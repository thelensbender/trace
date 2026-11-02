"use client";

import { useEffect, useState } from "react";

const DISMISS_KEY = "trace-ios-install-dismissed";

function isIos() {
  const ua = navigator.userAgent;
  const phone = /iPhone|iPod/.test(ua);
  // Newer iPads report themselves as a Mac, so we also check for a touchscreen
  const ipad =
    /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return phone || ipad;
}

function isInstalled() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export default function IosInstallHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isIos() || isInstalled()) return;
    try {
      if (localStorage.getItem(DISMISS_KEY)) return;
    } catch {}
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Install Trace on iPhone"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl border border-border text-foreground bg-background p-4 shadow-lg"
    >
      <p className="text-sm font-semibold">Install Trace</p>
      <ol className="mt-2 list-decimal pl-5 text-xs opacity-80">
        <li>Tap the Share button (the square with an arrow) in Safari.</li>
        <li>Scroll down and tap &quot;Add to Home Screen&quot;.</li>
      </ol>
      <button
        onClick={dismiss}
        className="mt-3 w-full rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white"
      >
        Got it
      </button>
    </div>
  );
}