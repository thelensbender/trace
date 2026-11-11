import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { safeCompare } from "./safeCompare.js";
import { setSetting, getSetting } from "./settings.js";
import { VehicleType } from "./vehicles.js";
import { vehicles, addVehicle, removeVehicle } from "./vehicleManager.js";
import { findTrip, getPlaces, randomTrip, tripEnd } from "./routes.js";

export const router = Router();

router.post("/admin/login", (req, res) => {
  const { password } = req.body ?? {};

  if (typeof password !== "string") {
    return res.status(400).json({ error: "Invalid request" });
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Wrong password" });
  }

  if (safeCompare(password, process.env.ADMIN_PASSWORD)) {
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });
    return res.json({ token });
  } else {
    return res.status(401).json({ error: "Wrong password." });
  }
});

function requireAdmin(req, res, next) {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    if (payload.role !== "admin") {
      return res.status(401).json({ error: "Not authorized" });
    }
    next();
  } catch {
    return res.status(401).json({ error: "Not authorized" });
  }
}

router.get("/admin/check", requireAdmin, (req, res) => {
  res.json({ ok: true });
});

router.put("/admin/access-code", requireAdmin, async (req, res) => {
  const { code } = req.body ?? {};

  if (typeof code !== "string" || code.length < 10) {
    return res
      .status(400)
      .json({ error: "Code must be at least 10 characters" });
  }

  try {
    const hash = await bcrypt.hash(code, 10);
    await setSetting("access_code_hash", hash);
    // A new version value makes every older visitor token invalid
    await setSetting("access_code_version", Date.now().toString());

    // Disconnect visitors who are connected right now
    const io = req.app.get("io");
    for (const s of io.sockets.sockets.values()) {
      if (s.data.role === "visitor" && !s.data.publicEntry) {
        s.emit("access-revoked");
        s.disconnect(true);
      }
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error("Could not save access code:", err);
    return res.status(500).json({ error: "Could not save access code" });
  }
});

router.get("/admin/stats", requireAdmin, async (req, res) => {
  try {
    const io = req.app.get("io");
    let connectedNow = 0;
    for (const s of io.sockets.sockets.values()) {
      if (s.data.role === "visitor") connectedNow++;
    }
    const totalVisits = Number((await getSetting("total_visits")) ?? 0);
    return res.json({ connectedNow, totalVisits });
  } catch (err) {
    console.error("Could not load stats:", err);
    return res.status(500).json({ error: "Could not load stats" });
  }
});

function validateVehicleInput({ id, type, start, end }, validPlaces) {
  if (typeof id !== "string" || !/^[A-Za-z0-9 _-]{1,30}$/.test(id.trim())) {
    return "Vehicle ID must be 1 to 30 letters, numbers, spaces, - or _.";
  }
  if (!["bus", "keke"].includes(type)) {
    return "Vehicle type must be bus or keke.";
  }
  if (!validPlaces.includes(start) || !validPlaces.includes(end)) {
    return "Start and end must be known places.";
  }
  return null;
}

// Places for the start/end dropdowns
router.get("/admin/places", requireAdmin, (req, res) => {
  res.json(getPlaces());
});

// "Build a route for me": a random start and end for the form to fill in
router.get("/admin/random-trip", requireAdmin, (req, res) => {
  const places = getPlaces();
  const start = places[Math.floor(Math.random() * places.length)];
  res.json({ start, end: tripEnd(randomTrip(start)) });
});

// Vehicles currently running
router.get("/admin/vehicles", requireAdmin, (req, res) => {
  res.json(
    Object.values(vehicles).map((v) => ({
      id: v.id,
      type: v.type,
      segments: v.segments,
      status: v.trip.status,
    })),
  );
});

// Create a vehicle
router.post("/admin/vehicles", requireAdmin, (req, res) => {
  // inside the create handler:
  const problem = validateVehicleInput(req.body, getPlaces());
  if (problem) {
    return res.status(400).json({ error: problem });
  }

  const { id, type, start, end } = req.body ?? {};
  const vehicleId = typeof id === "string" ? id.trim() : "";

  if (!/^[A-Za-z0-9]{2,12}$/.test(vehicleId)) {
    return res
      .status(400)
      .json({ error: "ID must be 2-12 letters or numbers" });
  }
  if (!Object.values(VehicleType).includes(type)) {
    return res.status(400).json({ error: "Choose bus or keke" });
  }
  const trip = findTrip(start, end);
  if (!trip) {
    return res.status(400).json({ error: "No route between those places" });
  }

  try {
    addVehicle(vehicleId, type, trip);
  } catch (err) {
    return res.status(409).json({ error: err.message });
  }
  res.status(201).json({ id: vehicleId, segments: trip });
});

// Remove one vehicle
router.delete("/admin/vehicles/:id", requireAdmin, (req, res) => {
  if (!removeVehicle(req.params.id)) {
    return res.status(404).json({ error: "Vehicle not found" });
  }
  res.json({ ok: true });
});

router.put("/admin/indexing", requireAdmin, async (req, res) => {
  const { allowIndexing } = req.body;
  if (typeof allowIndexing !== "boolean") {
    return res
      .status(400)
      .json({ error: "allowIndexing must be true or false." });
  }
  await setSetting("allow_indexing", String(allowIndexing));
  res.json({ allowIndexing });
});

router.get("/admin/indexing", async (req, res) => {
  try {
    const value = await getSetting("allow_indexing");
    res.json({ allowIndexing: value === "true" });
  } catch (err) {
    console.error(err);
    res.json({ allowIndexing: false }); // fail safe: stay hidden
  }
});

router.put("/admin/access-gate", requireAdmin, async (req, res) => {
  const { gateEnabled } = req.body ?? {};
  if (typeof gateEnabled !== "boolean") {
    return res
      .status(400)
      .json({ error: "gateEnabled must be true or false." });
  }
  try {
    await setSetting("access_gate_enabled", String(gateEnabled));

    // Gate switched ON: send out everyone who came in without a code.
    // People who entered the code stay connected.
    if (gateEnabled) {
      const io = req.app.get("io");
      for (const s of io.sockets.sockets.values()) {
        if (s.data.publicEntry) {
          s.emit("access-revoked");
          s.disconnect(true);
        }
      }
    }

    res.json({ gateEnabled });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save the setting." });
  }
});
