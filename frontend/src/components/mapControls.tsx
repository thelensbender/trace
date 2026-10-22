"use client";

import {
  CircleQuestionMark,
  LocateFixed,
  Maximize,
  Shrink,
  Minus,
  Plus,
} from "lucide-react";
import { useMap } from "react-leaflet";
import { useTraceStore } from "@/store/useTraceStore";
import { getUserLocation } from "../../utils/geolocation";
import Legend from "./legend";

export default function MapControls() {
  const map = useMap();
  const userLocation = useTraceStore((s) => s.userLocation);
  const isFullScreen = useTraceStore((s) => s.isFullScreen);
  const legendOpen = useTraceStore((s) => s.legendOpen);
  const changeCenter = async () => {
    try {
      const confirmUserLocation = await getUserLocation();
      useTraceStore.getState().setUserLocation(confirmUserLocation);
    } catch (error) {
      console.warn("Could not get user location:", error);
    }

    if (!userLocation) {
      return;
    }
    map.setView(userLocation);
  };

  return (
    <div className="map-control absolute right-3 top-20 z-1000 flex flex-col gap-1">
      {/* Find me button */}
      <button
        onClick={() => changeCenter()}
        className="bg-white rounded-full flex items-center p-2.5 shadow cursor-pointer"
      >
        <LocateFixed size={17} />
      </button>

      {/* Full screen button */}
      <button
        onClick={() => useTraceStore.getState().setIsFullScreen(!isFullScreen)}
        className="bg-white rounded-full flex items-center p-2.5 shadow cursor-pointer"
      >
        {isFullScreen ? <Shrink size={17} /> : <Maximize size={17} />}
      </button>

      {/* Zoom in and out buttons */}
      <div className="flex flex-col bg-white rounded-full shadow">
        <button
          onClick={() => map.zoomIn()}
          className="flex items-center p-2.5 cursor-pointer"
        >
          <Plus size={17} />
        </button>
        <div className="h-px bg-gray-300 mx-2"></div>
        <button
          onClick={() => map.zoomOut()}
          className="flex items-center p-2.5 cursor-pointer"
        >
          <Minus size={17} />
        </button>
      </div>

      {/* Map Help button */}
      <div className="relative">
        <button
          onClick={() => {
            useTraceStore.getState().setLegendOpen(!legendOpen);
            useTraceStore.getState().setIsFullScreen(!isFullScreen);
          }}
          aria-expanded={legendOpen}
          aria-controls="map-legend"
          aria-label="Map legend"
          className="bg-white rounded-full flex items-center p-2.5 shadow cursor-pointer"
        >
          <CircleQuestionMark size={17} />
        </button>
        <Legend />
      </div>
    </div>
  );
}
