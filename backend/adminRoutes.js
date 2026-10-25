import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { setSetting, getSetting } from "./settings.js";

export const router = Router();

router.post("/admin/login", (req, res) => {
  const { password } = req.body ?? {};

  if (typeof password !== "string") {
    return res.status(400).json({ error: "Invalid request" });
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Wrong password" });
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
    expiresIn: "2h",
  });
  return res.json({ token });
});

function requireAdmin(req, res, next) {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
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
      if (s.data.role === "visitor") s.disconnect(true);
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