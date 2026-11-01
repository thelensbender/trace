import rateLimit from "express-rate-limit";

const FIFTEEN_MIN = 15 * 60 * 1000;

const tooMany = (message) => (req, res) =>
  res.status(429).json({ error: message });

// Visitor access code: 10 wrong guesses per 15 min per IP.
// Correct codes don't count (skipSuccessfulRequests).
export const accessLimiter = rateLimit({
  windowMs: FIFTEEN_MIN,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  handler: tooMany("Too many attempts. Try again in a few minutes."),
});

// Admin login: stricter, 5 wrong attempts per 15 min per IP.
export const adminLoginLimiter = rateLimit({
  windowMs: FIFTEEN_MIN,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  handler: tooMany("Too many login attempts. Try again later."),
});

// Feedback: 5 messages per hour per IP, so nobody can flood your inbox.
export const feedbackLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: tooMany("You've sent a lot of feedback. Please try again later."),
});