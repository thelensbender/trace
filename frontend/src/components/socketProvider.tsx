"use client";

import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { routePoint, useTraceStore } from "@/store/useTraceStore";
import { API_URL, getToken, lock } from "./access";

export default function SocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const registeredVehicles = useRef(new Set<string>());
  const socketRef = useRef<Socket | null>(null);

  // useEffect for updating vehicle data
  useEffect(() => {
    const socket = io(API_URL, { auth: { token: getToken() } });
    socketRef.current = socket;
    socket.on("connect_error", (err) => {
      console.log("CONNECT_ERROR:", JSON.stringify(err.message));
      if (err.message === "Not authorized") {
        lock(); // clears the token and tells the gate
        socket.disconnect(); // stops retrying with the dead token
      }
    });
    socket.on("disconnect", (reason) => {
      // The server kicked us out on purpose; Socket.io won't retry by itself
      if (reason === "io server disconnect") {
        socket.connect();
      }
    });
    socket.on("access-revoked", () => {
      lock();
      socket.disconnect();
    });
    const registered = registeredVehicles.current; // captured for cleanup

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

  // Connection status depends on the server answering, not on the socket
  useEffect(() => {
    let cancelled = false;

    async function check() {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      try {
        const res = await fetch(`${API_URL}/api/health`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!cancelled) {
          useTraceStore
            .getState()
            .setConnectionStatus(res.ok ? "connected" : "disconnected");
        }
      } catch {
        if (!cancelled) {
          useTraceStore.getState().setConnectionStatus("disconnected");
        }
      } finally {
        clearTimeout(timer);
      }
    }

    check();
    const id = setInterval(check, 5000);
    return () => {
      cancelled = true;
      clearInterval(id);
      useTraceStore.getState().setConnectionStatus("idle");
    };
  }, []);

  // When device sleeps or there is change of tab
  useEffect(() => {
    let cancelled = false;

    async function check() {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      try {
        const res = await fetch(`${API_URL}/api/health`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!cancelled) {
          useTraceStore
            .getState()
            .setConnectionStatus(res.ok ? "connected" : "disconnected");
        }
      } catch {
        if (!cancelled) {
          useTraceStore.getState().setConnectionStatus("disconnected");
        }
      } finally {
        clearTimeout(timer);
      }
    }

    check();
    const id = setInterval(check, 5000);
    function wakeUp() {
      if (document.visibilityState !== "visible") return;
      check();
      const socket = socketRef.current;
      if (socket && !socket.connected) socket.connect();
    }
    document.addEventListener("visibilitychange", wakeUp);
    window.addEventListener("online", wakeUp);
    return () => {
      cancelled = true;
      clearInterval(id);
      document.removeEventListener("visibilitychange", wakeUp);
      window.removeEventListener("online", wakeUp);
      useTraceStore.getState().setConnectionStatus("idle");
    };
  }, []);

  return <>{children}</>;
}
