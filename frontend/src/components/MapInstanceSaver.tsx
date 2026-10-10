import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { useTraceStore } from "@/store/useTraceStore";

export default function MapInstanceSaver(): null {
  const map = useMap();

  useEffect(() => {
    useTraceStore.getState().setMap(map);
    return () => useTraceStore.getState().setMap(null);
  }, [map]);

  return null;
}