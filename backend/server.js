import "dotenv/config";

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

import { router as feedbackRoute } from "./feedbackRoute.js";
import { router as adminRouter } from "./adminRoutes.js";
import { router as accessRouter } from "./accessRoutes.js";
import jwt from "jsonwebtoken";
import { getSetting } from "./settings.js";
import rateLimit from "express-rate-limit";
import { buildRoute } from "./routes.js";
import { getRouteProgress } from "../shared/routeMath.js";
import { initialVehicles as vehicles, VehicleType } from "./vehicles.js";
import {
  createVehicle,
  createTrip,
  generateSpeed,
  tick,
} from "./simulation.js";

const PORT = process.env.PORT || 5000;

const app = express();
const server = http.createServer(app);
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "http://localhost:3000")
  .split(",")
  .map((s) => s.trim());
const io = new Server(server, {
  cors: { origin: allowedOrigins },
});
app.set("io", io);
io.use(async (socket, next) => {
  const token = socket.handshake.auth?.token;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (payload.role === "admin") {
      socket.data.role = "admin";
      return next();
    }

    if (payload.role === "visitor") {
      const currentVersion = (await getSetting("access_code_version")) ?? "0";
      if (payload.v === currentVersion) {
        socket.data.role = "visitor";
        return next();
      }
    }
  } catch {
    // missing, forged, expired or unreadable token: fall through
  }
  return next(new Error("Not authorized"));
});

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use("/api/feedback", rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 }));
app.use("/api", feedbackRoute);
app.use("/api", adminRouter);
app.use("/api", accessRouter);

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

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Trace backend running on port ${PORT}`);
});