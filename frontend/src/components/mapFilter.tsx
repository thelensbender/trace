"use client";

import { ChevronDown } from "lucide-react";
import { useTraceStore } from "@/store/useTraceStore";
import { useState } from "react";

const stopGroups = [
  {
    name: "Gate road",
    stops: [
      "Campus Gate",
      "Local Government and Development Studies",
      "Central Technological and Laboratory Workshops(CTLW)",
      "Religious Ground",
      "Banking Area",
    ],
  },
  { name: "SUB", stops: ["SUB Bus Stop 1", "SUB Bus Stop 2", "Opposite SUB"] },
  {
    name: "Halls",
    stops: [
      "Fajuyi Hall",
      "Moremi Hall",
      "Alumni Hall",
      "Awo Hall",
      "PG Hall",
      "Mozambique Hall",
      "Angola Hall",
    ],
  },
  { name: "Market", stops: ["ETF Hall", "Market"] },
];

export default function MapFilter() {
  const isFullScreen = useTraceStore((s) => s.isFullScreen);
  const typeFilter = useTraceStore((s) => s.typeFilter);
  const routeFilter = useTraceStore((s) => s.routeFilter);
  const setTypeFilter = useTraceStore((s) => s.setTypeFilter);
  const toggleRouteFilter = useTraceStore((s) => s.toggleRouteFilter);
  const resetFilters = useTraceStore((s) => s.resetFilters);

  const typeChips = [
    { label: "All", value: "all" },
    { label: "Bus", value: "bus" },
    { label: "Keke", value: "keke" },
  ] as const;

  const [routesOpen, setRoutesOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const routeLabel =
    routeFilter.length === 0
      ? "All stops"
      : routeFilter.length === 1
        ? routeFilter[0]
        : `${routeFilter.length} stops selected`;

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
                : "bg-card text-foreground"
            }
          `}
        >
          {chip.label}
        </button>
      ))}

      <div className="relative">
        <button
          onClick={() => setRoutesOpen((open) => !open)}
          aria-expanded={routesOpen}
          className="flex justify-center bg-card text-foreground items-center gap-1 text-xs xl:text-sm cursor-pointer px-4 py-1.5 rounded-full"
        >
          <span className="max-w-32 truncate">{routeLabel}</span>
          <ChevronDown
            size={16}
            className={`shrink-0 transition-transform duration-200 ${routesOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div
          className={`absolute -left-15 top-full z-1000 mt-2 max-h-80 w-64 overflow-y-auto rounded-2xl bg-card p-2 shadow-lg transition-[translate,opacity,visibility] duration-200 ease-out ${
            routesOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0"
          }`}
        >
          {stopGroups.map((group) => {
            const isOpen = openGroup === group.name;
            const ticked = group.stops.filter((s) =>
              routeFilter.includes(s),
            ).length;

            return (
              <div key={group.name}>
                <button
                  onClick={() => setOpenGroup(isOpen ? null : group.name)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold hover:bg-hardbg"
                >
                  <span className="flex items-center gap-2">
                    {group.name}
                    {ticked > 0 && (
                      <span className="rounded-full bg-brand px-2 text-xs text-white">
                        {ticked}
                      </span>
                    )}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isOpen &&
                  group.stops.map((stop) => (
                    <label
                      key={stop}
                      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 pl-6 text-sm hover:bg-hardbg"
                    >
                      <input
                        type="checkbox"
                        checked={routeFilter.includes(stop)}
                        onChange={() => toggleRouteFilter(stop)}
                        className="h-4 w-4 shrink-0 accent-[#4F46E5]"
                      />
                      {stop}
                    </label>
                  ))}
              </div>
            );
          })}
          <button
            onClick={() => resetFilters()}
            className="flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-5 py-3 gap-2 text-white text-xs sm:text-sm md:text-base transition-all duration-150 hover:bg-brandHover active:scale-85"
          >
            Clear route filter
          </button>
        </div>
      </div>
    </nav>
  );
}
