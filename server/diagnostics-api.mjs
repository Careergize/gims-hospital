import { randomUUID, createHash } from 'node:crypto';
import { getDb } from './db.mjs';
import { requireSameOrigin } from './auth.mjs';
import { PublicError, parseDiagnosticUpload, validateDiagnosticEnquiry, validatePatientEnquiry, validateContactEnquiry, validatePrescription, payloadHash } from './validation.mjs';
import { mailReady, sendDiagnosticEnquiryEmail } from './mail.mjs';

async function limitSubmissions(request) {
  const hour = Math.floor(Date.now() / 3600000);
  const db = getDb();
  const identities = [[request.ip, 20], [`peer:${request.socket.remoteAddress}`, 80], ['project-wide-diagnostic-budget', 300]];
  await db.execute('DELETE FROM gims_career_rate_limits WHERE expires_at < UTC_TIMESTAMP()');
  for (const [identity, limit] of identities) {
    const key = createHash('sha256').update(`${process.env.GIMS_RATE_LIMIT_SECRET || ''}:${identity}:${hour}`).digest('hex');
    await db.execute(`INSERT INTO gims_career_rate_limits (bucket_key, attempts, window_start, expires_at)
      VALUES (?, 1, UTC_TIMESTAMP(), DATE_ADD(UTC_TIMESTAMP(), INTERVAL 2 HOUR)) ON DUPLICATE KEY UPDATE attempts = attempts + 1`, [key]);
    const [rows] = await db.execute('SELECT attempts FROM gims_career_rate_limits WHERE bucket_key = ?', [key]);
    if (rows[0].attempts > limit) throw new PublicError(429, 'Too many requests. Please try again later or call the GIMS patient desk.');
  }
}

function returnExisting(response, row, hash) {
  if (row.payload_hash !== hash) throw new PublicError(409, 'This submission reference was already used for different details. Contact the patient desk before submitting another enquiry.');
  return response.status(201).json({ reference: row.reference, emailStatus: row.email_status, message: 'Your enquiry is already recorded. Do not submit it again.' });
}

function submissionHandler(validate, referencePrefix) {
  return async (request, response) => {
    requireSameOrigin(request);
    if (request.headers['x-gims-request'] !== '1') throw new PublicError(403, 'Submit your enquiry using the GIMS form.');
    if (!mailReady()) throw new PublicError(503, 'Online enquiries are temporarily unavailable. Please call the GIMS patient desk.');
    await limitSubmissions(request);
    const uploaded = await parseDiagnosticUpload(request);
    const enquiry = validate(uploaded.fields);
    if (['doctor', 'contact'].includes(enquiry.type) && uploaded.file) throw new PublicError(400, 'Doctor and Contact enquiries do not accept documents. Use the corresponding enquiry form.');
    const document = await validatePrescription(uploaded.file);
    const hash = payloadHash(enquiry, document);
    const db = getDb();
    const selectExisting = () => db.execute('SELECT id, reference, payload_hash, email_status FROM gims_diagnostic_enquiries WHERE submission_id = ?', [enquiry.submissionId]);
    const [existing] = await selectExisting();
    if (existing.length) return returnExisting(response, existing[0], hash);
    const id = randomUUID();
    const reference = `GIMS-${referencePrefix || (enquiry.type === 'doctor' ? 'DR' : 'DX')}-${new Date().getUTCFullYear()}-${id.slice(0, 8).toUpperCase()}`;
    try {
      await db.execute(`INSERT INTO gims_diagnostic_enquiries
        (id, reference, submission_id, payload_hash, enquiry_type, full_name, email, mobile, whatsapp, dob, service, preferred_date, time_slot, referral_source, referrer_name, referrer_organization, details, prescription_filename, prescription_mime, prescription_size, prescription_data)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, reference, enquiry.submissionId, hash, enquiry.type, enquiry.fullName, enquiry.email, enquiry.mobile, enquiry.whatsapp, enquiry.dob,
          enquiry.service, enquiry.preferredDate, enquiry.timeSlot, enquiry.referralSource, enquiry.referrerName, enquiry.referrerOrganization, enquiry.details,
          document?.filename || null, document?.mime || null, document?.size || null, document?.data || null]);
    } catch (error) {
      if (error.code !== 'ER_DUP_ENTRY') throw error;
      const [recorded] = await selectExisting();
      if (!recorded.length) throw error;
      return returnExisting(response, recorded[0], hash);
    }
    let emailStatus;
    try { emailStatus = await sendDiagnosticEnquiryEmail(id); }
    catch {
      // Recording succeeded. Do not turn an email/bookkeeping error into a claim
      // that the enquiry is unsaved, or encourage a duplicate submission.
      emailStatus = 'uncertain';
      console.warn('Recorded enquiry notification processing was not confirmed. No personal data was logged.');
    }
    response.status(201).json({ reference, emailStatus, message: emailStatus === 'sent'
      ? 'Your enquiry was recorded and the mail provider accepted its notification.'
      : 'Your enquiry was recorded. The hospital email notification is not yet confirmed.' });
  };
}

export function installDiagnostics(app) {
  // Existing diagnostic callers retain their Labs/Scan-only contract.
  app.post('/api/diagnostics/enquiries', submissionHandler(validateDiagnosticEnquiry));
  app.post('/api/enquiries', submissionHandler(validatePatientEnquiry));
  app.post('/api/contact/enquiries', submissionHandler(validateContactEnquiry, 'CT'));
}
