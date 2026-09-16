"use client"

import L from "leaflet";
import { MapContainer, Marker, TileLayer, Polyline, Tooltip } from 'react-leaflet';
import { io } from "socket.io-client";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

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

type BusPosition = {
  lat: number;
  lng: number;
  stopName: string | null;
  status: string
  finished: boolean
  progress: {traveled: routePoint[], remaining: routePoint[]}
};


export default function BusMap() {
  // Current position of the bus
  const [currentPosition, setCurrentPosition] = useState<BusPosition | null>(null);

  // Bus Route
  const [route, setRoute] = useState<[number, number][] | []>([]);

  // Trip progres: Traveled and remaining
  const [progress, setProgress] = useState<{traveled:[number, number][], remaining: [number, number][]} | {traveled:[], remaining:[]}>({traveled:[], remaining:[]})


  useEffect(() => {
    const socket = io("http://localhost:5000");

    // Updates the current position of the bus
    socket.on("busUpdate", (data) => {
      const cleanedTraveled = data.progress.traveled.map((each:routePoint) => {
        return [each.lat, each.lng];
      })
      const cleanedRemaining = data.progress.remaining.map((each:routePoint) => {
        return [each.lat, each.lng];
      })
      setCurrentPosition({...data.pos, status: data.status, finished: data.finished}); // matches the { pos, status, distance } shape the server emits
      setProgress({traveled: cleanedTraveled, remaining: cleanedRemaining});
    });

    // Updates the route of the bus
    socket.on("busRoute", (data) => {
      const cleanedRoute =  data.map((each:routePoint) => {
        return [each.lat, each.lng]
      });
      setRoute(cleanedRoute);
    });

    return () => {
      socket.disconnect();
    };
  }, []);


  if (!currentPosition) {
    return <div>Waiting for bus data...</div>;
  }


  return (
    <MapContainer center={[currentPosition.lat, currentPosition.lng]} zoom={16} style={{ height: "100vh", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[currentPosition.lat, currentPosition.lng]}>
        {currentPosition.status === "stopped" &&
        <Tooltip className="animate-pulse" permanent direction="top" offset={[0, -10]}>
          {`Stopped at ${currentPosition.stopName}`}
        </Tooltip>}
        {currentPosition.finished &&
        <Tooltip className="animate-pulse" permanent direction="top" offset={[0, -10]}>
          Trip Finished
        </Tooltip>}
      </Marker>
      <Polyline key = {progress.traveled.length} pathOptions={{color: "blue"}} positions={progress.traveled}/>
      <Polyline key = {progress.remaining.length} pathOptions={{color: "grey"}} positions={progress.remaining}/>
    </MapContainer>
  );
}