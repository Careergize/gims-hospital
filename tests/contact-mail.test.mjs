import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { getDb, closeDb } from '../server/db.mjs';
import { getTransport, sendDiagnosticEnquiryEmail } from '../server/mail.mjs';

// No SQL connection or SMTP send is permitted: use synthetic settings and mock
// the actual pool and transport methods, as in diagnostic-mail.test.mjs.
process.env.DATABASE_URL = 'mysql://test:test@127.0.0.1:1/isolated';
process.env.GIMS_SMTP_HOST = 'smtp.example.invalid';
process.env.GIMS_SMTP_PORT = '465';
process.env.GIMS_SMTP_USER = 'sender@example.invalid';
process.env.GIMS_SMTP_FROM = 'sender@example.invalid';
process.env.GIMS_SMTP_PASSWORD = 'synthetic-only-not-a-real-credential';
const primary = 'admin@gimshealth.org', copy = 'info@gimshealth.org';
const providerSecret = 'SYNTHETIC-PROVIDER-DETAIL-MUST-NOT-LEAK';

async function withSender({ type = 'contact', initial = 'pending', outcome = 'accepted', patch = {} } = {}, run) {
  const id = '00000000-0000-4000-8000-000000000002';
  const fixture = {
    id, reference: 'GIMS-CT-2026-00000002', enquiry_type: type,
    full_name: 'Synthetic Contact Example', email: '', service: 'General Consultation', mobile: '+231 770 000 000',
    whatsapp: '', dob: '', preferred_date: '', time_slot: '', referral_source: 'Not applicable',
    referrer_name: '', referrer_organization: '', details: 'Synthetic contact message only',
    prescription_data: null, prescription_filename: null, prescription_mime: null,
    to: 'attacker@example.invalid', cc: 'attacker@example.invalid', bcc: 'attacker@example.invalid', ...patch
  };
  let status = initial, attempts = 0;
  const messages = [], warnings = [], sqlCalls = [];
  const pool = getDb();
  const database = mock.method(pool, 'execute', async (sql, values) => {
    sqlCalls.push({ sql, values });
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
    throw new Error('Unexpected SQL in isolated contact mail test');
  });
  const query = mock.method(pool, 'query', async () => { throw new Error('Unmocked SQL query is forbidden in contact mail unit tests'); });
  const warn = mock.method(console, 'warn', (...args) => { warnings.push(args.map(String).join(' ')); });
  const transport = mock.method(getTransport(), 'sendMail', async message => {
    messages.push(message);
    if (outcome instanceof Error) throw outcome;
    if (outcome === 'timeout') throw Object.assign(new Error(providerSecret), { code: 'ETIMEDOUT', command: 'DATA', response: providerSecret });
    if (outcome === 'accepted') return { accepted: type === 'contact' ? [primary, copy] : [copy], rejected: [], response: providerSecret };
    return outcome;
  });
  try {
    await run({ send: () => sendDiagnosticEnquiryEmail(id), fixture, messages, warnings, sqlCalls,
      state: () => ({ status, sends: messages.length, attempts }) });
  } finally {
    transport.mock.restore(); warn.mock.restore(); query.mock.restore(); database.mock.restore(); await closeDb();
  }
}

function assertContactMessage(message, fixture) {
  assert.equal(message.to, primary);
  assert.equal(message.cc, copy);
  assert.ok(!message.replyTo, 'contact without user email must not set a reply-to address');
  assert.ok(!message.bcc);
  assert.equal(message.from.address, 'sender@example.invalid');
  assert.match(message.subject, /Contact enquiry/);
  assert.ok(message.subject.includes(fixture.reference));
  assert.ok(message.text.includes(fixture.reference));
  assert.match(message.text, /Full Name: Synthetic Contact Example/);
  assert.match(message.text, /Inquiry type: General Consultation/);
  assert.match(message.text, /Phone \/ WhatsApp(?: Number)?: \+231 770 000 000/);
  assert.match(message.text, /Message: Synthetic contact message only/);
  assert.doesNotMatch(message.text, /Preferred date:|Time slot:|Date of birth:|\bDOB\b|Referral source:|Referring (?:doctor|organization)|prescription|referral document|medical information|malware scanning/i);
  assert.equal(message.disableFileAccess, true);
  assert.equal(message.disableUrlAccess, true);
  assert.ok(Array.isArray(message.attachments));
  assert.equal(message.attachments.length, 0);
  assert.doesNotMatch(JSON.stringify(message), /attacker@example\.invalid/);
}

test('contact sender uses approved To and Cc only, compact contact wording, and no automatic accepted-mail resend', async () => {
  await withSender({}, async ({ send, state, messages, fixture }) => {
    assert.equal(await send(), 'sent');
    assertContactMessage(messages[0], fixture);
    assert.equal(await send(), 'sent');
    assert.deepEqual(state(), { status: 'sent', sends: 1, attempts: 1 });
  });
});

