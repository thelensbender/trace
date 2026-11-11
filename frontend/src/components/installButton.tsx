"use client";

import { useInstallPrompt } from "@/hooks/useInstallPrompt";

export default function InstallButton() {
  const { canInstall, install } = useInstallPrompt();

  // Not installable (or already installed): show nothing at all
  if (!canInstall) return null;
  return (
    <button
      onClick={install}
      className="w-full rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white cursor-pointer hover:brand-hover active:scale-95 transition-all duration-150"
    >
      Install app
    </button>
  );
}