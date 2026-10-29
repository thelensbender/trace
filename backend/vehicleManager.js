// Admin use it to create and remove vehicles

import { initialVehicles as vehicles } from "./vehicles.js";
import { createVehicle } from "./simulation.js";

export { vehicles };

let io;
export function initVehicleManager(socketServer) {
  io = socketServer;
}

function broadcastRoutes() {
  io.emit(
    "vehicleID-Routes",
    Object.fromEntries(
      Object.keys(vehicles).map((key) => [key, vehicles[key].route]),
    ),
  );
}

export function addVehicle(id, type, segmentNames) {
  if (vehicles[id]) throw new Error("A vehicle with that ID already exists");
  vehicles[id] = createVehicle(id, type, segmentNames);
  broadcastRoutes();
}

export function removeVehicle(id) {
  if (!vehicles[id]) return false;
  delete vehicles[id];
  broadcastRoutes();
  return true;
}