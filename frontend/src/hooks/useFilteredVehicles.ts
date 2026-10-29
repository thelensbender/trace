import { useMemo } from "react";
import { useTraceStore } from "@/store/useTraceStore";
import { filterVehicles } from "../../utils/filterVehicles";
import { useNextStops } from "./useStops"; // adjust the path if needed

export function useFilteredVehicles() {
  const vehicles = useTraceStore((s) => s.vehicles);
  const typeFilter = useTraceStore((s) => s.typeFilter);
  const routeFilter = useTraceStore((s) => s.routeFilter);
  const nextStops = useNextStops();

  return useMemo(
    () => filterVehicles(vehicles, typeFilter, routeFilter, nextStops),
    [vehicles, typeFilter, routeFilter, nextStops],
  );
}