test('contact sender cannot attach stale diagnostic data or render medical boilerplate', async () => {
  await withSender({ patch: {
    prescription_data: Buffer.from('%PDF-1.7\nSynthetic only\n%%EOF'), prescription_filename: 'synthetic-private.pdf', prescription_mime: 'application/pdf',
    dob: '1990-01-01', preferred_date: '2027-01-01', time_slot: 'Morning', referral_source: 'Doctor', referrer_name: 'Ignored medical referrer'
  } }, async ({ send, messages, fixture }) => {
    assert.equal(await send(), 'sent');
    assertContactMessage(messages[0], fixture);
    assert.doesNotMatch(messages[0].text, /1990-01-01|2027-01-01|Ignored medical referrer|synthetic-private\.pdf/);
  });
});

const reports = [
  ['both fixed recipients accepted', { accepted: [primary, copy], rejected: [] }, 'sent'],
  ['case-insensitive accepted addresses', { accepted: [primary.toUpperCase(), copy.toUpperCase()], rejected: [] }, 'sent'],
  ['only primary accepted without a definite rejection', { accepted: [primary], rejected: [] }, 'partial'],
  ['only copy accepted without a definite rejection', { accepted: [copy], rejected: [] }, 'partial'],
  ['primary accepted and copy rejected', { accepted: [primary], rejected: [copy] }, 'partial'],
  ['copy accepted and primary rejected', { accepted: [copy], rejected: [primary] }, 'partial'],
  ['both accepted but a rejection also reported', { accepted: [primary, copy], rejected: [copy] }, 'partial'],
  ['all fixed recipients rejected', { accepted: [], rejected: [primary, copy] }, 'failed'],
  ['empty recipient report', { accepted: [], rejected: [] }, 'uncertain'],
  ['missing recipient report', {}, 'uncertain'],
  ['unrelated acceptance does not count as delivery', { accepted: ['unrelated@example.invalid'], rejected: [] }, 'uncertain']
];
for (const [label, report, expected] of reports) {
  test(`contact sender records ${expected} for ${label} without leaking provider strings`, async () => {
    await withSender({ outcome: { ...report, response: providerSecret } }, async ({ send, state, warnings, sqlCalls }) => {
      assert.equal(await send(), expected);
      assert.deepEqual(state(), { status: expected, sends: 1, attempts: 1 });
      assert.doesNotMatch(warnings.join('\n'), new RegExp(providerSecret));
      assert.doesNotMatch(JSON.stringify(sqlCalls), new RegExp(providerSecret));
      if (['sent', 'partial', 'uncertain'].includes(expected)) {
        assert.equal(await send(), expected);
        assert.deepEqual(state(), { status: expected, sends: 1, attempts: 1 });
      }
    });
  });
}

test('contact SMTP timeout preserves uncertainty, does not resend, and does not expose provider error text', async () => {
  await withSender({ outcome: 'timeout' }, async ({ send, state, warnings, sqlCalls }) => {
    assert.equal(await send(), 'uncertain');
    assert.equal(await send(), 'uncertain');
    assert.deepEqual(state(), { status: 'uncertain', sends: 1, attempts: 1 });
    assert.doesNotMatch(warnings.join('\n'), new RegExp(providerSecret));
    assert.doesNotMatch(JSON.stringify(sqlCalls), new RegExp(providerSecret));
  });
});

for (const initial of ['sent', 'partial', 'uncertain', 'sending']) {
  test(`contact sender never claims or resends an already ${initial} record`, async () => {
    await withSender({ initial }, async ({ send, state }) => {
      assert.equal(await send(), initial);
      assert.deepEqual(state(), { status: initial, sends: 0, attempts: 0 });
    });
  });
}

test('contact failed records remain eligible for an explicit sender retry', async () => {
  await withSender({ initial: 'failed' }, async ({ send, state }) => {
    assert.equal(await send(), 'sent');
    assert.deepEqual(state(), { status: 'sent', sends: 1, attempts: 1 });
  });
});

for (const type of ['doctor', 'labs', 'scan']) {
  test(`${type} sender still sends to admin only, retaining user reply-to and diagnostic wording`, async () => {
    await withSender({ type, patch: { email: 'test@example.invalid', service: 'Synthetic legacy service' } }, async ({ send, messages }) => {
      assert.equal(await send(), 'sent');
      assert.equal(messages[0].to, 'admin@gimshealth.org');
      assert.ok(!messages[0].cc);
      assert.equal(messages[0].replyTo, 'test@example.invalid');
      assert.match(messages[0].subject, { doctor: /Doctor enquiry/, labs: /Laboratory enquiry/, scan: /Scans enquiry/ }[type]);
    });
  });
}
