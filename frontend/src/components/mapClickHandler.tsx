import { useMapEvent } from "react-leaflet";

import { useTraceStore } from "@/store/useTraceStore";
export default function MapClickHandler(): null {
  useMapEvent('click', () => useTraceStore.getState().setSelectedVehicle(null));
  return null;
}