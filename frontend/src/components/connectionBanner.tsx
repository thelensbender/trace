"use client";

import { useTraceStore } from "@/store/useTraceStore";
import { Wifi, WifiOff } from "lucide-react";

export default function ConnectionBanner() {
  const isConnected = useTraceStore((s) => s.connectionStatus === "connected");
  const show = useTraceStore((s) => s.showBanner);

  if (!show) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex gap-2 justify-between md:justify-end lg:justify-center md:gap-6 items-center absolute top-0 inset-x-0 p-4 md:px-20 z-1100 w-full transition-all duration-500 ease-out ${
        show
          ? "translate-y-0 scale-100 opacity-100"
          : "-translate-y-2 scale-95 opacity-0 pointer-events-none"
      } ${isConnected ? "bg-[#EFF8F4]" : "bg-[#FEF2F2]"}`}
    >
      <div
        key={isConnected ? "connected" : "lost"}
        className="flex w-full items-center justify-between gap-4 animate-[banner-content-in_300ms_ease-out] md:w-auto md:justify-end md:gap-6"
      >
        <div className="flex items-center gap-4">
          {isConnected ? <Wifi color="#1E9E5A" /> : <WifiOff color="#D64545" />}
          <p
            className={`flex flex-col sm:flex-row items-start sm:items-center text-base font-semibold ${isConnected ? "text-live" : "text-error"}`}
          >
            {isConnected ? "Reconnected" : "Connection Lost"}
            {!isConnected && (
              <span className="text-sm text-muted font-normal pl-3">
                Trying to reconnect to server...
              </span>
            )}
          </p>
        </div>
        <span
          aria-hidden="true"
          className={`flex shrink-0 items-center overflow-visible transition-all duration-5000 ease-out ${
            isConnected
              ? "w-0 -translate-x-4 opacity-0"
              : "w-5 translate-x-0 opacity-100"
          }`}
        >
          <span className="block h-5 w-5 shrink-0 animate-spin rounded-full border-[3px] border-[#F6CDCD] border-t-error" />
        </span>
      </div>
    </div>
  );
}
