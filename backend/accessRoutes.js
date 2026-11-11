import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { isGateEnabled } from "./accessGate.js";
import { getSetting, incrementSetting } from "./settings.js";

export const router = Router();

router.post("/access/verify", async (req, res) => {
  const { code } = req.body ?? {};

  if (typeof code !== "string") {
    return res.status(400).json({ error: "Invalid request" });
  }

  try {
    const storedHash = await getSetting("access_code_hash");

    // No code has been set yet: nobody gets in
    if (!storedHash) {
      return res.status(401).json({ error: "Wrong code" });
    }

    const matches = await bcrypt.compare(code, storedHash);
    if (!matches) {
      return res.status(401).json({ error: "Wrong code" });
    }
    try {
      await incrementSetting("total_visits");
    } catch (err) {
      // a counting problem should never stop a visitor from getting in
      console.error("Could not count visit:", err);
    }

    const version = (await getSetting("access_code_version")) ?? "0";
    const token = jwt.sign(
      { role: "visitor", v: version },
      process.env.JWT_SECRET,
      {
        expiresIn: "2h",
      },
    );
    return res.json({ token });
  } catch (err) {
    console.error("Access check failed:", err);
    return res.status(500).json({ error: "Something went wrong" });
  }
});

// Public: the frontend asks this before deciding whether to show the code screen
router.get("/access/status", async (req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    res.json({ gateEnabled: await isGateEnabled() });
  } catch (err) {
    console.error("Could not read gate status:", err);
    res.json({ gateEnabled: true }); // fail safe: stay locked
  }
});