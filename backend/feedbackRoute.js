const { Router } = require("express");
const nodemailer = require("nodemailer");

const router = Router();

// created on first use, so .env is already loaded by then
let transporter;
function getTransporter() {
  transporter ??= nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
  return transporter;
}

router.post("/feedback", async (req, res) => {
  const { reason, message } = req.body ?? {};

  if (typeof reason !== "string" || typeof message !== "string") {
    return res.status(400).json({ error: "Invalid feedback" });
  }
  const cleanReason = reason
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 50);
  const cleanMessage = message.trim().slice(0, 2000);
  if (!cleanReason || !cleanMessage) {
    return res.status(400).json({ error: "Reason and message are required" });
  }

  try {
    await getTransporter().sendMail({
      from: `"Trace Feedback" <${process.env.GMAIL_USER}>`,
      to: process.env.FEEDBACK_TO,
      subject: `[Trace Feedback] ${cleanReason}`,
      text: `Reason: ${cleanReason}\n\n${cleanMessage}`,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Feedback email failed:", err);
    return res.status(500).json({ error: "Could not send feedback" });
  }
});

module.exports = router;
