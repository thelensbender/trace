import crypto from "crypto";

// Hash both sides first so the buffers are always the same length,
// which timingSafeEqual requires.
export function safeCompare(a = "", b = "") {
  const hashA = crypto.createHash("sha256").update(String(a)).digest();
  const hashB = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}