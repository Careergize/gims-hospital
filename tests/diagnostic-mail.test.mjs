import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { getDb, closeDb } from '../server/db.mjs';
import { getTransport, sendDiagnosticEnquiryEmail } from '../server/mail.mjs';

// Synthetic process settings: every SQL operation and SMTP send is mocked.
process.env.DATABASE_URL = 'mysql://test:test@127.0.0.1:1/isolated';
process.env.GIMS_SMTP_HOST = 'smtp.example.invalid';
process.env.GIMS_SMTP_PORT = '465';
process.env.GIMS_SMTP_USER = 'sender@example.invalid';
process.env.GIMS_SMTP_FROM = 'sender@example.invalid';
process.env.GIMS_SMTP_PASSWORD = 'synthetic-only-not-a-real-credential';

async function withSender({ type = 'labs', document = false, initial = 'pending', outcome = 'accepted' }, run) {
  const id = '00000000-0000-4000-8000-000000000001';
  const fixture = {
    id, reference: 'SYNTHETIC-ONLY', enquiry_type: type, email: 'test@example.invalid', full_name: 'Synthetic Example',
    service: 'Synthetic service', preferred_date: '2027-01-01', time_slot: 'Morning', mobile: '0000000', whatsapp: '0000000',
    dob: '1990-01-01', referral_source: 'Self-referred', details: 'Synthetic test only',
    prescription_data: document ? Buffer.from('%PDF-1.7\nSynthetic test document\n%%EOF') : null,
    prescription_filename: document ? 'synthetic.pdf' : null, prescription_mime: document ? 'application/pdf' : null
  };
  let status = initial, sends = 0, attempts = 0;
  const pool = getDb();
  const database = mock.method(pool, 'execute', async (sql, values) => {
    if (sql.includes("email_status = 'sending'")) {
      assert.deepEqual(values, [id]);
      assert.ok(sql.includes("email_status IN ('pending','failed')"));
      if (!['pending', 'failed'].includes(status)) return [{ affectedRows: 0 }];
      status = 'sending'; attempts++;
      return [{ affectedRows: 1 }];
    }
    if (sql.startsWith('SELECT *')) return [[fixture]];
    if (sql.startsWith('SELECT email_status')) return [[{ email_status: status }]];
    if (sql.includes("email_status = 'sent'")) {
      assert.ok(sql.includes('email_sent_at = UTC_TIMESTAMP()'));
      status = 'sent'; return [{ affectedRows: 1 }];
    }
    if (sql.includes('email_status = ?')) { status = values[0]; return [{ affectedRows: 1 }]; }
    throw new Error('Unexpected SQL in isolated diagnostic mail test');
  });
  const transport = mock.method(getTransport(), 'sendMail', async message => {
    sends++;
    assert.equal(message.to, 'admin@gimshealth.org');
    assert.equal(message.replyTo, fixture.email);
    assert.equal(message.from.address, 'sender@example.invalid');
    assert.match(message.subject, { doctor: /Doctor enquiry/, labs: /Laboratory enquiry/, scan: /Scans enquiry/ }[type]);
    assert.ok(message.text.includes(fixture.reference));
    assert.ok(message.text.includes('Full Name: Synthetic Example'));
    if (type === 'doctor') {
      assert.ok(message.text.includes('Department: Synthetic service'));
      assert.doesNotMatch(message.text, /Referral source:|No prescription/);
      assert.match(message.text, /not a confirmed appointment/);
    }
    assert.equal(message.disableFileAccess, true);
    assert.equal(message.disableUrlAccess, true);
    assert.ok(Array.isArray(message.attachments));
    assert.equal(message.attachments.length, document ? 1 : 0);
    if (document) {
      assert.equal(message.attachments[0].filename, fixture.prescription_filename);
      assert.equal(message.attachments[0].contentType, fixture.prescription_mime);
      assert.ok(message.attachments[0].content.equals(fixture.prescription_data));
    }
    if (outcome === 'timeout') throw Object.assign(new Error('Synthetic timeout'), { code: 'ETIMEDOUT', command: 'DATA' });
    if (outcome === 'rejected') return { accepted: [], rejected: ['admin@gimshealth.org'] };
    return { accepted: ['admin@gimshealth.org'], rejected: [] };
  });
  try { await run({ send: () => sendDiagnosticEnquiryEmail(id), state: () => ({ status, sends, attempts }) }); }
  finally { transport.mock.restore(); database.mock.restore(); await closeDb(); }
}

for (const type of ['labs', 'scan', 'doctor']) {
  for (const document of type === 'doctor' ? [false] : [false, true]) {
    test(`${type} sender reaches SMTP with ${document ? 'one private document' : 'no document'} and does not resend accepted mail`, async () => {
      await withSender({ type, document }, async ({ send, state }) => {
        assert.equal(await send(), 'sent');
        assert.equal(await send(), 'sent');
        assert.deepEqual(state(), { status: 'sent', sends: 1, attempts: 1 });
      });
    });
  }
}

test('diagnostic mail marks recipient rejection failed, not sent', async () => {
  await withSender({ outcome: 'rejected' }, async ({ send, state }) => {
    assert.equal(await send(), 'failed');
    assert.deepEqual(state(), { status: 'failed', sends: 1, attempts: 1 });
  });
});

test('diagnostic mail preserves uncertainty and never automatically retries it', async () => {
  await withSender({ outcome: 'timeout' }, async ({ send, state }) => {
    assert.equal(await send(), 'uncertain');
    assert.equal(await send(), 'uncertain');
    assert.deepEqual(state(), { status: 'uncertain', sends: 1, attempts: 1 });
  });
});

test('already uncertain diagnostic records are not sent or claimed again', async () => {
  await withSender({ initial: 'uncertain' }, async ({ send, state }) => {
    assert.equal(await send(), 'uncertain');
    assert.deepEqual(state(), { status: 'uncertain', sends: 0, attempts: 0 });
  });
});
