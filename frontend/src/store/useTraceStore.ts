import { create } from "zustand";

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

type traceStore = {
  vehicles: { [id: string]: vehicleData };
  setVehicles: (list: { [id: string]: vehicleData }) => void;
  updateVehicle: (id: string, patch: Partial<vehicleData>) => void;

  selectedVehicle: string | null;
  setSelectedVehicle: (id:string | null) => void
};

export const useTraceStore = create<traceStore>((set) => ({
  vehicles: {},
  setVehicles: (list) => set({ vehicles: list }),
  updateVehicle: (id, patch) =>
    set((state) => ({
      vehicles: {
        ...state.vehicles,
        [id]: { ...state.vehicles[id], ...patch },
      },
    })),


  selectedVehicle: null,
  setSelectedVehicle: (id) => set({selectedVehicle: id})
}));
