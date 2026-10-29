import { createVehicle } from "./simulation.js";

// Strict Vehicle types
export const VehicleType = {
  BUS: "bus",
  KEKE: "keke",
};

export const initialVehicles = {
  MX7JK: createVehicle("MX7JK", VehicleType.BUS, ["gateToSUB", "subToHall"]),
  UJW8I: createVehicle("UJW8I", VehicleType.BUS, ["hallToSub", "subToGate"]),
  B4AAL: createVehicle("B4AAL", VehicleType.KEKE, ["gateToSUB", "subToHall"]),
  WQ6DO: createVehicle("WQ6DO", VehicleType.BUS, ["hallToSub", "subToGate"]),
  PO33R: createVehicle("PO33R", VehicleType.KEKE, ["hallToSub", "subToGate"]),
  ZUQ22: createVehicle("ZUQ22", VehicleType.BUS, ["gateToSUB", "subToHall"]),
  GY21F: createVehicle("GY21F", VehicleType.KEKE, ["hallToSub", "subToGate"]),
};