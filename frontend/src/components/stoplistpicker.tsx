"use client";

import { useTraceStore } from "@/store/useTraceStore";
import { useAllStops, useSelectedStop } from "@/hooks/useStops";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

type StopListPickerProps = {
  open: boolean;
  onClose: () => void;
};

export default function StopListPicker({ open, onClose }: StopListPickerProps) {
  const pickerRef = useRef<HTMLDivElement>(null);

  // To close the list when user makes any clicks
  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      console.log("outside check", event.target);
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose, open]);

  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const nearestStop = useTraceStore((s) => s.nearestStop);
  const setManualStop = useTraceStore((s) => s.setManualStop);

  const allStops = useAllStops();
  const selectedStop = useSelectedStop();

  if (!open) return null;

  return (
    <div
      ref={pickerRef}
      className="absolute z-10 right-0 top-0 rounded-2xl border border-border bg-card shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center gap-2 justify-between px-4 py-3">
        <h3 className="text-base font-bold text-foreground">Choose a stop</h3>
        <div
          onClick={onClose}
          className="p-1 rounded-full bg-card cursor-pointer flex items-center text-xs font-medium text-muted hover:bg-cardHover"
        >
          <X size={18} />
        </div>
      </div>

      {/* List */}
      {allStops.length === 0 ? (
        <p className="bg-card px-4 pb-4 text-sm text-muted">
          No stops left ahead for this vehicle.
        </p>
      ) : (
        <ul
          role="listbox"
          aria-label="Upcoming stops"
          className="max-h-64 divide-y divide-border overflow-y-auto border-t border-border"
        >
          {allStops.map((stop, index) => {
            const isSelected = selectedStop?.stopName === stop.stopName;
            const isNearest = nearestStop?.stopName === stop.stopName;

            return (
              <li key={`${stop.stopName}-${index}`}>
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
                      ? "bg-hardgbg"
                      : "hover:bg-background cursor-pointer"
                  }`}
                >
                  <span className="flex flex-col">
                    <span
                      className={`text-sm font-semibold text-foreground"
                      }`}
                    >
                      {stop.stopName}
                    </span>
                    {isNearest && (
                      <span className="text-xs text-muted">Nearest to you</span>
                    )}
                  </span>

                  {isSelected && (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0 text-brand"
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
