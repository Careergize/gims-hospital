import { getDb, closeDb } from '../server/db.mjs';

const required = ['gims_career_jobs', 'gims_career_applications', 'gims_admin_sessions', 'gims_local_admins', 'gims_career_rate_limits', 'gims_diagnostic_enquiries'];
const allowedCodes = new Set(['ENOTFOUND', 'ETIMEDOUT', 'ECONNREFUSED', 'EHOSTUNREACH', 'ER_ACCESS_DENIED_ERROR', 'ER_BAD_DB_ERROR', 'ER_TABLEACCESS_DENIED_ERROR', 'ER_DBACCESS_DENIED_ERROR', 'ER_NOT_SUPPORTED_AUTH_MODE', 'HANDSHAKE_SSL_ERROR', 'CERT_HAS_EXPIRED', 'DEPTH_ZERO_SELF_SIGNED_CERT', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'ERR_TLS_CERT_ALTNAME_INVALID', 'PROTOCOL_CONNECTION_LOST']);
if (!process.env.DATABASE_URL) {
  console.log(JSON.stringify({ ready: false, code: 'DATABASE_URL_NOT_SET' }, null, 2));
  process.exitCode = 2;
} else {
  try {
    const db = getDb();
    await db.query('SELECT 1');
    const placeholders = required.map(() => '?').join(',');
    const [rows] = await db.execute(`SELECT table_name AS tableName FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name IN (${placeholders})`, required);
    const present = new Set(rows.map(row => row.tableName));
    const missingTables = required.filter(name => !present.has(name));
    const ready = missingTables.length === 0;
    console.log(JSON.stringify({ ready, code: ready ? 'REQUIRED_TABLES_PRESENT' : 'REQUIRED_TABLES_MISSING', missingTables }, null, 2));
    if (!ready) process.exitCode = 2;
  } catch (error) {
    console.log(JSON.stringify({ ready: false, code: allowedCodes.has(error.code) ? error.code : 'CONFIGURATION_OR_CONNECTION_ERROR' }, null, 2));
    process.exitCode = 2;
  } finally {
    await closeDb();
  }
}
// No record tables are read and no writes, migrations or email operations run.
