"use client";

import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { routePoint, useTraceStore } from "@/store/useTraceStore";
import { API_URL, getToken, lock } from "./access";

export default function SocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const registeredVehicles = useRef(new Set<string>());

  // useEffect for updating vehicle data
  useEffect(() => {
    const socket = io(API_URL, { auth: { token: getToken() } });
    const registered = registeredVehicles.current; // captured for cleanup

    socket.on("connect", () =>
      useTraceStore.getState().setConnectionStatus("connected"),
    );
    socket.on("disconnect", (reason) => {
      useTraceStore.getState().setConnectionStatus("disconnected");
      // The server kicks visitors out when the access code changes
      if (reason === "io server disconnect") lock();
    });
    socket.on("connect_error", (err) => {
      useTraceStore.getState().setConnectionStatus("disconnected");
      // Missing, expired or outdated token: back to the code screen
      if (err.message === "Not authorized") lock();
    });

    // Gets the list of vehicles
    socket.on("vehicleID-Routes", (data) => {
      const currentIds = new Set(Object.keys(data));

      useTraceStore.getState().addVehicleFullRoute(data);
      useTraceStore.getState().removeStaleVehicles([...currentIds]);

      // Remove stale IDs from registeredVehicles so a reused ID gets fresh listeners
      for (const id of registered) {
        if (!currentIds.has(id)) {
          socket.off(`vehicleUpdate-${id}`);
          socket.off(`vehicleRoute-${id}`);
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
