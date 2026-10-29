import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Map as LeafletMap } from "leaflet";

export type routePoint = {
  lat: number;
  lng: number;
  isStop: boolean;
  stopName?: string | null;
};

export type vehicleData = {
  type: string;
  lat: number;
  routeName: string;
  segments: string[];
  destination: string;
  lng: number;
  stopName: string | null;
  status: string;
  finished: boolean;
  route: [number, number][];
  fullRoute: routePoint[];
  distance: number;
  progress: { traveled: [number, number][]; remaining: [number, number][] };
  eta: number;
  speed: number;
};

type vehicleUpdateData = {
  type: string;
  tick: string;
  routeName: string;
  segments: string[];
  destination: string;
  pos: routePoint;
  status: string;
  distance: number;
  finished: boolean;
  progress: { traveled: [number, number][]; remaining: [number, number][] };
  eta: number;
  speed: number;
};

type ConnectionStatus = "idle" | "connected" | "disconnected";
export type TypeFilter = "all" | "bus" | "keke";
export type appearance = "system" | "light" | "dark";

type traceStore = {
  map: LeafletMap | null;
  setMap: (map: LeafletMap | null) => void;

  vehicles: { [id: string]: vehicleData };
  updateVehicle: (id: string, patch: Partial<vehicleData>) => void;
  addVehicleFullRoute: (routes: { [id: string]: routePoint[] }) => void;
  updateVehiclePosition: (
    update: vehicleUpdateData,
    id: string,
    cleanedRemaining: [number, number][],
    cleanedTraveled: [number, number][],
  ) => void;
  updateVehicleRoute: (
    cleanedRoute: [number, number][],
    route: routePoint[],
    id: string,
  ) => void;
  removeStaleVehicles: (currentIds: string[]) => void;

  selectedVehicle: string | null;
  setSelectedVehicle: (id: string | null) => void;

  userLocation: { lat: number; lng: number } | null;
  setUserLocation: (userLocation: { lat: number; lng: number } | null) => void;

  nearestStop: routePoint | null;
  setNearestStop: (stop: routePoint) => void;

  manualStop: {
    vehicleId: string;
    stop: routePoint;
  } | null;
  setManualStop: (
    value: { vehicleId: string; stop: routePoint } | null,
  ) => void;

  isConnected: boolean;
  setIsConnected: (value: boolean) => void;

  connectionStatus: ConnectionStatus;
  setConnectionStatus: (s: ConnectionStatus) => void;

  tilesLoaded: boolean;
  setTilesLoaded: (value: boolean) => void;

  showBanner: boolean;
  setShowBanner: (value: boolean) => void;

  isFullScreen: boolean;
  setIsFullScreen: (value: boolean) => void;

  legendOpen: boolean;
  setLegendOpen: (open: boolean) => void;

  typeFilter: "all" | "bus" | "keke";
  routeFilter: string[];
  setTypeFilter: (filter: "all" | "bus" | "keke") => void;
  toggleRouteFilter: (route: string) => void;
  resetFilters: () => void;

  panelHeight: number;
  setPanelHeight: (value: number) => void;

  appearance: appearance;
  setAppearance: (value: appearance) => void;

  vehicleChoice: TypeFilter;
  setVehicleChoice: (value: TypeFilter) => void;
};

