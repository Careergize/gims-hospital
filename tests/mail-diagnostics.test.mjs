import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import nodemailer from 'nodemailer';
import { createApp, installErrorHandler } from '../server.mjs';
import { getDb, closeDb } from '../server/db.mjs';
import { safeMailError, verifyMailConnection } from '../server/mail-diagnostics.mjs';

// No external service or shared database is used by these tests.
process.env.DATABASE_URL = 'mysql://test:test@127.0.0.1:1/isolated';
process.env.GIMS_ADMIN_EMAIL = 'admin@example.invalid';
process.env.GIMS_SMTP_HOST = 'smtp.example.invalid';
process.env.GIMS_SMTP_PORT = '465';
process.env.GIMS_SMTP_USER = 'sender@example.invalid';
process.env.GIMS_SMTP_FROM = 'sender@example.invalid';
process.env.GIMS_SMTP_PASSWORD = 'synthetic-only-not-a-real-credential';

const csrf = 'c'.repeat(64);
const token = 'gims_' + 'a'.repeat(64);
const headers = { origin: 'https://gimshealthfinal.manus.space', cookie: `gims_admin_session=${token}`, 'X-CSRF-Token': csrf };

async function withServer(run) {
  const pool = getDb();
  const database = mock.method(pool, 'execute', async (sql) => {
    assert.ok(sql.includes('SELECT i.id, i.email, s.csrf_token'), 'Only staff-session resolution may access the database');
    return [[{ id: 'isolated-admin', email: 'admin@example.invalid', csrf_token: csrf }]];
  });
  const app = createApp({ backend: 'mysql' });
  installErrorHandler(app);
  const server = createServer(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try { await run(`http://127.0.0.1:${server.address().port}`); }
  finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    database.mock.restore();
    await closeDb();
  }
}

test('mail error diagnostics never expose raw responses, messages or credentials', () => {
  const error = { code: 'EAUTH', responseCode: 535, command: 'AUTH PLAIN secret', message: 'private', response: 'private' };
  assert.deepEqual(safeMailError(error), { code: 'EAUTH', responseCode: 535, command: 'AUTH' });
  assert.deepEqual(safeMailError({ code: 'private', responseCode: 999, command: 'private' }), { code: 'UNKNOWN', responseCode: null, command: null });
});

test('SMTP verification closes its independent connection and never sends a message', async () => {
  let checks = 0, closes = 0;
  const transport = mock.method(nodemailer, 'createTransport', options => {
    assert.equal(options.port, 465);
    assert.equal(options.secure, true);
    assert.equal(options.requireTLS, true);
    assert.equal(options.debug, false);
    return { verify: async () => { checks++; }, close: () => { closes++; }, sendMail: () => { throw new Error('Sending is forbidden'); } };
  });
  try {
    assert.deepEqual(await verifyMailConnection(), { ok: true, configured: true, messageSent: false });
    assert.equal(checks, 1);
    assert.equal(closes, 1);
  } finally { transport.mock.restore(); }
});

test('failed SMTP verification returns safe protocol diagnostics and closes the connection', async () => {
  let closes = 0;
  const transport = mock.method(nodemailer, 'createTransport', () => ({
    verify: async () => { throw Object.assign(new Error('private response'), { code: 'ETIMEDOUT', command: 'CONN', response: 'private' }); },
    close: () => { closes++; }
  }));
  try {
    assert.deepEqual(await verifyMailConnection(), { ok: false, configured: true, messageSent: false, code: 'ETIMEDOUT', responseCode: null, command: 'CONN' });
    assert.equal(closes, 1);
  } finally { transport.mock.restore(); }
});

