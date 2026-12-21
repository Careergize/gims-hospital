import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { randomUUID, createHash } from 'node:crypto';
import { createApp, installErrorHandler } from '../server.mjs';
import { getDb, closeDb } from '../server/db.mjs';
import { getTransport } from '../server/mail.mjs';

// The parent must run this only through the isolated real-DB test harness.
// Without its explicit guard, no pool is obtained and no HTTP/SMTP work occurs.
const isolated = process.env.MANUS_WEBDEV_TEST_ACTIVE === '1';
const primary = 'admin@gimshealth.org', copy = 'info@gimshealth.org';
const providerSecret = 'SYNTHETIC-PROVIDER-DETAIL-MUST-NOT-LEAK';

test('Contact HTTP recording and notification integration in an isolated database', { skip: !isolated }, async t => {
  assert.equal(process.env.MANUS_WEBDEV_TEST_ACTIVE, '1');
  const smtpKeys = ['GIMS_SMTP_HOST', 'GIMS_SMTP_PORT', 'GIMS_SMTP_USER', 'GIMS_SMTP_FROM', 'GIMS_SMTP_PASSWORD'];
  const oldSettings = Object.fromEntries(smtpKeys.map(key => [key, process.env[key]]));
  Object.assign(process.env, { GIMS_SMTP_HOST: 'smtp.example.invalid', GIMS_SMTP_PORT: '465',
    GIMS_SMTP_USER: 'sender@example.invalid', GIMS_SMTP_FROM: 'sender@example.invalid',
    GIMS_SMTP_PASSWORD: 'synthetic-only-not-a-real-credential' });
  const pool = getDb();
  const app = createApp({ backend: 'mysql' }); installErrorHandler(app);
  const server = createServer(app); server.listen(0, '127.0.0.1'); await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  const origin = 'https://gimshealthfinal.manus.space';
  // server.mjs trusts one proxy hop. A documentation-only IP separates this
  // suite from other integrations; there are exactly 20 rate-limited POSTs.
  const suiteIp = '198.51.100.63', rateIp = '198.51.100.64';
  let outcome = 'accepted';
  const messages = [], recordedAtSend = [];
  const smtp = mock.method(getTransport(), 'sendMail', async message => {
    messages.push(message);
    const reference = message.subject.match(/GIMS-CT-\d{4}-[A-F0-9]{8}/)?.[0];
    const [rows] = await pool.execute('SELECT * FROM gims_diagnostic_enquiries WHERE reference = ?', [reference || 'NO-SYNTHETIC-REFERENCE']);
    recordedAtSend.push({ message, rows });
    if (outcome === 'timeout') throw Object.assign(new Error(providerSecret), { code: 'ETIMEDOUT', command: 'DATA', response: providerSecret });
    if (outcome === 'partial') return { accepted: [primary], rejected: [copy], response: providerSecret };
    if (outcome === 'empty') return { accepted: [], rejected: [], response: providerSecret };
    if (outcome === 'rejected') return { accepted: [], rejected: [primary, copy], response: providerSecret };
    return { accepted: [primary, copy], rejected: [], response: providerSecret };
  });
  const fields = (patch = {}) => ({ submissionId: randomUUID(), type: 'contact', name: 'Synthetic HTTP Contact Example',
    phone: '+231 770 000 000', service: 'General Consultation', message: 'Synthetic contact HTTP integration only', ...patch });
  async function post(data, { path = '/api/contact/enquiries', headers = {}, file = false, ip = suiteIp } = {}) {
    const body = new FormData();
    for (const [key, value] of Object.entries(data)) if (value !== undefined) body.set(key, value);
    if (file) body.set('prescription', new Blob(['%PDF-1.7\nSynthetic only\n%%EOF'], { type: 'application/pdf' }), 'synthetic.pdf');
    const response = await fetch(base + path, { method: 'POST', headers: {
      Origin: origin, 'X-GIMS-Request': '1', 'X-Forwarded-For': ip, ...headers
    }, body });
    const json = await response.json();
    assert.doesNotMatch(JSON.stringify(json), new RegExp(providerSecret));
    return { status: response.status, body: json, cache: response.headers.get('cache-control'), cors: response.headers.get('access-control-allow-origin') };
  }
  async function records(submissionId) {
    const [rows] = await pool.execute('SELECT * FROM gims_diagnostic_enquiries WHERE submission_id = ?', [submissionId]);
    return rows;
  }
  async function noRecord(data, result, expected = 400) {
    assert.equal(result.status, expected);
    assert.equal(result.cache, 'no-store');
    assert.equal((await records(data.submissionId)).length, 0);
  }
  let rateBucket;
  try {
    await t.test('contact is recorded before SMTP, ignores malicious recipient fields, and replays without resending', async () => {
      const data = fields({ type: undefined, to: 'attacker@example.invalid', cc: 'attacker@example.invalid', bcc: 'attacker@example.invalid', email: 'attacker@example.invalid' });
      const before = messages.length;
      const result = await post(data);
      assert.equal(result.status, 201); assert.equal(result.cache, 'no-store'); assert.equal(result.cors, null);
      assert.match(result.body.reference, new RegExp(`^GIMS-CT-${new Date().getUTCFullYear()}-[A-F0-9]{8}$`));
      assert.equal(result.body.emailStatus, 'sent');
      const rows = await records(data.submissionId);
      assert.equal(rows.length, 1);
      const row = rows[0];
      assert.equal(row.reference, result.body.reference); assert.equal(row.enquiry_type, 'contact');
      assert.equal(row.full_name, data.name); assert.equal(row.mobile, data.phone); assert.equal(row.service, data.service); assert.equal(row.details, data.message);
      for (const field of ['email', 'whatsapp', 'dob', 'preferred_date', 'time_slot', 'referrer_name', 'referrer_organization']) assert.equal(row[field], '', field);
      assert.equal(row.referral_source, 'Not applicable');
      for (const field of ['prescription_data', 'prescription_filename', 'prescription_mime', 'prescription_size']) assert.equal(row[field], null, field);
      assert.equal(row.email_status, 'sent'); assert.equal(row.email_attempts, 1);
      assert.equal(messages.length, before + 1);
      const evidence = recordedAtSend[before];
      assert.equal(evidence.rows.length, 1, 'the committed enquiry must exist before sendMail');
      assert.equal(evidence.rows[0].submission_id, data.submissionId); assert.equal(evidence.rows[0].email_status, 'sending');
      const mail = evidence.message;
      assert.equal(mail.to, primary); assert.equal(mail.cc, copy); assert.ok(!mail.replyTo); assert.ok(!mail.bcc);
      assert.match(mail.subject, /Contact enquiry/); assert.match(mail.text, /Inquiry type: General Consultation/);
      assert.match(mail.text, /Phone \/ WhatsApp(?: Number)?: \+231 770 000 000/); assert.ok(mail.text.includes(`Message: ${data.message}`));
      assert.equal(mail.attachments.length, 0); assert.equal(mail.disableFileAccess, true); assert.equal(mail.disableUrlAccess, true);
      assert.doesNotMatch(JSON.stringify(mail), /attacker@example\.invalid/);
      assert.doesNotMatch(mail.text, /Preferred date:|Time slot:|Date of birth:|Referral source:|prescription|medical information|malware scanning/i);
      const replay = await post(data);
      assert.equal(replay.status, 201); assert.equal(replay.body.reference, result.body.reference); assert.equal(replay.body.emailStatus, 'sent');
      const changed = await post({ ...data, message: 'Changed synthetic contact message' });
      assert.equal(changed.status, 409); assert.equal(messages.length, before + 1);
      assert.equal((await records(data.submissionId))[0].details, data.message);
      assert.doesNotMatch(JSON.stringify(result.body), /Synthetic HTTP Contact Example|770 000 000|Synthetic contact HTTP integration only/);
    });
    await t.test('concurrent duplicates recover an actual unique-key collision with one record and one mail', async () => {
      const data = fields(); const before = messages.length;
      const execute = pool.execute;
      let initialReads = 0, collisions = 0, release;
      const gate = new Promise(resolve => { release = resolve; });
      const synchronize = mock.method(pool, 'execute', async function(sql, values) {
        if (sql.startsWith('SELECT id, reference, payload_hash, email_status') && values?.[0] === data.submissionId && initialReads < 2) {
          const result = await execute.call(this, sql, values);
          initialReads++;
          if (initialReads === 2) release();
          await gate;
          return result;
        }
        try { return await execute.call(this, sql, values); }
        catch (error) {
          if (sql.includes('INSERT INTO gims_diagnostic_enquiries') && values?.includes(data.submissionId) && error.code === 'ER_DUP_ENTRY') collisions++;
          throw error;
        }
      });
      try {
        const results = await Promise.all([post(data), post(data)]);
        assert.ok(results.every(result => result.status === 201));
        assert.equal(results[0].body.reference, results[1].body.reference);
        assert.equal(initialReads, 2); assert.equal(collisions, 1);
        assert.equal(messages.length, before + 1);
        const rows = await records(data.submissionId); assert.equal(rows.length, 1); assert.equal(rows[0].email_attempts, 1);
      } finally { release(); synchronize.mock.restore(); }
    });
    await t.test('partial, empty-acceptance, timeout, and rejected notifications preserve DB status and stable replay', async () => {
      for (const [mode, expected] of [['partial', 'partial'], ['empty', 'uncertain'], ['timeout', 'uncertain'], ['rejected', 'failed']]) {
        outcome = mode; const data = fields(); const before = messages.length;
        const result = await post(data);
        assert.equal(result.status, 201); assert.equal(result.body.emailStatus, expected);
        const replay = await post(data);
        assert.equal(replay.status, 201); assert.equal(replay.body.reference, result.body.reference); assert.equal(replay.body.emailStatus, expected);
        assert.equal(messages.length, before + 1);
        const [row] = await records(data.submissionId);
        assert.equal(row.email_status, expected); assert.equal(row.email_attempts, 1);
      }
      outcome = 'accepted';
    });
    await t.test('notification processing failure after recording retains the reference and never claims it was unsaved', async () => {
      const data = fields(); const before = messages.length; const execute = pool.execute;
      const failure = mock.method(pool, 'execute', async function(sql, values) {
        if (sql.includes("email_status = 'sending'")) throw new Error(providerSecret);
        return execute.call(this, sql, values);
      });
      try {
        const result = await post(data);
        assert.equal(result.status, 201); assert.equal(result.body.emailStatus, 'uncertain');
        assert.match(result.body.reference, /^GIMS-CT-/); assert.equal(messages.length, before);
        const [row] = await records(data.submissionId); assert.equal(row.reference, result.body.reference);
      } finally { failure.mock.restore(); }
    });
    await t.test('invalid service or missing phone, uploads, and legacy endpoint contact requests fail before recording or sending', async () => {
      const before = messages.length;
      for (const patch of [{ service: 'Unknown inquiry type' }, { phone: '' }]) {
        const data = fields(patch); await noRecord(data, await post(data));
      }
      const upload = fields(); await noRecord(upload, await post(upload, { file: true }));
      for (const path of ['/api/enquiries', '/api/diagnostics/enquiries']) {
        const data = fields(); await noRecord(data, await post(data, { path }));
      }
      assert.equal(messages.length, before);
    });
    await t.test('origin, custom submission-header, and fetch-site guards reject before recording or sending', async () => {
      const before = messages.length;
      for (const headers of [{ Origin: 'https://untrusted.example.invalid' }, { 'X-GIMS-Request': '' }, { 'Sec-Fetch-Site': 'cross-site' }]) {
        const data = fields(); const result = await post(data, { headers }); await noRecord(data, result, 403); assert.equal(result.cors, null);
      }
      assert.equal(messages.length, before);
    });
    await t.test('contact uses the same 20-per-IP hourly rate bucket as diagnostics', async () => {
      const hour = Math.floor(Date.now() / 3600000);
      rateBucket = createHash('sha256').update(`${process.env.MANUS_JWT_SECRET || ''}:${rateIp}:${hour}`).digest('hex');
      await pool.execute(`INSERT INTO gims_career_rate_limits (bucket_key, attempts, window_start, expires_at)
        VALUES (?, 20, UTC_TIMESTAMP(), DATE_ADD(UTC_TIMESTAMP(), INTERVAL 2 HOUR)) ON DUPLICATE KEY UPDATE attempts = 20`, [rateBucket]);
      const data = fields(); const before = messages.length;
      await noRecord(data, await post(data, { ip: rateIp }), 429); assert.equal(messages.length, before);
      const [rows] = await pool.execute('SELECT attempts FROM gims_career_rate_limits WHERE bucket_key = ?', [rateBucket]);
      assert.equal(rows[0].attempts, 21);
    });
    await t.test('contact has no public GET list, reference lookup, or submission lookup', async () => {
      for (const path of ['/api/contact/enquiries', '/api/contact/enquiries/GIMS-CT-2026-00000002', `/api/contact/enquiries?submissionId=${randomUUID()}`]) {
        const response = await fetch(base + path);
        assert.equal(response.status, 404); assert.equal(response.headers.get('cache-control'), 'no-store');
        assert.doesNotMatch(await response.text(), /Synthetic HTTP Contact Example|770 000 000|Synthetic contact HTTP integration only/);
      }
    });
  } finally {
    smtp.mock.restore();
    server.closeAllConnections(); await new Promise(resolve => server.close(resolve));
    try { if (rateBucket) await pool.execute('DELETE FROM gims_career_rate_limits WHERE bucket_key = ?', [rateBucket]); }
    finally {
      await closeDb();
      for (const key of smtpKeys) {
        if (oldSettings[key] === undefined) delete process.env[key]; else process.env[key] = oldSettings[key];
      }
    }
  }
});
