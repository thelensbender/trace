"use client";

import React, { useMemo, useRef } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  TileLayer,
  Polyline,
  Tooltip,
  CircleMarker,
} from "react-leaflet";
import { io } from "socket.io-client";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { fetchNearestStop, getUserLocation } from "../../utils/geolocation";
import { getDistanceToStop, getRouteProgress } from "../../../shared/routeMath";

// Components
import MapClickHandler from "./mapClickHandler";
import StopSelector from "./stopSelector";

// Store
import { useTraceStore } from "@/store/useTraceStore";

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })
  ._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export type routePoint = {
  lat: number;
  lng: number;
  isStop?: boolean;
  stopName?: string | null;
};

type vehicleData = {
  type: string;
  lat: number;
  lng: number;
  stopName: string | null;
  status: string;
  finished: boolean;
  route: [number, number][];
  fullRoute: { lat: number; lng: number; isStop: boolean; stopName: string }[];
  distance: number;
  progress: { traveled: [number, number][]; remaining: [number, number][] };
  eta: number;
  speed: number;
};

export default function VehicleMap() {
  // List of tiles. One as main, the other as fallback in case of network issue or traffic
  const PRIMARY_TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
  const FALLBACK_TILE_URL =
    "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png";

  const [tileUrl, setTileUrl] = useState(PRIMARY_TILE_URL);
  const tileErrorCount = useRef(0);

  const handleTileError = () => {
    tileErrorCount.current += 1;
    if (tileErrorCount.current > 5 && tileUrl !== FALLBACK_TILE_URL) {
      setTileUrl(FALLBACK_TILE_URL);
    }
  };
  // List of vehicles and their data
  const [vehicles, setVehicles] = useState<{ [id: string]: vehicleData }>({});
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const [nearestStop, setNearestStop] = useState<routePoint | null>(null);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [manualStop, setManualStop] = useState<{
    vehicleId: string;
    stop: routePoint;
  } | null>(null);

  const registeredVehicles = useRef<Set<string>>(new Set());

  const allStops = useMemo(() => {
    if (selectedVehicle == null) {
      return [];
    }
    const vehicle = vehicles[selectedVehicle];
    if (!vehicle) {
      return [];
    }
    if (!vehicle.fullRoute) {
      return [];
    }
    const remaining = getRouteProgress(
      vehicle.fullRoute,
      vehicle.distance,
      vehicle.speed,
    ).progress.remaining;
    if (remaining) {
      const stops = remaining.filter((point) => point.isStop);
      return stops;
    } else {
      return [];
    }
  }, [selectedVehicle, vehicles]);

  const isManualStopStillValid =
    manualStop &&
    manualStop.vehicleId === selectedVehicle &&
    allStops.some((stop) => stop.stopName === manualStop.stop.stopName);

  const selectedStop = isManualStopStillValid ? manualStop.stop : nearestStop;

  const stopProgress = useMemo(() => {
    if (selectedStop === null || selectedVehicle === null) {
      return null;
    }
    const vehicle = vehicles[selectedVehicle];
    if (!vehicle) {
      return null;
    }
    return getDistanceToStop(
      vehicle.fullRoute,
      selectedStop,
      vehicle.distance,
      vehicle.speed,
    );
  }, [selectedStop, selectedVehicle, vehicles]);

  // Get User location at first load
  useEffect(() => {
    async function gettingUserLocation() {
      const userLocation = await getUserLocation();
      setUserLocation(userLocation);
    }
    gettingUserLocation();
  }, []);

  // useEffect for updating vehicle data
  useEffect(() => {
    const socket = io("http://localhost:5000");

    // Gets the list of vehicles
    socket.on("vehicleList", (data) => {
      const currentIds = new Set(Object.keys(data));

      setVehicles((prev) => {
        const updated: { [id: string]: vehicleData } = {};
        for (const id of Object.keys(data)) {
          updated[id] = { ...prev[id], fullRoute: data[id] };
        }
        return updated;
      });

      // Remove stale IDs from registeredVehicles so a reused ID gets fresh listeners
      for (const id of registeredVehicles.current) {
        if (!currentIds.has(id)) registeredVehicles.current.delete(id);
      }
      Object.keys(data).forEach((id: string) => {
        if (registeredVehicles.current.has(id)) return;
        registeredVehicles.current.add(id);

        // Updates the current position of each vehicle
        socket.on(`vehicleUpdate-${id}`, (update) => {
          const cleanedTraveled = update.progress.traveled.map(
            (each: routePoint) => {
              return [each.lat, each.lng];
            },
          );
          const cleanedRemaining = update.progress.remaining.map(
            (each: routePoint) => {
              return [each.lat, each.lng];
            },
          );
          setVehicles((prev) => ({
            ...prev,
            [id]: {
              ...prev[id],
              ...update.pos,
              type: update.type,
              status: update.status,
              eta: (update.eta / 60).toFixed(1),
              finished: update.finished,
              progress: {
                traveled: cleanedTraveled,
                remaining: cleanedRemaining,
              },
              distance: update.distance,
              speed: update.speed,
            },
          }));
        });

        // Updates the route of each vehicle
        socket.on(`vehicleRoute-${id}`, (route) => {
          const cleanedRoute = route.map((each: routePoint) => {
            return [each.lat, each.lng];
          });
          setVehicles((prev) => ({
            ...prev,
            [id]: { ...prev[id], route: cleanedRoute, fullRoute: route },
          }));
        });
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // to calculate the nearest stop on clicking a vehicle
  useEffect(() => {
    if (selectedVehicle == null) {
      return;
    }
    const vehicle = vehicles[selectedVehicle];
    if (!vehicle) {
      return;
    }
    let cancelled = false;
    async function getNearestStop() {
      if (vehicle.fullRoute) {
        const stop = await fetchNearestStop(
          vehicle.fullRoute,
          vehicle.distance,
          vehicle.speed,
          userLocation,
        );
        if (!cancelled) {
          setNearestStop(stop);
        }
      } else {
        return;
      }
    }
    getNearestStop();
    return () => {
      cancelled = true;
    };
  }, [
    allStops,
    nearestStop,
    selectedVehicle,
    stopProgress,
    userLocation,
    vehicles,
  ]);

  // If Vehicle data is yet to be received
  if (Object.keys(vehicles).length < 1) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50 select-none">
        <style>{`
        @keyframes fadeSwap {
          0%, 45% { opacity: 1; transform: scale(1); }
          50%, 95% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }
        .vehicle-bus {
          animation: fadeSwap 3s infinite;
        }
        .vehicle-keke {
          animation: fadeSwap 3s infinite;
          animation-delay: 1.5s;
        }
      `}</style>

        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="absolute h-24 w-24 animate-ping rounded-full bg-blue-400 opacity-20"></div>
          <span className="vehicle-bus absolute text-5xl">🚌</span>
          <span className="vehicle-keke absolute text-5xl">🛺</span>
        </div>

        <p className="mt-6 text-lg font-medium text-gray-700">
          Waiting for vehicle data
          <span className="inline-block animate-pulse">...</span>
        </p>
        <p className="mt-1 text-sm text-gray-400">
          Connecting to live tracking
        </p>
      </div>
    );
  }

  // Vehicle pointers
  const busPointer = L.icon({
    iconUrl: "/pointers/busPointer.png",
    iconSize: [48, 48],
    iconAnchor: [24, 48],
  });
  const kekePointer = L.icon({
    iconUrl: "/pointers/kekePointer.png",
    iconSize: [48, 48],
    iconAnchor: [24, 48],
  });

  return (
    <div>
      <StopSelector
        allStop={allStops}
        selectedStop={selectedStop}
        onSelectStop={(stop) => {
          if (selectedVehicle)
            setManualStop({ vehicleId: selectedVehicle, stop: stop });
        }}
      />
      <MapContainer
        center={
          userLocation ? userLocation : [7.517795924487287, 4.52146822874007]
        }
        zoom={16}
        style={{ height: "100vh", width: "100%" }}
      >
        <MapClickHandler />
        <TileLayer
          url={tileUrl}
          eventHandlers={{ tileerror: handleTileError }}
        />
        {Object.entries(vehicles).map(([id, vehicleData]) => {
          const icon = vehicleData.type === "bus" ? busPointer : kekePointer;
          return (
            <React.Fragment key={id}>
              {vehicleData.lat && (
                // Vehicle Marker
                <Marker
                  icon={icon}
                  eventHandlers={{
                    click: () => {
                      useTraceStore.getState().setSelectedVehicle(id);
                      setManualStop(null);
                    },
                  }}
                  position={[vehicleData.lat, vehicleData.lng]}
                >
                  {/* Tooltip for selected vehicle */}
                  {selectedVehicle === id && (
                    <Tooltip permanent direction="top" offset={[0, -55]}>
                      {id} <br />
                      {`Estimated time of arrival is ${vehicleData.eta} mins`}
                    </Tooltip>
                  )}
                  {/* Tool tip to show stop */}
                  {selectedVehicle !== id &&
                    vehicleData.status === "stopped" && (
                      <Tooltip
                        className="animate-pulse"
                        permanent
                        direction="top"
                        offset={[0, -55]}
                      >
                        {id} <br />
                        {`Stopped at ${vehicleData.stopName}`}
                      </Tooltip>
                    )}
                  {vehicleData.finished && (
                    <Tooltip
                      className="animate-pulse"
                      permanent
                      direction="top"
                      offset={[0, -55]}
                    >
                      {id} <br />
                      Trip Finished
                    </Tooltip>
                  )}

                  {/* Selected Stop Marker */}
                  {selectedStop && stopProgress && (
                    <CircleMarker
                      center={[selectedStop.lat, selectedStop.lng]}
                      radius={6}
                      pathOptions={{
                        color: "red",
                        fillColor: "red",
                        fillOpacity: 0.8,
                      }}
                    >
                      {stopProgress.eta !== 0 && (
                        <Tooltip permanent direction="top" offset={[0, -5]}>
                          {stopProgress.eta > 0 ? (
                            <>
                              {(selectedStop?.stopName === nearestStop?.stopName
                                ? "The next closest stop to you is "
                                : "") + selectedStop?.stopName}
                              <br />
                              {selectedVehicle &&
                                vehicles[selectedVehicle].type && (
                                  <> <span className="capitalize">{vehicles[selectedVehicle].type}</span>  {`arrives in ${(stopProgress.eta / 60).toFixed(1)} ${stopProgress.eta / 60 > 1 ? "mins" : "min"}`}</>
                                )}`
                            </>
                          ) : (
                            "Already Passed"
                          )}
                        </Tooltip>
                      )}
                    </CircleMarker>
                  )}
                </Marker>
              )}

              {/* User Location Marker */}
              {userLocation && (
                <CircleMarker
                  center={userLocation}
                  radius={6}
                  pathOptions={{
                    color: "blue",
                    fillColor: "blue",
                    fillOpacity: 0.8,
                  }}
                >
                  <Tooltip permanent direction="top" offset={[0, -8]}>
                    You&apos;re here
                  </Tooltip>
                </CircleMarker>
              )}

              {/* Distance traveled Polyline */}
              {selectedVehicle === id && vehicleData.progress?.traveled && (
                <Polyline
                  key={vehicleData.progress.traveled.length}
                  pathOptions={{ color: "blue" }}
                  positions={vehicleData.progress.traveled}
                />
              )}

              {/* Distance remaining Polyline */}
              {selectedVehicle === id && vehicleData.progress?.remaining && (
                <Polyline
                  key={vehicleData.progress.remaining.length}
                  pathOptions={{ color: "grey" }}
                  positions={vehicleData.progress.remaining}
                />
              )}
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}
