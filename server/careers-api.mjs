import { randomUUID, createHash } from 'node:crypto';
import { getDb } from './db.mjs';
import { requireAdmin, requireCsrf, requireSameOrigin } from './auth.mjs';
import { APPLICATION_NOTE, PublicError, uuid, validateJob, validateApplicant, parseUpload, validateCv, payloadHash } from './validation.mjs';
import { mailReady, sendApplicationEmail } from './mail.mjs';

export function jobRecord(row) {
  return { id: row.id, jobRole: row.job_role, department: row.department, yearsOfExperience: row.years_of_experience,
    qualification: row.qualification, jobLocation: row.job_location, applicationNote: APPLICATION_NOTE,
    createdAt: row.created_at, updatedAt: row.updated_at, deletedAt: row.deleted_at };
}
function applicationRecord(row) {
  const snapshot = typeof row.job_snapshot === 'string' ? JSON.parse(row.job_snapshot) : row.job_snapshot;
  return { id: row.id, reference: row.reference, jobId: row.job_id, jobRole: snapshot.jobRole,
    fullName: row.full_name, email: row.email, contactNumber: row.contact_number, currentLocation: row.current_location,
    cvFilename: row.cv_filename, cvSize: row.cv_size, emailStatus: row.email_status, emailLockedAt: row.email_locked_at, emailSentAt: row.email_sent_at, createdAt: row.created_at };
}
async function limitApplications(request) {
  const hour = Math.floor(Date.now() / 3600000);
  const db = getDb();
  const identities = [
    [request.ip, 40],
    [`peer:${request.socket.remoteAddress}`, 200],
    ['project-wide-upload-budget', 500]
  ];
  await db.execute('DELETE FROM gims_career_rate_limits WHERE expires_at < UTC_TIMESTAMP()');
  for (const [identity, limit] of identities) {
    const key = createHash('sha256').update(`${process.env.GIMS_RATE_LIMIT_SECRET || ''}:${identity}:${hour}`).digest('hex');
    await db.execute(`INSERT INTO gims_career_rate_limits (bucket_key, attempts, window_start, expires_at)
      VALUES (?, 1, UTC_TIMESTAMP(), DATE_ADD(UTC_TIMESTAMP(), INTERVAL 2 HOUR)) ON DUPLICATE KEY UPDATE attempts = attempts + 1`, [key]);
    const [rows] = await db.execute('SELECT attempts FROM gims_career_rate_limits WHERE bucket_key = ?', [key]);
    if (rows[0].attempts > limit) throw new PublicError(429, 'Too many submissions. Please try again later or email your CV to hr@gimshealth.org.');
  }
}

export async function loadPublicJobs() {
  const [rows] = await getDb().execute('SELECT id, job_role, department, years_of_experience, qualification, job_location, created_at, updated_at, deleted_at FROM gims_career_jobs WHERE deleted_at IS NULL ORDER BY created_at DESC, id');
  return { jobs: rows.map(jobRecord), mailReady: mailReady() };
}

