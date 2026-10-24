"use client";
import { useEffect } from "react";
import { useTraceStore } from "@/store/useTraceStore";

export default function ThemeSync() {
  const appearance = useTraceStore((s) => s.appearance);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
      const dark =
        appearance === "dark" || (appearance === "system" && mq.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };

    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [appearance]);

  return null;
}