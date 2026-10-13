"use client";

import { useTraceStore } from "@/store/useTraceStore";
import { useAllStops, useSelectedStop } from "@/hooks/useStops";
import { X } from "lucide-react";

type StopListPickerProps = {
  open: boolean;
  onClose: () => void;
};

export default function StopListPicker({ open, onClose }: StopListPickerProps) {
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const nearestStop = useTraceStore((s) => s.nearestStop);
  const setManualStop = useTraceStore((s) => s.setManualStop);

  const allStops = useAllStops();
  const selectedStop = useSelectedStop();

  if (!open) return null;

  return (
    <div className="absolute right-5 top-40 rounded-2xl border border-slate-200 bg-white shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <h3 className="text-base font-bold text-slate-900">
          Choose a stop
        </h3>
        <div
          onClick={onClose}
          className="p-2 cursor-pointer rounded-full flex items-center text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          <X size={18}/>
        </div>
      </div>

      {/* List */}
      {allStops.length === 0 ? (
        <p className="bg-white px-4 pb-4 text-sm text-slate-600 ">
          No stops left ahead for this vehicle.
        </p>
      ) : (
        <ul
          role="listbox"
          aria-label="Upcoming stops"
          className="max-h-64 divide-y divide-slate-100 overflow-y-auto border-t border-slate-100"
        >
          {allStops.map((stop) => {
            const isSelected = selectedStop?.stopName === stop.stopName;
            const isNearest = nearestStop?.stopName === stop.stopName;

            return (
              <li key={stop.stopName}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    if (selectedVehicle === null) return;
                    setManualStop({ vehicleId: selectedVehicle, stop });
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? "bg-indigo-50"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <span className="flex flex-col">
                    <span
                      className={`text-sm font-semibold ${
                        isSelected
                          ? "text-indigo-700 "
                          : "text-slate-900"
                      }`}
                    >
                      {stop.stopName}
                    </span>
                    {isNearest && (
                      <span className="text-xs text-slate-600 ">
                        Nearest to you
                      </span>
                    )}
                  </span>

                  {isSelected && (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0 text-indigo-600 "
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}