test('live mail endpoint enforces authentication, exact origin, CSRF and cooldown without enquiry SQL', async () => {
  let checks = 0;
  const transport = mock.method(nodemailer, 'createTransport', () => ({ verify: async () => { checks++; }, close: () => {} }));
  try {
    await withServer(async base => {
      const path = base + '/api/admin/mail/verify';
      assert.equal((await fetch(path, { method: 'POST' })).status, 401);
      assert.equal((await fetch(path, { method: 'POST', headers: { ...headers, 'X-CSRF-Token': 'incorrect' } })).status, 403);
      assert.equal((await fetch(path, { method: 'POST', headers: { ...headers, origin: 'https://untrusted.example' } })).status, 403);
      assert.equal(checks, 0);
      const response = await fetch(path, { method: 'POST', headers });
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('Cache-Control'), 'no-store');
      assert.deepEqual(await response.json(), { ok: true, configured: true, messageSent: false });
      assert.equal((await fetch(path, { method: 'POST', headers })).status, 429);
      assert.equal(checks, 1);
    });
  } finally { transport.mock.restore(); }
});

test('approved plain test has exact fixed content and a durable one-attempt guard', async () => {
  const { sendApprovedPlainTest } = await import('../server/mail-diagnostics.mjs');
  const pool = getDb();
  let claimed = false, sends = 0, closes = 0;
  const database = mock.method(pool, 'execute', async (sql, values) => {
    assert.ok(sql.startsWith('INSERT IGNORE INTO gims_career_rate_limits'));
    assert.equal(values.length, 1);
    assert.match(values[0], /^[a-f0-9]{64}$/);
    const affectedRows = claimed ? 0 : 1;
    claimed = true;
    return [{ affectedRows }];
  });
  const transport = mock.method(nodemailer, 'createTransport', () => ({
    sendMail: async message => {
      sends++;
      assert.equal(message.to, 'admin@gimshealth.org');
      assert.equal(message.subject, 'GIMS website email delivery test');
      assert.equal(message.text, 'This is a website email delivery test. No patient enquiry has been submitted or resent.');
      assert.equal(message.attachments, undefined);
      assert.equal(message.disableFileAccess, true);
      assert.equal(message.disableUrlAccess, true);
      return { accepted: ['admin@gimshealth.org'], rejected: [] };
    }, close: () => { closes++; }
  }));
  try {
    assert.deepEqual(await sendApprovedPlainTest(), { status: 'accepted', attempted: true, providerAccepted: true });
    assert.deepEqual(await sendApprovedPlainTest(), { status: 'already_attempted', attempted: false, providerAccepted: null });
    assert.equal(sends, 1);
    assert.equal(closes, 1);
  } finally { transport.mock.restore(); database.mock.restore(); await closeDb(); }
});

test('unconfirmed plain-test attempts remain locked and expose only safe error metadata', async () => {
  const { sendApprovedPlainTest } = await import('../server/mail-diagnostics.mjs');
  const pool = getDb();
  let claimed = false, sends = 0;
  const database = mock.method(pool, 'execute', async sql => {
    assert.ok(sql.startsWith('INSERT IGNORE INTO gims_career_rate_limits'));
    const affectedRows = claimed ? 0 : 1;
    claimed = true;
    return [{ affectedRows }];
  });
  const transport = mock.method(nodemailer, 'createTransport', () => ({
    sendMail: async () => { sends++; throw Object.assign(new Error('private'), { code: 'ESOCKET', command: 'DATA', response: 'private' }); },
    close: () => {}
  }));
  try {
    assert.deepEqual(await sendApprovedPlainTest(), { status: 'unconfirmed', attempted: true, providerAccepted: null, code: 'ESOCKET', responseCode: null, command: 'DATA' });
    assert.equal((await sendApprovedPlainTest()).status, 'already_attempted');
    assert.equal(sends, 1);
  } finally { transport.mock.restore(); database.mock.restore(); await closeDb(); }
});

test('plain-test endpoint rejects missing staff access or confirmation without calling SMTP', async () => {
  const transport = mock.method(nodemailer, 'createTransport', () => { throw new Error('No test email authorized'); });
  try {
    await withServer(async base => {
      const path = base + '/api/admin/mail/plain-test';
      assert.equal((await fetch(path, { method: 'POST' })).status, 401);
      assert.equal((await fetch(path, { method: 'POST', headers })).status, 400);
      assert.equal((await fetch(path, { method: 'POST', headers: { ...headers, 'X-CSRF-Token': 'incorrect' } })).status, 403);
      assert.equal(transport.mock.callCount(), 0);
    });
  } finally { transport.mock.restore(); }
});
