import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { createApp, installErrorHandler } from '../server.mjs';
import { getDb, closeDb } from '../server/db.mjs';
import { getTransport } from '../server/mail.mjs';

// This suite must never operate against the shared production database.
const isolated = process.env.MANUS_WEBDEV_TEST_ACTIVE === '1';

test('Doctor HTTP recording and mail integration in an isolated database', { skip: !isolated }, async t => {
  const pool = getDb();
  const app = createApp({ backend: 'mysql' }); installErrorHandler(app);
  const server = createServer(app); server.listen(0, '127.0.0.1'); await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  const origin = 'https://gimshealthfinal.manus.space';
  let sends = 0, outcome = 'accepted';
  const smtp = mock.method(getTransport(), 'sendMail', async message => {
    sends++;
    assert.equal(message.to, 'admin@gimshealth.org');
    assert.equal(message.replyTo, 'test@example.invalid');
    assert.ok(message.text.includes('Synthetic HTTP Example'));
    assert.ok(Array.isArray(message.attachments));
    if (message.subject.includes('Doctor enquiry')) {
      assert.ok(message.text.includes('Department: Pediatrics'));
      assert.equal(message.attachments.length, 0);
      assert.doesNotMatch(message.text, /Referral source:/);
    }
    if (outcome === 'timeout') throw Object.assign(new Error('Synthetic timeout'), { code: 'ETIMEDOUT', command: 'DATA' });
    if (outcome === 'rejected') return { accepted: [], rejected: ['admin@gimshealth.org'] };
    return { accepted: ['admin@gimshealth.org'], rejected: [] };
  });
  const fields = (patch = {}) => ({
    submissionId: randomUUID(), type: 'doctor', name: 'Synthetic HTTP Example', email: 'test@example.invalid',
    mobile: '+231 770 000 000', whatsapp: '+231 770 000 000', dob: '1990-01-01', service: 'Pediatrics',
    preferredDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10), timeSlot: 'Morning', details: 'Synthetic integration only', ...patch
  });
  async function post(data, { path = '/api/enquiries', headers = {}, file = false } = {}) {
    const body = new FormData(); for (const [key, value] of Object.entries(data)) body.set(key, value);
    if (file) body.set('prescription', new Blob(['%PDF-1.7\nSynthetic only\n%%EOF'], { type: 'application/pdf' }), 'synthetic.pdf');
    const response = await fetch(base + path, { method: 'POST', headers: { Origin: origin, 'X-GIMS-Request': '1', ...headers }, body });
    return { status: response.status, body: await response.json(), cache: response.headers.get('cache-control') };
  }
  async function count() { const [rows] = await pool.execute('SELECT COUNT(*) AS n FROM gims_diagnostic_enquiries'); return Number(rows[0].n); }
  try {
    await t.test('Doctor is stored before sending, uses GIMS-DR and replays without another email', async () => {
      const data = fields(); const before = sends;
      const result = await post(data);
      assert.equal(result.status, 201); assert.equal(result.cache, 'no-store');
      assert.match(result.body.reference, /^GIMS-DR-\d{4}-[A-F0-9]{8}$/);
      assert.equal(result.body.emailStatus, 'sent');
      const [rows] = await pool.execute('SELECT * FROM gims_diagnostic_enquiries WHERE submission_id = ?', [data.submissionId]);
      assert.equal(rows.length, 1); assert.equal(rows[0].enquiry_type, 'doctor');
      assert.equal(rows[0].service, 'Pediatrics'); assert.equal(rows[0].referral_source, 'Not applicable');
      assert.equal(rows[0].prescription_data, null); assert.equal(rows[0].email_status, 'sent'); assert.equal(rows[0].email_attempts, 1);
      const replay = await post(data); assert.equal(replay.status, 201); assert.equal(replay.body.reference, result.body.reference);
      assert.equal(sends, before + 1);
      const changed = await post({ ...data, details: 'Different synthetic details' });
      assert.equal(changed.status, 409); assert.equal(sends, before + 1);
    });
    await t.test('concurrent duplicate submission produces one record and one notification', async () => {
      const data = fields(); const before = sends;
      const results = await Promise.all([post(data), post(data)]);
      assert.ok(results.every(result => result.status === 201));
      assert.equal(results[0].body.reference, results[1].body.reference); assert.equal(sends, before + 1);
      const [rows] = await pool.execute('SELECT COUNT(*) AS n FROM gims_diagnostic_enquiries WHERE submission_id = ?', [data.submissionId]);
      assert.equal(Number(rows[0].n), 1);
    });
    await t.test('provider rejection and uncertain outcomes remain recorded and are not replayed', async () => {
      for (const [mode, expected] of [['rejected', 'failed'], ['timeout', 'uncertain']]) {
        outcome = mode; const data = fields(); const before = sends;
        const result = await post(data); assert.equal(result.status, 201); assert.equal(result.body.emailStatus, expected);
        const replay = await post(data); assert.equal(replay.body.reference, result.body.reference);
        assert.equal(replay.body.emailStatus, expected); assert.equal(sends, before + 1);
      }
      outcome = 'accepted';
    });
    await t.test('post-record notification exception retains the reference instead of returning an unsaved error', async () => {
      const data = fields(); const before = sends; const execute = pool.execute;
      const failure = mock.method(pool, 'execute', async function(sql, values) {
        if (sql.includes("email_status = 'sending'")) throw new Error('Synthetic notification database exception');
        return execute.call(this, sql, values);
      });
      try {
        const result = await post(data); assert.equal(result.status, 201); assert.equal(result.body.emailStatus, 'uncertain');
        assert.match(result.body.reference, /^GIMS-DR-/); assert.equal(sends, before);
        const [rows] = await pool.execute('SELECT reference FROM gims_diagnostic_enquiries WHERE submission_id = ?', [data.submissionId]);
        assert.equal(rows[0].reference, result.body.reference);
      } finally { failure.mock.restore(); }
    });
    await t.test('invalid Doctor requests and uploaded documents are rejected before recording', async () => {
      const before = await count(); const sentBefore = sends;
      for (const patch of [{ service: 'Unknown department' }, { dob: '2999-01-01' }, { preferredDate: '2099-02-30' }, { timeSlot: 'Midnight' }]) {
        assert.equal((await post(fields(patch))).status, 400);
      }
      assert.equal((await post(fields(), { file: true })).status, 400);
      assert.equal((await post(fields(), { path: '/api/diagnostics/enquiries' })).status, 400);
      assert.equal(await count(), before); assert.equal(sends, sentBefore);
    });
    await t.test('origin and submission-header guards reject before recording or sending', async () => {
      const before = await count(); const sentBefore = sends;
      assert.equal((await post(fields(), { headers: { Origin: 'https://untrusted.example' } })).status, 403);
      assert.equal((await post(fields(), { headers: { 'X-GIMS-Request': '' } })).status, 403);
      assert.equal(await count(), before); assert.equal(sends, sentBefore);
      assert.equal((await fetch(base + '/api/enquiries')).status, 404);
    });
    await t.test('existing Labs and Scan endpoint preserves GIMS-DX and optional documents', async () => {
      for (const type of ['labs', 'scan']) {
        const data = fields({ type, service: type === 'labs' ? 'Hematology' : 'Ultrasound', referralSource: 'Self-referred' });
        const result = await post(data, { path: '/api/diagnostics/enquiries', file: type === 'scan' });
        assert.equal(result.status, 201); assert.equal(result.body.emailStatus, 'sent'); assert.match(result.body.reference, /^GIMS-DX-/);
      }
    });
  } finally {
    smtp.mock.restore(); server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); await closeDb();
  }
});
