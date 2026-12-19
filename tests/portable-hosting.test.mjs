import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { getDb, closeDb } from '../server/db.mjs';
import { requireSameOrigin } from '../server/auth.mjs';

// Never execute a query, connect to MySQL, contact SMTP, or use real credentials.
const keys = ['DATABASE_URL', 'DATABASE_SSL', 'DATABASE_SSL_CA_FILE'];
async function withDatabaseEnvironment(values, run) {
  await closeDb();
  const saved = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  for (const key of keys) delete process.env[key];
  Object.assign(process.env, values);
  try { await run(); }
  finally {
    await closeDb();
    for (const key of keys) saved[key] === undefined ? delete process.env[key] : process.env[key] = saved[key];
  }
}

test('missing external database configuration fails before any connection can be created', async () => {
  await withDatabaseEnvironment({}, () => assert.throws(() => getDb(), /database connection is not configured/));
});

test('remote-database TLS remains verified and pool configuration alone opens no connection', async () => {
  await withDatabaseEnvironment({ DATABASE_URL: 'mysql://fixture:fixture@127.0.0.1:9/gims_export_fixture', DATABASE_SSL: 'true' }, () => {
    const pool = getDb();
    assert.equal(pool.pool.config.connectionConfig.ssl.rejectUnauthorized, true);
    assert.equal(pool.pool._allConnections.length, 0);
  });
});

test('a missing configured CA file fails closed without a database connection', async () => {
  await withDatabaseEnvironment({ DATABASE_URL: 'mysql://fixture:fixture@127.0.0.1:9/gims_export_fixture', DATABASE_SSL: 'true', DATABASE_SSL_CA_FILE: '/nonexistent/gims-export-fixture-ca.pem' }, () => {
    assert.throws(() => getDb(), error => error.code === 'ENOENT');
  });
});

test('hospital origins are accepted and unlisted hosts remain rejected by actual origin validation', () => {
  for (const origin of ['https://www.gimshealth.org', 'https://gimshealth.org']) {
    assert.equal(requireSameOrigin({ headers: { origin, 'sec-fetch-site': 'same-origin' } }), origin);
  }
  assert.throws(() => requireSameOrigin({ headers: { origin: 'https://unlisted-host.example', 'sec-fetch-site': 'same-origin' } }), /Invalid request origin/);
});

test('every public hospital image is bundled locally with its recorded checksum', () => {
  const manifest = JSON.parse(readFileSync(new URL('../PUBLIC-ASSETS.json', import.meta.url), 'utf8'));
  assert.equal(manifest.length, 8);
  for (const image of manifest) {
    const path = new URL('../public' + image.path, import.meta.url);
    assert.ok(existsSync(path));
    const bytes = readFileSync(path);
    assert.equal(bytes.length, image.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), image.sha256);
  }
});

test('all three rate-limit callers use the independently configured GIMS secret', () => {
  for (const name of ['auth.mjs', 'careers-api.mjs', 'diagnostics-api.mjs']) {
    const source = readFileSync(new URL('../server/' + name, import.meta.url), 'utf8');
    assert.match(source, /process\.env\.GIMS_RATE_LIMIT_SECRET/);
    assert.doesNotMatch(source, /MANUS_JWT_SECRET/);
  }
});
