import mysql from 'mysql2/promise';
import { readFileSync } from 'node:fs';

let pool;
export function getDb() {
  if (!pool) {
    if (!process.env.DATABASE_URL) throw new Error('The database connection is not configured.');
    const options = process.env.DATABASE_SSL === 'true'
      ? {
          uri: process.env.DATABASE_URL,
          ssl: {
            rejectUnauthorized: true,
            ...(process.env.DATABASE_SSL_CA_FILE ? { ca: readFileSync(process.env.DATABASE_SSL_CA_FILE, 'utf8') } : {})
          }
        }
      : process.env.DATABASE_URL;
    pool = mysql.createPool(options);
  }
  return pool;
}
export async function closeDb() {
  if (pool) { await pool.end(); pool = undefined; }
}
export async function databaseReady() {
  try {
    const [rows] = await getDb().query("SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name IN ('gims_career_jobs','gims_career_applications','gims_admin_sessions','gims_local_admins','gims_career_rate_limits','gims_diagnostic_enquiries')");
    return Number(rows[0].n) === 6;
  } catch { return false; }
}
