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
import { getGreatCircleBearing } from "geolib";
import { io } from "socket.io-client";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { fetchNearestStop, getUserLocation } from "../../utils/geolocation";
import { getRouteProgress } from "../../../shared/routeMath";
import { routePoint } from "@/store/useTraceStore";

// Components
import MapClickHandler from "./mapClickHandler";

// Hooks
import { useStopProgress, useSelectedStop } from "@/hooks/useStops";

// Store
import { useTraceStore } from "@/store/useTraceStore";
import MapControls from "./mapControls";
import MapInstanceSaver from "./MapInstanceSaver";
import MapFilter from "./mapFilter";
import ConnectionBanner from "./connectionBanner";

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })
  ._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function arrowIcon(angle: number) {
  return L.divIcon({
    className: "",
    html: `<div style="transform: rotate(${angle}deg); width:16px; height:16px;">
      <svg viewBox="0 0 24 24" width="16" height="16">
        <path d="M12 3 L20 20 L12 15 L4 20 Z" fill="#e9edfe" stroke="#4F46E5" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    </div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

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
  const isConnected = useTraceStore((s) => s.isConnected);
  // List of vehicles and their data
  const vehicles = useTraceStore((s) => s.vehicles);
  const selectedVehicle = useTraceStore((s) => s.selectedVehicle);
  const nearestStop = useTraceStore((s) => s.nearestStop);
  const userLocation = useTraceStore((s) => s.userLocation);
  const tilesLoaded = useTraceStore((s) => s.tilesLoaded);

  const stopProgress = useStopProgress();
  const selectedStop = useSelectedStop();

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

  const arrows = useMemo(() => {
    const route = selectedVehicle ? vehicles[selectedVehicle]?.fullRoute : null;
    if (!route) return [];

    const STEP = 3; // one arrow every 3 route points
    const result: { key: number; position: [number, number]; angle: number }[] =
      [];

    for (let i = 0; i + 1 < route.length; i += STEP) {
      const a = route[i];
      const b = route[i + 1];
      const angle = getGreatCircleBearing(
        { latitude: a.lat, longitude: a.lng },
        { latitude: b.lat, longitude: b.lng },
      );
      result.push({
        key: i,
        position: [(a.lat + b.lat) / 2, (a.lng + b.lng) / 2],
        angle,
      });
    }
    return result;
  }, [selectedVehicle, vehicles]);
  // Get User location at first load
  useEffect(() => {
    async function gettingUserLocation() {
      try {
        const userLocation = await getUserLocation();
        useTraceStore.getState().setUserLocation(userLocation);
      } catch (error) {
        console.warn("Could not get user location:", error);
      }
    }
    gettingUserLocation();
  }, []);

  // useEffect for updating vehicle data
  useEffect(() => {
    // const socket = io("http://localhost:5000");
    const socket = io("http://10.48.254.4:5000");
    const registered = registeredVehicles.current; // captured for cleanup

    socket.on("connect", () => useTraceStore.getState().setIsConnected(true));
    socket.on("disconnect", () =>
      useTraceStore.getState().setIsConnected(false),
    );
    socket.on("connect_error", () =>
      useTraceStore.getState().setIsConnected(false),
    );

    // Gets the list of vehicles
    socket.on("vehicleID-Routes", (data) => {
      const currentIds = new Set(Object.keys(data));

      useTraceStore.getState().addVehicleFullRoute(data);
      useTraceStore.getState().removeStaleVehicles([...currentIds]);

      // Remove stale IDs from registeredVehicles so a reused ID gets fresh listeners
      for (const id of registered) {
        if (!currentIds.has(id)) {
          socket.off(`vehicleUpdate-${id}`); // new
          socket.off(`vehicleRoute-${id}`); // new
          registered.delete(id);
        }
      }
      Object.keys(data).forEach((id: string) => {
        if (registered.has(id)) return;
        registered.add(id);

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
          useTraceStore
            .getState()
            .updateVehiclePosition(
              update,
              id,
              cleanedRemaining,
              cleanedTraveled,
            );
        });

        // Updates the route of each vehicle
        socket.on(`vehicleRoute-${id}`, (route) => {
          const cleanedRoute = route.map((each: routePoint) => {
            return [each.lat, each.lng];
          });
          useTraceStore.getState().updateVehicleRoute(cleanedRoute, route, id);
        });
      });
    });

    return () => {
      registered.clear();
      socket.disconnect();
    };
  }, []);

  // Map loader. Clears after 10 seconds
  useEffect(() => {
    const timer = setTimeout(
      () => useTraceStore.getState().setTilesLoaded(true),
      10000,
    );
    return () => clearTimeout(timer);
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
          useTraceStore.getState().setNearestStop(stop);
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

  // For Connection banner
  useEffect(() => {
    if (!isConnected) {
      useTraceStore.getState().setShowBanner(true);
    }

    // Hide the banner after 4 secs
    if (isConnected) {
      const hideTimer = setTimeout(() => {
        useTraceStore.getState().setShowBanner(false);
      }, 4000);

      return () => clearTimeout(hideTimer);
    }
  }, [isConnected]);

  // Loading UI. If Vehicle data is yet to be received
  if (!tilesLoaded) {
    return (
      <div className="flex animate-pulse relative h-full w-full overflow-hidden flex-col items-center md:justify-center justify-start bg-gray-50 select-none">
        <style>{`
            .map-loading {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: color-mix(in srgb, var(--page-bg) 55%, transparent);
          }

          .ping { overflow: visible; }

          .ring {
            fill: none;
            stroke: var(--brand);
            stroke-width: 1.6;
            transform-box: fill-box;
            transform-origin: center;
            opacity: 0;
            animation: ring 2s ease-out infinite;
          }
          .r2 { animation-delay: 0.65s; }
          .r3 { animation-delay: 1.3s; }

          .pin {
            fill: var(--brand);
            animation: bob 1.4s ease-in-out infinite;
          }

          .tag {
            margin-top: 14px;
            padding: 6px 14px;
            border-radius: 999px;
            background: var(--card);
            border: 1px solid var(--border);
          }

          @keyframes ring {
            0%   { transform: scale(0.15); opacity: 0.8; }
            100% { transform: scale(1);    opacity: 0; }
          }
          @keyframes bob {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-4px); }
          }

          @media (prefers-reduced-motion: reduce) {
            .ring, .pin { animation: none; }
            .r1 { opacity: 0.5; transform: scale(0.6); }
          }
      `}</style>

        <div
          className="map-loading absolute md:left-1/2 top-25 md:top-50"
          role="status"
        >
          <svg
            className="ping"
            viewBox="0 0 88 80"
            width="132"
            height="120"
            aria-hidden="true"
          >
            <ellipse className="ring r1" cx="44" cy="68" rx="34" ry="12" />
            <ellipse className="ring r2" cx="44" cy="68" rx="34" ry="12" />
            <ellipse className="ring r3" cx="44" cy="68" rx="34" ry="12" />
            <path
              className="pin"
              fillRule="evenodd"
              d="M44 66 C36 56 32 44 32 24 A12 12 0 0 1 56 24 C56 44 52 56 44 66 Z M44 19.5 a4.5 4.5 0 1 0 0 9 a4.5 4.5 0 1 0 0 -9 Z"
            />
          </svg>
          <p className="tag">Loading map…</p>
        </div>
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
    <div className="overflow-hidden relative">
      <div
        className={`w-full h-full ${isConnected ? "opacity-100" : "opacity-50"}`}
      >
        <MapContainer
          center={
            userLocation ? userLocation : [7.517795924487287, 4.52146822874007]
          }
          zoom={16}
          zoomControl={false}
          style={{ height: "100vh", width: "100%" }}
        >
          <MapClickHandler />
          <MapInstanceSaver />
          <MapControls />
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
                        useTraceStore.getState().setManualStop(null);
                      },
                    }}
                    position={[vehicleData.lat, vehicleData.lng]}
                  >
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
                      ></CircleMarker>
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
                {arrows.map((arrow) => (
                  <Marker
                    key={arrow.key}
                    position={arrow.position}
                    icon={arrowIcon(arrow.angle)}
                    interactive={false}
                  />
                ))}
              </React.Fragment>
            );
          })}
        </MapContainer>
      </div>
      <ConnectionBanner />
      <MapFilter />
    </div>
  );
}
