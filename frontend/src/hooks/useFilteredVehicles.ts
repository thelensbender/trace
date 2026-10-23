import { useMemo } from "react";
import { useTraceStore } from "@/store/useTraceStore"; // use your real path
import { filterVehicles } from "../../utils/filterVehicles"

export function useFilteredVehicles() {
  const vehicles = useTraceStore((s) => s.vehicles);
  const typeFilter = useTraceStore((s) => s.typeFilter);
  const routeFilter = useTraceStore((s) => s.routeFilter);

  return useMemo(
    () => filterVehicles(vehicles, typeFilter, routeFilter),
    [vehicles, typeFilter, routeFilter],
  );
}