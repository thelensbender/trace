"use client";

import { ChevronDown } from "lucide-react";
import { useTraceStore } from "@/store/useTraceStore";
import { useState } from "react";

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

  const stopNames = [
    "Campus Gate",
    "Local Government and Development Studies",
    "Central Technological and Laboratory Workshops(CTLW)",
    "Religious Ground",
    "Banking Area",
    "SUB Bus Stop 1",
    "SUB Bus Stop 2",
    "SUB",
    "Fajuyi Hall",
    "Moremi Hall",
    "Alumni Hall",
    "Awo Hall",
    "PG Hall",
    "Mozambique Hall",
    "Angola Hall",
    "ETF Hall",
    "Market",
  ];

  const routeChips = stopNames.map((name) => ({ label: name, value: name }));

  const [routesOpen, setRoutesOpen] = useState(false);

  const selectedRoutes = routeChips.filter((chip) =>
    routeFilter.includes(chip.value),
  );

  const routeLabel =
    selectedRoutes.length === 0
      ? "All routes"
      : selectedRoutes.length === 1
        ? selectedRoutes[0].label
        : `${selectedRoutes.length} routes selected`;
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
          {routeLabel}
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${routesOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div
          className={`absolute left-0 top-full z-1000 mt-2 w-52 rounded-2xl bg-card p-2 shadow-lg transition-[translate,opacity,visibility] duration-200 ease-out ${
            routesOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0"
          }`}
        >
          {routeChips.map((chip) => (
            <label
              key={chip.value}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-hardbg"
            >
              <input
                type="checkbox"
                checked={routeFilter.includes(chip.value)}
                onChange={() => toggleRouteFilter(chip.value)}
                className="h-4 w-4 accent-[#4F46E5]"
              />
              {chip.label}
            </label>
          ))}
        </div>
      </div>
    </nav>
  );
}
