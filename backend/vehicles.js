import { createVehicle } from "./simulation.js";

// Strict Vehicle types
export const VehicleType = {
  BUS: "bus",
  KEKE: "keke",
};

export const initialVehicles = {
  MX7JK: createVehicle(
    "MX7JK",
    VehicleType.BUS,
    ["gateToSUB", "subToHall"],
    "gateToHall",
  ),
  UJW8I: createVehicle(
    "UJW8I",
    VehicleType.BUS,
    ["hallToSub", "subToGate"],
    "hallToGate",
  ),
  B4AAL: createVehicle(
    "B4AAL",
    VehicleType.KEKE,
    ["gateToSUB", "subToHall"],
    "gateToHall",
  ),
  WQ6DO: createVehicle(
    "WQ6DO",
    VehicleType.BUS,
    ["hallToSub", "subToGate"],
    "hallToGate",
  ),
  PO33R: createVehicle(
    "PO33R",
    VehicleType.KEKE,
    ["hallToSub", "subToGate"],
    "hallToGate",
  ),
  ZUQ22: createVehicle(
    "ZUQ22",
    VehicleType.BUS,
    ["gateToSUB", "subToHall"],
    "gateToHall",
  ),
  GY21F: createVehicle(
    "GY21F",
    VehicleType.KEKE,
    ["hallToSub", "subToGate"],
    "hallToGate",
  ),
};