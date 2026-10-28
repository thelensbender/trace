import { Router } from "express";
import nodemailer from "nodemailer";

export const router = Router();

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

// For Email formatting
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const BRAND = {
  brand: "#4F46E5",
  brandSoft: "#e9edfe",
  page: "#F7F7FB",
  text: "#12121A",
  muted: "#4A4F5C",
  border: "#D9DAE6",
};

function buildFeedbackEmail({ reason, message }) {
  const safeReason = escapeHtml(reason);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const sentAt = new Date().toLocaleString("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  });

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Trace Feedback</title>
    </head>
    <body style="margin:0;padding:0;background:${BRAND.page};">
      <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
        New feedback on Trace: ${safeReason}
      </div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.page};padding:24px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
              <tr>
                <td style="background:${BRAND.brand};padding:24px 28px;">
                  <div style="font-size:22px;font-weight:700;color:#ffffff;letter-spacing:0.5px;">Trace</div>
                  <div style="font-size:14px;color:#e0e7ff;margin-top:4px;">New feedback received</div>
                </td>
              </tr>
              <tr>
                <td style="padding:28px 28px 8px 28px;">
                  <div style="font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${BRAND.muted};margin-bottom:10px;">Reason</div>
                  <span style="display:inline-block;background:${BRAND.brandSoft};color:${BRAND.brand};font-size:15px;font-weight:700;padding:6px 14px;border-radius:999px;">${safeReason}</span>
                </td>
              </tr>
              <tr>
                <td style="padding:20px 28px 28px 28px;">
                  <div style="font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${BRAND.muted};margin-bottom:10px;">Message</div>
                  <div style="border-left:4px solid ${BRAND.brand};background:${BRAND.page};padding:16px 18px;border-radius:0 8px 8px 0;font-size:16px;line-height:1.6;color:${BRAND.text};">
                    ${safeMessage}
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 28px;border-top:1px solid ${BRAND.border};font-size:13px;color:${BRAND.muted};">
                  Sent ${sentAt} (Lagos time) via the Trace feedback form
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>`;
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
      html: buildFeedbackEmail({ reason: cleanReason, message: cleanMessage }),
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Feedback email failed:", err);
    return res.status(500).json({ error: "Could not send feedback" });
  }
});
