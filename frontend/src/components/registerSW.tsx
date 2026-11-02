"use client";

import { useEffect } from "react";
import { useInstallListener } from "@/hooks/useInstallPrompt";

export default function RegisterSW() {
  useInstallListener();
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return;

    navigator.serviceWorker.register("/sw.js");
  }, []);

  return null;
}