export function installCareers(app) {
  app.get('/api/careers/jobs', async (request, response) => {
    response.json(await loadPublicJobs());
  });
  app.get('/api/admin/jobs', requireAdmin, async (request, response) => {
    const [rows] = await getDb().execute('SELECT * FROM gims_career_jobs ORDER BY (deleted_at IS NOT NULL), created_at DESC, id');
    response.json({ jobs: rows.map(jobRecord) });
  });
  app.post('/api/admin/jobs', requireAdmin, requireCsrf, async (request, response) => {
    const job = validateJob(request.body || {}), id = randomUUID();
    await getDb().execute(`INSERT INTO gims_career_jobs (id, job_role, department, years_of_experience, qualification, job_location) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, job.jobRole, job.department, job.yearsOfExperience, job.qualification, job.jobLocation]);
    response.status(201).json({ job: { id, ...job } });
  });
  app.put('/api/admin/jobs/:id', requireAdmin, requireCsrf, async (request, response) => {
    const id = uuid(request.params.id), job = validateJob(request.body || {});
    const [updated] = await getDb().execute(`UPDATE gims_career_jobs SET job_role = ?, department = ?, years_of_experience = ?, qualification = ?, job_location = ?, updated_at = UTC_TIMESTAMP() WHERE id = ? AND deleted_at IS NULL`,
      [job.jobRole, job.department, job.yearsOfExperience, job.qualification, job.jobLocation, id]);
    if (!updated.affectedRows) throw new PublicError(404, 'This job opening is no longer available.');
    response.json({ job: { id, ...job } });
  });
  app.delete('/api/admin/jobs/:id', requireAdmin, requireCsrf, async (request, response) => {
    const [removed] = await getDb().execute('UPDATE gims_career_jobs SET deleted_at = UTC_TIMESTAMP(), updated_at = UTC_TIMESTAMP() WHERE id = ? AND deleted_at IS NULL', [uuid(request.params.id)]);
    if (!removed.affectedRows) throw new PublicError(404, 'This job opening is no longer available.');
    response.json({ ok: true });
  });
  app.post('/api/careers/applications', async (request, response) => {
    requireSameOrigin(request);
    if (request.headers['x-gims-request'] !== '1') throw new PublicError(403, 'Submit your application using the Careers form.');
    if (!mailReady()) throw new PublicError(503, 'Online applications are temporarily unavailable. Please email your CV to hr@gimshealth.org.');
    await limitApplications(request);
    const uploaded = await parseUpload(request), applicant = validateApplicant(uploaded.fields), cv = await validateCv(uploaded.file);
    const hash = payloadHash(applicant, cv), db = getDb();
    const [existing] = await db.execute('SELECT id, reference, payload_hash, email_status FROM gims_career_applications WHERE submission_id = ?', [applicant.submissionId]);
    if (existing.length) {
      if (existing[0].payload_hash !== hash) throw new PublicError(409, 'This submission reference was already used. Reload the form for a new application.');
      return response.status(201).json({ reference: existing[0].reference, emailStatus: existing[0].email_status, message: 'Your application is already recorded. HR email status is shown separately.' });
    }
    const connection = await db.getConnection();
    const id = randomUUID(), reference = `GIMS-HR-${new Date().getUTCFullYear()}-${id.slice(0,8).toUpperCase()}`;
    try {
      await connection.beginTransaction();
      const [jobs] = await connection.execute('SELECT * FROM gims_career_jobs WHERE id = ? AND deleted_at IS NULL FOR UPDATE', [applicant.jobId]);
      if (!jobs.length) throw new PublicError(409, 'This job opening is no longer accepting online applications.');
      await connection.execute(`INSERT INTO gims_career_applications
        (id, reference, submission_id, payload_hash, job_id, job_snapshot, full_name, email, contact_number, current_location, cv_filename, cv_mime, cv_size, cv_data)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, reference, applicant.submissionId, hash, applicant.jobId, JSON.stringify(jobRecord(jobs[0])), applicant.fullName, applicant.email, applicant.contactNumber, applicant.currentLocation, cv.filename, cv.mime, cv.size, cv.data]);
      await connection.commit();
    } catch (error) {
      await connection.rollback();
      if (error.code === 'ER_DUP_ENTRY') {
        const [rows] = await db.execute('SELECT reference, payload_hash, email_status FROM gims_career_applications WHERE submission_id = ?', [applicant.submissionId]);
        if (rows[0]?.payload_hash === hash) return response.status(201).json({ reference: rows[0].reference, emailStatus: rows[0].email_status, message: 'Your application is already recorded.' });
      }
      throw error;
    } finally { connection.release(); }
    const emailStatus = await sendApplicationEmail(id);
    response.status(201).json({ reference, emailStatus, message: emailStatus === 'sent'
      ? 'Your application is recorded and its HR notification was accepted by the hospital mail provider.'
      : 'Your application is recorded. The HR email notification is not yet confirmed; hospital staff can review it in the Admin Panel.' });
  });
  app.get('/api/admin/applications', requireAdmin, async (request, response) => {
    const values = [], filter = request.query.jobId ? ' WHERE job_id = ?' : '';
    if (filter) values.push(uuid(request.query.jobId));
    const [rows] = await getDb().execute(`SELECT id, reference, job_id, job_snapshot, full_name, email, contact_number, current_location, cv_filename, cv_size, email_status, email_locked_at, email_sent_at, created_at FROM gims_career_applications${filter} ORDER BY created_at DESC LIMIT 500`, values);
    response.json({ applications: rows.map(applicationRecord), mailReady: mailReady(), limit: 500 });
  });
  app.get('/api/admin/applications/:id/cv', requireAdmin, async (request, response) => {
    const [rows] = await getDb().execute('SELECT cv_filename, cv_mime, cv_data FROM gims_career_applications WHERE id = ?', [uuid(request.params.id)]);
    if (!rows.length) throw new PublicError(404, 'Application not found.');
    const cv = rows[0];
    response.set('Content-Type', cv.cv_mime);
    response.set('Content-Disposition', `attachment; filename="resume${cv.cv_filename.slice(cv.cv_filename.lastIndexOf('.')).replace(/[^.a-z0-9]/gi,'')}"; filename*=UTF-8''${encodeURIComponent(cv.cv_filename).replace(/['()*]/g, c => `%${c.charCodeAt(0).toString(16)}`)}`);
    response.send(cv.cv_data);
  });
  app.post('/api/admin/applications/:id/retry-email', requireAdmin, requireCsrf, async (request, response) => {
    const id = uuid(request.params.id);
    const [rows] = await getDb().execute('SELECT email_status, email_attempts, (email_locked_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 10 MINUTE)) AS stale FROM gims_career_applications WHERE id = ?', [id]);
    if (!rows.length) throw new PublicError(404, 'Application not found.');
    if (rows[0].email_status === 'sending' && !rows[0].stale) throw new PublicError(409, 'The HR email is still being processed. Wait before retrying.');
    if (['sending','uncertain'].includes(rows[0].email_status)) {
      if (request.body?.confirmUncertain !== true) throw new PublicError(409, 'Check that HR has not received this application before confirming a retry; the earlier send may have succeeded.');
      await getDb().execute("UPDATE gims_career_applications SET email_status = 'failed', email_locked_at = NULL WHERE id = ? AND (email_status = 'uncertain' OR (email_status = 'sending' AND email_locked_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 10 MINUTE)))", [id]);
    }
    if (rows[0].email_attempts >= 5 && rows[0].email_status !== 'sent') throw new PublicError(429, 'Email retry limit reached. Review mail settings and contact HR manually.');
    response.json({ emailStatus: await sendApplicationEmail(id) });
  });
}
