// hooks/useStops.ts
import { useMemo } from "react";
import { routePoint, useTraceStore } from "@/store/useTraceStore";
import { getDistanceToStop, getRouteProgress } from "../../../shared/routeMath";
// Adjust these two imports to match your project:
// import { getRouteProgress, getDistanceToStop } from "<path to shared/routeMath.js>";
// import type { routePoint } from "<path to your routePoint type>";

// 1. Stops the selected vehicle has NOT passed yet
export function useAllStops(): routePoint[] {
  const vehicles = useTraceStore((s) => s.vehicles);
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);

  return useMemo(() => {
    if (selectedVehicle === null) return [];
    const vehicle = vehicles[selectedVehicle];
    if (!vehicle || !vehicle.fullRoute) return [];

    const { progress } = getRouteProgress(
      vehicle.fullRoute,
      vehicle.distance,
      vehicle.speed,
    );
    return progress.remaining.filter((point: routePoint) => point.isStop);
  }, [vehicles, selectedVehicle]);
}

// 2. The stop in use: the manual pick if it's still valid, otherwise the nearest stop
export function useSelectedStop(): routePoint | null {
  const manualStop = useTraceStore((s) => s.manualStop);
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const nearestStop = useTraceStore((s) => s.nearestStop);
  const allStops = useAllStops();

  const isManualStopStillValid =
    manualStop !== null &&
    manualStop.vehicleId === selectedVehicle &&
    allStops.some((stop) => stop.stopName === manualStop.stop.stopName);

  return isManualStopStillValid ? manualStop.stop : (nearestStop ? nearestStop : allStops[0]);
}

// 3. Distance / ETA to the selected stop
export function useStopProgress() {
  const vehicles = useTraceStore((s) => s.vehicles);
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const selectedStop = useSelectedStop();

  return useMemo(() => {
    if (selectedStop === null || selectedVehicle === null) return null;
    const vehicle = vehicles[selectedVehicle];
    if (!vehicle) return null;

    return getDistanceToStop(
      vehicle.fullRoute,
      selectedStop,
      vehicle.distance,
      vehicle.speed,
    );
  }, [selectedStop, selectedVehicle, vehicles]);
}

export function useNextStops() {
  const vehicles = useTraceStore((s) => s.vehicles);

  return useMemo(() => {
    const result: { [id: string]: routePoint[] } = {};

    for (const [id, vehicle] of Object.entries(vehicles)) {
      if (!vehicle.fullRoute) continue;

      const { progress } = getRouteProgress(
        vehicle.fullRoute,
        vehicle.distance,
        vehicle.speed,
      );
      result[id] = progress.remaining.filter((p: routePoint) => p.isStop);
    }

    return result;
  }, [vehicles]);
}