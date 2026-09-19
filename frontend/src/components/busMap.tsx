"use client"

import React, { useRef } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Polyline, Tooltip } from 'react-leaflet';
import { io } from "socket.io-client";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import MapClickHandler from "./mapClickHandler";

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});


type routePoint = {
  lat: number;
  lng: number;
  isStop: boolean;
  stopName?: string | null;
};

type BusData = {
  lat: number;
  lng: number;
  stopName: string | null;
  status: string
  finished: boolean
  route: [number, number][]
  distance: number
  progress: {traveled: [number, number][], remaining: [number, number][]}
  eta: number
  speed: number
};


export default function BusMap() {
  // List of tiles. One as main, the other as fallback incase of network issue or traffic
  const PRIMARY_TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
  const FALLBACK_TILE_URL = "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png";

  const [tileUrl, setTileUrl] = useState(PRIMARY_TILE_URL);
  const tileErrorCount = useRef(0);

  const handleTileError = () => {
    tileErrorCount.current += 1;
    if (tileErrorCount.current > 5 && tileUrl !== FALLBACK_TILE_URL) {
      setTileUrl(FALLBACK_TILE_URL);
    }
  };
  // List of Buses
  const [buses, setBuses] = useState<{[id: string]: BusData}>({});
  const [selectedBus, setSelectedBus] = useState<string | null>(null);

  const registeredBuses = useRef<Set<string>>(new Set());

  useEffect(() => {
    const socket = io("http://localhost:5000");

    // Gets the list of buses
    socket.on("busList", (data) => {
      const currentIds = new Set(data);

        // Remove stale buses from state
        setBuses(prev => {
          const updated: {[id: string]: BusData} = {};
          for (const id of data) {
            if (prev[id]) updated[id] = prev[id];
          }
          return updated;
        });

        // Remove stale IDs from registeredBuses so a reused ID gets fresh listeners
        for (const id of registeredBuses.current) {
          if (!currentIds.has(id)) registeredBuses.current.delete(id);
        }
      data.forEach((id: string) => {
        if (registeredBuses.current.has(id)) return;
        registeredBuses.current.add(id);

        // Updates the current position of each bus
        socket.on(`busUpdate-${id}`, (update) => {
          const cleanedTraveled = update.progress.traveled.map((each: routePoint) => {
            return [each.lat, each.lng];
          });
          const cleanedRemaining = update.progress.remaining.map((each: routePoint) => {
            return [each.lat, each.lng];
          });
          setBuses(prev => ({...prev, [id]: {...update.pos, status: update.status, eta: ((update.eta) / (60)).toFixed(1), finished: update.finished, progress: {traveled: cleanedTraveled, remaining: cleanedRemaining}}}));
        });

        // Updates the route of each bus
        socket.on(`busRoute-${id}`, (route) => {
          const cleanedRoute = route.map((each: routePoint) => {
            return [each.lat, each.lng];
          });
          setBuses(prev => ({...prev, [id]: {...prev[id], route: cleanedRoute}}));
        });
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  if (Object.keys(buses).length < 1) {
    return <div>Waiting for bus data...</div>;
  }

  return (
    <MapContainer center={[7.517795924487287, 4.52146822874007]} zoom={16} style={{ height: "100vh", width: "100%" }}>
    <MapClickHandler setSelectedBus = {setSelectedBus}/>
      <TileLayer url={tileUrl} eventHandlers={{ tileerror: handleTileError }}/>
      {
        Object.entries(buses).map(([id, busData]) => {
          return (
            <React.Fragment key={id}>
              {busData.lat &&
                <Marker eventHandlers={{ click: () => { setSelectedBus(id) } }}
                position={[busData.lat, busData.lng]}>
                  {/* Tooltip for selected bus */}
                  {selectedBus === id && <Tooltip permanent direction="top" offset={[0, -10]}>
                    {id} <br />
                    {`Estimated time of arrival is ${busData.eta} mins`}
                  </Tooltip>}

                  {/* Tool tip to show stop */}
                  {selectedBus !== id && busData.status === "stopped" &&
                  <Tooltip className="animate-pulse" permanent direction="top" offset={[0, -10]}>
                    {id} <br />
                    {`Stopped at ${busData.stopName}`}
                  </Tooltip>}
                  {busData.finished &&
                  <Tooltip className="animate-pulse" permanent direction="top" offset={[0, -10]}>
                    {id} <br />
                    Trip Finished
                  </Tooltip>}
                </Marker>
              }

              {(selectedBus === id && busData.progress?.traveled) && <Polyline key = {busData.progress.traveled.length} pathOptions={{color: "blue"}} positions={busData.progress.traveled}/>}
              {(selectedBus === id && busData.progress?.remaining) && <Polyline key = {busData.progress.remaining.length} pathOptions={{color: "grey"}} positions={busData.progress.remaining}/>}

            </React.Fragment>
          )
        })
      }

    </MapContainer>
  );
}