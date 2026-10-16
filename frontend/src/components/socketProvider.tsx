"use client";

import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { routePoint, useTraceStore } from "@/store/useTraceStore";

export default function SocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const registeredVehicles = useRef(new Set<string>());

  // useEffect for updating vehicle data
  useEffect(() => {
    // const socket = io("http://localhost:5000");
    const socket = io("http://10.48.254.4:5000");
    const registered = registeredVehicles.current; // captured for cleanup

    socket.on("connect", () =>
      useTraceStore.getState().setConnectionStatus("connected"),
    );
    socket.on("disconnect", () =>
      useTraceStore.getState().setConnectionStatus("disconnected"),
    );
    socket.on("connect_error", () =>
      useTraceStore.getState().setConnectionStatus("disconnected"),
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
      useTraceStore.getState().setConnectionStatus("idle");
    };
  }, []);

  return <>{children}</>;
}
