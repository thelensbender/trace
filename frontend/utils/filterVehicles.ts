import { vehicleData } from "@/store/useTraceStore";

export function filterVehicles(
  vehicles: Record<string, vehicleData>,
  typeFilter: "all" | "bus" | "keke",
  routeFilter: string[], // empty means "all routes"
) {
  return Object.fromEntries(
    Object.entries(vehicles).filter(
      ([, v]) =>
        (typeFilter === "all" || v.type === typeFilter) &&
        (routeFilter.length === 0 ||
          (v.segments ?? []).some((s) => routeFilter.includes(s))),
    ),
  );
}
