"use client"

import { useTraceStore } from "@/store/useTraceStore";

// components/Logo.tsx
export default function LogoTextOnly({ size = 25 }: { size?: number }) {
  const isConnected = useTraceStore((s) => s.isConnected)
  return (
    <span className="logo" style={{ ["--logo-size" as string]: `${size}px` }}>
      <span className="logo-name">
        Trace
        <i className={`logo-dot ${isConnected ? "bg-live" :  "bg-error"}`} />
      </span>
    </span>
  );
}