export const useTraceStore = create<traceStore>()(
  persist(
    (set) => ({
      map: null,
      setMap: (map) => set({ map }),

      vehicles: {},
      updateVehicle: (id, patch) =>
        set((states) => ({
          vehicles: {
            ...states.vehicles,
            [id]: { ...states.vehicles[id], ...patch },
          },
        })),
      addVehicleFullRoute: (routes: { [id: string]: routePoint[] }) => {
        set((states) => {
          const current: { [id: string]: vehicleData } = { ...states.vehicles };
          for (const id of Object.keys(routes)) {
            current[id] = { ...current[id], fullRoute: routes[id] };
          }
          return { vehicles: current };
        });
      },
      updateVehiclePosition: (
        update: vehicleUpdateData,
        id: string,
        cleanedRemaining: [number, number][],
        cleanedTraveled: [number, number][],
      ) => {
        set((states) => {
          const currentVehiclesData = states.vehicles;
          const newVehicleData = {
            ...currentVehiclesData,
            [id]: {
              ...currentVehiclesData[id],
              ...update.pos,
              type: update.type,
              routeName: update.routeName,
              segments: update.segments,
              destination: update.destination,
              status: update.status,
              eta: Number((update.eta / 60).toFixed(1)),
              finished: update.finished,
              progress: {
                traveled: cleanedTraveled,
                remaining: cleanedRemaining,
              },
              distance: update.distance,
              speed: update.speed,
            },
          };
          return { vehicles: newVehicleData };
        });
      },
      updateVehicleRoute: (
        cleanedRoute: [number, number][],
        route: routePoint[],
        id: string,
      ) => {
        set((states) => {
          const currentVehiclesData = states.vehicles;
          const newVehicleData = {
            ...currentVehiclesData,
            [id]: {
              ...currentVehiclesData[id],
              route: cleanedRoute,
              fullRoute: route,
            },
          };
          return { vehicles: newVehicleData };
        });
      },
      removeStaleVehicles: (currentIds: string[]) =>
        set((state) => {
          const keep = new Set(currentIds);
          const next: typeof state.vehicles = {};
          for (const id of Object.keys(state.vehicles)) {
            if (keep.has(id)) next[id] = state.vehicles[id];
          }
          return {
            vehicles: next,
            selectedVehicle:
              state.selectedVehicle != null &&
              !keep.has(String(state.selectedVehicle))
                ? null
                : state.selectedVehicle,
          };
        }),

      selectedVehicle: null,
      setSelectedVehicle: (id) => set({ selectedVehicle: id }),

      userLocation: null,
      setUserLocation: (userLocation: { lat: number; lng: number } | null) => {
        set(() => {
          return {
            userLocation: userLocation,
          };
        });
      },
      nearestStop: null,
      setNearestStop: (stop: routePoint) => {
        set(() => {
          return {
            nearestStop: stop,
          };
        });
      },

      manualStop: null,
      setManualStop: (
        value: { vehicleId: string; stop: routePoint } | null,
      ) => {
        set(() => {
          return {
            manualStop: value,
          };
        });
      },

      isConnected: false,
      setIsConnected: (value: boolean) => {
        set(() => {
          return {
            isConnected: value,
          };
        });
      },

      connectionStatus: "idle" as ConnectionStatus,
      setConnectionStatus: (s: ConnectionStatus) =>
        set({ connectionStatus: s }),

      tilesLoaded: false,
      setTilesLoaded: (value: boolean) => {
        set(() => {
          return {
            tilesLoaded: value,
          };
        });
      },

      showBanner: false,
      setShowBanner: (value: boolean) => {
        set(() => {
          return {
            showBanner: value,
          };
        });
      },

      isFullScreen: false,
      setIsFullScreen: (value: boolean) => {
        set(() => {
          return {
            isFullScreen: value,
          };
        });
      },

      legendOpen: false,
      setLegendOpen: (open) => set({ legendOpen: open }),

      typeFilter: "all",
      routeFilter: [],
      setTypeFilter: (filter) => set({ typeFilter: filter }),
      toggleRouteFilter: (route) =>
        set((state) => ({
          routeFilter: state.routeFilter.includes(route)
            ? state.routeFilter.filter((r) => r !== route)
            : [...state.routeFilter, route],
        })),
      resetFilters: () => set({ typeFilter: "all", routeFilter: [] }),

      panelHeight: 350,
      setPanelHeight: (value: number) => {
        set(() => {
          return {
            panelHeight: value,
          };
        });
      },
      appearance: "system",
      setAppearance: (value: appearance) => {
        set(() => {
          return {
            appearance: value,
          };
        });
      },
      vehicleChoice: "all",
      setVehicleChoice: (value: TypeFilter) => {
        set(() => {
          return {
            vehicleChoice: value,
          };
        });
      },
    }),
    {
      name: "trace-settings",
      partialize: (s) => ({
        vehicleChoice: s.vehicleChoice,
        appearance: s.appearance,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.setTypeFilter(state.vehicleChoice);
      },
    },
  ),
);
