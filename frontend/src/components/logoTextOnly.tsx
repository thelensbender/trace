"use client";

import { useTraceStore } from "@/store/useTraceStore";
import Link from "next/link";

// components/Logo.tsx
export default function LogoTextOnly({ size = 25 }: { size?: number }) {
  const status = useTraceStore((s) => s.connectionStatus);
  const offline = status === "disconnected";
  return (
    <Link href="/" className="logo" style={{ ["--logo-size" as string]: `${size}px` }}>
      <span className="logo-name">
        Trace
        <span
          className="logo-dot"
          title={offline ? "Offline" : "Live"}
          aria-label={offline ? "Offline" : "Live"}
        >
          {/* Ping layer: fills the dot, remounts on every status change */}
          {status !== "idle" && (
            <span
              key={status}
              className={`absolute inset-0 rounded-full opacity-75 animate-ping [animation-iteration-count:2] ${
                offline ? "bg-error" : "bg-live"
              }`}
            />
          )}

          {/* Steady dot color */}
          <span
            className={`absolute inset-0 rounded-full transition-colors ${
              offline ? "bg-error" : "bg-live"
            }`}
          />
        </span>
      </span>
    </Link>
  );
}
