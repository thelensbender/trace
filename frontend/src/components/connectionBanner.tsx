"use client";

import { WifiOff } from "lucide-react";

type ConnectionBannerProps = {
  show: boolean;
};

export default function ConnectionBanner({ show }: ConnectionBannerProps) {
  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex gap-2 justify-between md:justify-end lg:justify-center md:gap-6 items-center bg-[#FEF2F2] absolute top-0 inset-x-0 p-4 md:px-20 z-1100 w-full"
    >
      <div className="flex items-center gap-4">
        <WifiOff color="#D64545"/>
        <p className="flex flex-col sm:flex-row items-start sm:items-center text-error text-base font-semibold">
          Connection Lost
          <span className="text-sm text-muted font-normal pl-3">Trying to reconnect to server...</span>
        </p>
      </div>
      {/* Spinner */}
      <span
        aria-hidden="true"
        className="h-5 w-5 shrink-0 animate-spin rounded-full border-[3px] border-[#F6CDCD] border-t-error"
      />
    </div>
  );
}
