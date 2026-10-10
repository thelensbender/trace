import { useMapEvent } from "react-leaflet";
import { useTraceStore } from "@/store/useTraceStore";

export default function MapClickHandler(): null {
  useMapEvent("click", (e) => {
    const target = e.originalEvent.target as HTMLElement;

    // Ignore clicks that came from a control button
    if (target.closest(".leaflet-control, .map-control")) return;

    useTraceStore.getState().setSelectedVehicle(null);
  });
  return null;
}