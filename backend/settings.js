import { pool } from "./db.js";

export async function getSetting(key) {
  const result = await pool.query("SELECT value FROM settings WHERE key = $1", [
    key,
  ]);
  return result.rows[0]?.value ?? null;
}
export async function setSetting(key, value) {
  const result = await pool.query(
    `INSERT INTO settings (key, value) VALUES ($1, $2)
 ON CONFLICT (key) DO UPDATE SET value = $2`,
    [key, value],
  );
}

export async function incrementSetting(key) {
  const result = await pool.query(
    `INSERT INTO settings (key, value) VALUES ($1, '1')
     ON CONFLICT (key) DO UPDATE
     SET value = ((settings.value)::bigint + 1)::text
     RETURNING value`,
    [key],
  );
  return Number(result.rows[0].value);
}
