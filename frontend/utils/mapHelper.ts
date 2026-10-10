import type { Map as LeafletMap, LatLngExpression } from "leaflet";

export function flyToWithOffset(
  map: LeafletMap,
  target: LatLngExpression,
  zoom: number,
  offsetY: number, // pixels to shift the target upward
) {
  const point = map.project(target, zoom); // lat/lng -> pixel position at this zoom
  point.y += offsetY;                      // move the aim point down
  const newCenter = map.unproject(point, zoom); // pixel position -> lat/lng
  map.flyTo(newCenter, zoom);
}