"use client";

import { ChevronDown } from "lucide-react";
import { useTraceStore } from "@/store/useTraceStore";

export default function MapFilter() {
  const isFullScreen = useTraceStore((s) => s.isFullScreen);
  const typeFilter = useTraceStore((s) => s.typeFilter);
  const routeFilter = useTraceStore((s) => s.routeFilter);
  const setTypeFilter = useTraceStore((s) => s.setTypeFilter);
  const toggleRouteFilter = useTraceStore((s) => s.toggleRouteFilter);

  const typeChips = [
    { label: "All", value: "all" },
    { label: "Bus", value: "bus" },
    { label: "Keke", value: "keke" },
  ] as const;
  return (
    <nav
      className={`absolute top-3 left-3 ${isFullScreen ? "lg:left-10" : "md:left-110"} flex gap-2 items-center z-1000`}
    >
      {typeChips.map((chip) => (
        <button
          key={chip.value}
          onClick={() => {
            setTypeFilter(chip.value);
            useTraceStore.getState().setSelectedVehicle(null);
          }}
          className={`flex justify-center items-center gap-1 text-xs xl:text-sm cursor-pointer px-4 py-1.5 rounded-full
            ${
              typeFilter === chip.value
                ? "bg-brand text-white"
                : "bg-white text-black"
            }
          `}
        >
          {chip.label}
        </button>
      ))}
      <button
        // onClick={() => setTypeFilter(chip.value)}
        className={`flex justify-center bg-white text-black items-center gap-1 text-xs xl:text-sm cursor-pointer px-4 py-1.5 rounded-full
          `}
      >
        All routes
        <ChevronDown size={14} />
      </button>
    </nav>
  );
}
