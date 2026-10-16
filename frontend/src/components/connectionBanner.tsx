"use client";

import { useTraceStore } from "@/store/useTraceStore";
import { Wifi, WifiOff } from "lucide-react";

export default function ConnectionBanner() {
  const isConnected = useTraceStore((s) => s.connectionStatus === "connected")
  const show = useTraceStore((s) => s.showBanner)

  if (!show) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex gap-2 justify-between md:justify-end lg:justify-center md:gap-6 items-center absolute top-0 inset-x-0 p-4 md:px-20 z-1100 w-full ${isConnected ? "bg-[#EFF8F4]" : "bg-[#FEF2F2]"}`}
    >
      <div className="flex items-center gap-4">
        {/* Icon for lost connection */}
        {!isConnected && <WifiOff color="#D64545"/>}
        {/* Icon for successful connection */}
        {isConnected && <Wifi color="#1E9E5A"/>}
        <p className={`flex flex-col sm:flex-row items-start sm:items-center text-base font-semibold ${isConnected ? "text-live" : "text-error"}`}>
          {isConnected ? "Reconnected" : "Connection Lost"}
          {!isConnected && <span className="text-sm text-muted font-normal pl-3">Trying to reconnect to server...</span>}
        </p>
      </div>
      {/* Spinner */}
      {!isConnected && <span
        aria-hidden="true"
        className="h-5 w-5 shrink-0 animate-spin rounded-full border-[3px] border-[#F6CDCD] border-t-error"
      />}
    </div>
  );
}
