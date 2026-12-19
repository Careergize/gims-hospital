import { requireAdmin, requireCsrf } from './auth.mjs';
import { createMailTransport, mailReady } from './mail.mjs';
import { getDb } from './db.mjs';
import { createHash } from 'node:crypto';

const safeCodes = new Set(['EAUTH', 'EDNS', 'ECONNREFUSED', 'ECONNECTION', 'ETIMEDOUT', 'ESOCKET', 'EENVELOPE', 'EMESSAGE', 'ESTREAM']);
const safeCommands = new Set(['CONN', 'EHLO', 'HELO', 'STARTTLS', 'AUTH', 'MAIL', 'RCPT', 'DATA', 'QUIT']);

export function safeMailError(error) {
  const command = String(error?.command || '').split(/\s/)[0];
  const responseCode = Number(error?.responseCode);
  return {
    code: safeCodes.has(error?.code) ? error.code : 'UNKNOWN',
    responseCode: Number.isInteger(responseCode) && responseCode >= 100 && responseCode <= 599 ? responseCode : null,
    command: safeCommands.has(command) ? command : null
  };
}

export async function verifyMailConnection() {
  if (!mailReady()) return { ok: false, configured: false, messageSent: false, code: 'NOT_CONFIGURED' };
  const connection = createMailTransport();
  try {
    await connection.verify();
    return { ok: true, configured: true, messageSent: false };
  } catch (error) {
    return { ok: false, configured: true, messageSent: false, ...safeMailError(error) };
  } finally {
    connection.close();
  }
}

export async function sendApprovedPlainTest() {
  if (!mailReady()) return { status: 'not_configured', attempted: false, providerAccepted: false };
  // Dedicated system-test guard, not a patient record. It survives overlapping deployments.
  const key = createHash('sha256').update('gims-approved-plain-mail-test-2026-12-18').digest('hex');
  const [claim] = await getDb().execute(`INSERT IGNORE INTO gims_career_rate_limits
    (bucket_key, attempts, window_start, expires_at) VALUES (?, 1, UTC_TIMESTAMP(), '2099-12-31 00:00:00')`, [key]);
  if (!claim.affectedRows) return { status: 'already_attempted', attempted: false, providerAccepted: null };
  const connection = createMailTransport();
  try {
    const result = await connection.sendMail({
      from: { name: 'GIMS Hospital', address: process.env.GIMS_SMTP_FROM.trim() },
      to: 'admin@gimshealth.org',
      subject: 'GIMS website email delivery test',
      text: 'This is a website email delivery test. No patient enquiry has been submitted or resent.',
      messageId: '<gims-approved-delivery-test-20261218@gimshealth.org>',
      disableFileAccess: true, disableUrlAccess: true
    });
    if (!result.accepted?.some(address => String(address).toLowerCase() === 'admin@gimshealth.org') || result.rejected?.length) {
      throw Object.assign(new Error('Recipient not accepted'), { code: 'EENVELOPE' });
    }
    return { status: 'accepted', attempted: true, providerAccepted: true };
  } catch (error) {
    return { status: 'unconfirmed', attempted: true, providerAccepted: null, ...safeMailError(error) };
  } finally {
    connection.close();
  }
}

export function installMailDiagnostics(app) {
  let nextCheckAt = 0;
  app.post('/api/admin/mail/verify', requireAdmin, requireCsrf, async (request, response) => {
    // A check authenticates to SMTP but never calls sendMail or touches enquiry records.
    if (Date.now() < nextCheckAt) {
      response.set('Retry-After', '30');
      return response.status(429).json({ error: 'Wait 30 seconds before checking the mail connection again.' });
    }
    nextCheckAt = Date.now() + 30000;
    response.json(await verifyMailConnection());
  });
  app.post('/api/admin/mail/plain-test', requireAdmin, requireCsrf, async (request, response) => {
    if (request.body?.confirmation !== 'SEND_APPROVED_PLAIN_TEST') {
      return response.status(400).json({ error: 'Explicit confirmation of the approved plain test is required.' });
    }
    response.json(await sendApprovedPlainTest());
  });
}
