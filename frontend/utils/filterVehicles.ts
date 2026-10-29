import { routePoint, vehicleData } from "@/store/useTraceStore";

export function filterVehicles(
  vehicles: Record<string, vehicleData>,
  typeFilter: "all" | "bus" | "keke",
  routeFilter: string[], // stop names; empty means "all stops"
  nextStops: Record<string, routePoint[]>,
) {
  return Object.fromEntries(
    Object.entries(vehicles).filter(
      ([id, v]) =>
        (typeFilter === "all" || v.type === typeFilter) &&
        (routeFilter.length === 0 ||
          (nextStops[id] ?? []).some((stop) =>
            routeFilter.includes(stop.stopName ?? ""),
          )),
    ),
  );
}