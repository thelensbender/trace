import "dotenv/config";

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";

import { router as feedbackRoute } from "./feedbackRoute.js";
import { router as adminRouter } from "./adminRoutes.js";
import { router as accessRouter } from "./accessRoutes.js";
import { getSetting } from "./settings.js";
import {
  accessLimiter,
  adminLoginLimiter,
  feedbackLimiter,
} from "./rateLimits.js";
import { getRouteProgress } from "../shared/routeMath.js";
import { vehicles, initVehicleManager } from "./vehicleManager.js";
import { tick, startNextTrip } from "./simulation.js";
import { tripEnd } from "./routes.js";

for (const name of ["JWT_SECRET", "ADMIN_PASSWORD", "DATABASE_URL"]) {
  if (!process.env[name]) {
    console.error(`Missing required env var: ${name}`);
    process.exit(1);
  }
}

const PORT = process.env.PORT || 5000;

const app = express();
app.set("trust proxy", 1);
const server = http.createServer(app);
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "http://localhost:3000")
  .split(",")
  .map((s) => s.trim());
const io = new Server(server, {
  cors: { origin: allowedOrigins },
});
initVehicleManager(io);
app.set("io", io);
io.use(async (socket, next) => {
  const token = socket.handshake.auth?.token;

  // Read the token if there is one
  let payload = null;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    // missing, forged, expired or unreadable token
  }

  try {
    if (payload?.role === "admin") {
      socket.data.role = "admin";
      return next();
    }

    // Entered with a valid code
    if (payload?.role === "visitor") {
      const currentVersion = (await getSetting("access_code_version")) ?? "0";
      if (payload.v === currentVersion) {
        socket.data.role = "visitor";
        return next();
      }
    }

    // Gate off: let them in, but remember they came through the open door
    if (!(await isGateEnabled())) {
      socket.data.role = "visitor";
      socket.data.publicEntry = true;
      return next();
    }
  } catch (err) {
    console.error("Socket auth check failed:", err);
  }
  return next(new Error("Not authorized"));
});

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});
app.use(helmet());
app.use("/api/access/verify", accessLimiter);
app.use("/api/admin/login", adminLoginLimiter);
app.use("/api/feedback", feedbackLimiter);
app.use("/api", feedbackRoute);
app.use("/api", adminRouter);
app.use("/api/site", adminRouter);
app.use("/api", accessRouter);

const emitTick = (vehicle) => {
  if (vehicle.trip.finished) {
    startNextTrip(vehicle);
    io.emit(`vehicleRoute-${vehicle.id}`, vehicle.route);
  }
  io.emit(`vehicleRoute-${vehicle.id}`, vehicle.route);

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
    segments: vehicle.segments,
    destination: tripEnd(vehicle.segments),
    routeName: vehicle.segments.join("-"),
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

// Many students can share one campus IP, so this limit is generous
const visitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
router.post("/access/visit", visitLimiter, async (req, res) => {
  try {
    // Only counts while the app is public. With the gate on, visits are
    // counted when the code is entered.
    if (await isGateEnabled()) return res.status(204).end();
    await incrementSetting("total_visits");
  } catch (err) {
    // a counting problem should never bother a visitor
    console.error("Could not count visit:", err);
  }
  return res.status(204).end();
});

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

// Fires every 5 seconds. It sends the current location of the vehicles to the users
setInterval(() => {
  for (const key of Object.keys(vehicles)) {
    io.emit(`vehicleUpdate-${vehicles[key].id}`, emitTick(vehicles[key]));
  }
}, 5000);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong." });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Trace backend running on port ${PORT}`);
});
