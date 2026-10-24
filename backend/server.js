import "dotenv/config";

import express from "express";
import http from "http";
import { Server } from "socket.io";

import { router as feedbackRoute } from "./feedbackRoute.js";
import rateLimit from "express-rate-limit";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

import cors from "cors";
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use("/api/feedback", rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 }));
app.use("/api", feedbackRoute);

// Strict Vehicle types
const VehicleType = {
  BUS: "bus",
  KEKE: "keke",
};

import { buildRoute } from "./routes.js";
import { getRouteProgress } from "../shared/routeMath.js";
import {
  createVehicle,
  createTrip,
  generateSpeed,
  tick,
} from "./simulation.js";

const vehicles = {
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

function addVehicles(id, type, segments) {
  vehicles[id] = createVehicle(id, type, segments);
  io.emit(
    "vehicleID-Routes",
    Object.fromEntries(
      Object.keys(vehicles).map((key) => [key, vehicles[key].route]),
    ),
  );
}

function deleteVehicles(id) {
  if (!vehicles[id]) return;
  delete vehicles[id];
  io.emit(
    "vehicleID-Routes",
    Object.fromEntries(
      Object.keys(vehicles).map((key) => [key, vehicles[key].route]),
    ),
  );
}
const emitTick = (vehicle) => {
  if (vehicle.trip.finished) {
    if (vehicle.direction === "to") {
      vehicle.route = buildRoute(["hallToSub", "subToGate"]);
      vehicle.routeName = "hallToGate";
      vehicle.direction = "fro";
    } else if (vehicle.direction === "fro") {
      vehicle.route = buildRoute(["gateToSUB", "subToHall"]);
      vehicle.routeName = "gateToHall";
      vehicle.direction = "to";
    }
    vehicle.trip = createTrip(
      vehicle.route,
      vehicle.routeName,
      generateSpeed(),
    );
    io.emit(`vehicleRoute-${vehicle.id}`, vehicle.route);
  }

  const pos = tick(vehicle.trip, 5); // simulate a 5-second tick
  const getRoute = getRouteProgress(
    vehicle.route,
    vehicle.trip.distanceTraveled,
    vehicle.trip.speed,
  );
  const progress = getRoute.progress;
  const eta = getRoute.eta;
  vehicle.i++;

  return {
    type: vehicle.type,
    routeName: vehicle.trip.routeName,
    tick: `Tick ${vehicle.i}:`,
    pos: pos,
    status: vehicle.trip.status,
    distance: vehicle.trip.distanceTraveled.toFixed(0),
    finished: vehicle.trip.finished,
    progress: progress,
    eta: eta,
    speed: vehicle.trip.speed,
  };
};

// This fires once per client that connects.
io.on("connection", (socket) => {
  socket.emit(
    "vehicleID-Routes",
    Object.fromEntries(
      Object.keys(vehicles).map((key) => [key, vehicles[key].route]),
    ),
  );
  for (const key of Object.keys(vehicles)) {
    socket.emit(`vehicleRoute-${key}`, vehicles[key].route);
  }
  console.log("A client connected:", socket.id);
});

setTimeout(() => {
  addVehicles("TU4EN", VehicleType.BUS, ["gateToSUB", "subToHall"]);
}, 34000);
setTimeout(() => {
  deleteVehicles("UJW8I");
}, 60000);

// Fires every 5 seconds. It sends the current location of the vehicles to the users
setInterval(() => {
  for (const key of Object.keys(vehicles)) {
    io.emit(`vehicleUpdate-${vehicles[key].id}`, emitTick(vehicles[key]));
  }
}, 5000);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
