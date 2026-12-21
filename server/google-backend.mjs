import express from 'express';
import { randomUUID, randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { appsScriptConfigured, callAppsScript } from './apps-script-client.mjs';
import { cookies, requireSameOrigin, hashPassword, verifyPassword } from './auth.mjs';
import { PublicError, uuid, validateJob, validateApplicant, parseUpload, validateCv, payloadHash,
  parseDiagnosticUpload, validatePatientEnquiry, validateDiagnosticEnquiry, validateContactEnquiry,
  validatePrescription, MAX_CV_BYTES, MAX_DIAGNOSTIC_UPLOAD_BYTES } from './validation.mjs';

const COOKIE = 'gims_google_session';
const digest = value => createHash('sha256').update(value).digest('hex');
const nonce = () => randomBytes(32).toString('hex');
const MAX_CHUNK_BYTES = 512 * 1024;
const fileEnvelope = file => file ? { filename: file.filename, mime: file.mime, size: file.size, base64: file.data.toString('base64') } : null;
const safeEqual = (left, right) => typeof left === 'string' && typeof right === 'string' && timingSafeEqual(Buffer.from(digest(left)), Buffer.from(digest(right)));
const cookieOptions = request => ({ httpOnly: true, secure: request.secure || process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/' });

export async function loadGooglePublicJobs(call = callAppsScript) { return call('jobs.public'); }

export function installGoogleBackend(app, { call = callAppsScript, configured = () => appsScriptConfigured(), environment = process.env } = {}) {
  const adminEmail = () => String(environment.GIMS_ADMIN_EMAIL || '').trim().toLowerCase();
  const loginReady = () => configured() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail())
    && typeof environment.GIMS_ADMIN_PASSWORD === 'string' && environment.GIMS_ADMIN_PASSWORD.length >= 12 && environment.GIMS_ADMIN_PASSWORD.length <= 128;
  const revision = () => digest(`${adminEmail()}:${environment.GIMS_ADMIN_PASSWORD}:${environment.GIMS_APPS_SCRIPT_TOKEN}`);
  let cachedPasswordHash, cachedRevision;
  const limit = (request, category, maximum) => call('rate.consume', {
    category, key: digest(`${environment.GIMS_RATE_LIMIT_SECRET || environment.GIMS_APPS_SCRIPT_TOKEN}:${request.ip}`), maximum,
    windowSeconds: category === 'login' ? 900 : 3600
  });
  async function auth(request) {
    if (!loginReady()) return { authenticated: false, authorized: false, loginReady: false };
    const token = cookies(request)[COOKIE];
    if (!/^[a-f0-9]{64}$/.test(token || '')) return { authenticated: false, authorized: false, loginReady: true };
    const result = await call('session.get', { tokenHash: digest(token), revision: revision() });
    if (!result?.session || result.session.email !== adminEmail()) return { authenticated: false, authorized: false, loginReady: true };
    return { authenticated: true, authorized: true, loginReady: true, user: { name: 'GIMS Admin', email: adminEmail() }, csrfToken: result.session.csrfToken };
  }
  async function requireStaff(request, response, next) {
    try {
      request.admin = await auth(request);
      if (!request.admin.authorized) throw new PublicError(401, 'Sign in with your GIMS Admin email and password.');
      next();
    } catch (error) { next(error); }
  }
  function csrf(request, response, next) {
    try {
      requireSameOrigin(request);
      if (!safeEqual(request.headers['x-csrf-token'], request.admin?.csrfToken)) throw new PublicError(403, 'Your sign-in session changed. Reload and try again.');
      next();
    } catch (error) { next(error); }
  }
  function formRequest(request) {
    requireSameOrigin(request);
    if (request.headers['x-gims-request'] !== '1') throw new PublicError(403, 'Submit your enquiry using the GIMS form.');
  }
  function tokenHash(value) {
    if (!/^[a-f0-9]{64}$/.test(value || '')) throw new PublicError(400, 'The upload reference is invalid.');
    return digest(value);
  }
  async function uploadedForm(request, kind) {
    if (!request.is('application/json')) return kind === 'cv' ? parseUpload(request) : parseDiagnosticUpload(request);
    const fields = { ...(request.body || {}) }, uploadToken = fields.uploadToken;
    delete fields.uploadToken;
    if (!uploadToken) return { fields, file: null };
    const file = await call('upload.read', { tokenHash: tokenHash(uploadToken), kind });
    if (!file || typeof file.base64 !== 'string' || file.base64.length > Math.ceil(MAX_DIAGNOSTIC_UPLOAD_BYTES / 3) * 4) throw new PublicError(400, 'The staged upload is invalid or expired.');
    const data = Buffer.from(file.base64, 'base64');
    return { fields, file: { filename: file.filename, data }, uploadHash: digest(uploadToken) };
  }
  function download(path, action) {
    app.get(path, requireStaff, async (request, response) => {
      const file = await call(action, { id: uuid(request.params.id) });
      if (!file || typeof file.base64 !== 'string' || file.base64.length > Math.ceil(MAX_DIAGNOSTIC_UPLOAD_BYTES / 3) * 4) throw new PublicError(503, 'The private file could not be loaded.');
      const data = Buffer.from(file.base64, 'base64');
      const filename = String(file.filename || 'document').replace(/[\r\n\x00-\x1f\x7f]/g, '').slice(0, 240);
      response.set('Cache-Control', 'private, no-store');
      response.set('Content-Type', ['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','image/png','image/jpeg'].includes(file.mime) ? file.mime : 'application/octet-stream');
      response.set('Content-Disposition', `attachment; filename="document"; filename*=UTF-8''${encodeURIComponent(filename).replace(/['()*]/g, c => `%${c.charCodeAt(0).toString(16)}`)}`);
      // Streaming avoids Vercel's buffered-response size limit. Never expose Drive links.
      for (let offset = 0; offset < data.length; offset += 256 * 1024) {
        if (!response.write(data.subarray(offset, offset + 256 * 1024))) await new Promise(resolve => response.once('drain', resolve));
      }
      response.end();
    });
  }

  app.get('/api/auth/me', async (request, response) => response.json(await auth(request)));
  app.post('/api/auth/login', async (request, response) => {
    formRequest(request);
    if (!request.is('application/json')) throw new PublicError(400, 'Use the staff sign-in form.');
    if (!loginReady()) throw new PublicError(503, 'Google backend or Admin account setup is pending.');
    await limit(request, 'login', 10);
    const password = request.body?.password;
    if (!cachedPasswordHash || cachedRevision !== revision()) { cachedPasswordHash = await hashPassword(environment.GIMS_ADMIN_PASSWORD); cachedRevision = revision(); }
    const valid = await verifyPassword(password, cachedPasswordHash);
    if (String(request.body?.email || '').trim().toLowerCase() !== adminEmail() || !valid) throw new PublicError(401, 'The email or password is incorrect.');
    const token = nonce(), csrfToken = nonce();
    await call('session.create', { tokenHash: digest(token), csrfToken, email: adminEmail(), revision: revision() });
    response.cookie(COOKIE, token, { ...cookieOptions(request), maxAge: 8 * 60 * 60 * 1000 });
    response.json({ authenticated: true, authorized: true, user: { name: 'GIMS Admin', email: adminEmail() }, csrfToken });
  });
  app.post('/api/auth/logout', requireStaff, csrf, async (request, response) => {
    await call('session.delete', { tokenHash: digest(cookies(request)[COOKIE]) });
    response.clearCookie(COOKIE, cookieOptions(request)).json({ ok: true });
  });
  app.get('/api/careers/jobs', async (request, response) => response.json(await loadGooglePublicJobs(call)));
  app.get('/api/admin/jobs', requireStaff, async (request, response) => response.json(await call('jobs.list')));
  app.post('/api/admin/jobs', requireStaff, csrf, async (request, response) => response.status(201).json(await call('jobs.create', { id: randomUUID(), job: validateJob(request.body || {}) })));
  app.put('/api/admin/jobs/:id', requireStaff, csrf, async (request, response) => response.json(await call('jobs.update', { id: uuid(request.params.id), job: validateJob(request.body || {}) })));
  app.delete('/api/admin/jobs/:id', requireStaff, csrf, async (request, response) => response.json(await call('jobs.archive', { id: uuid(request.params.id) })));
  app.get('/api/admin/applications', requireStaff, async (request, response) => response.json(await call('applications.list', { jobId: request.query.jobId ? uuid(request.query.jobId) : '', offset: Number(request.query.offset) || 0 })));
  app.get('/api/admin/enquiries', requireStaff, async (request, response) => response.json(await call('enquiries.list', { offset: Number(request.query.offset) || 0 })));
  app.patch('/api/admin/enquiries/:id', requireStaff, csrf, async (request, response) => {
    if (!['New', 'Contacted', 'Scheduled', 'Closed'].includes(request.body?.status)) throw new PublicError(400, 'Choose a valid enquiry status.');
    response.json(await call('enquiries.status', { id: uuid(request.params.id), status: request.body.status }));
  });
  download('/api/admin/applications/:id/cv', 'applications.file');
  download('/api/admin/enquiries/:id/document', 'enquiries.file');
  for (const type of ['applications', 'enquiries']) app.post(`/api/admin/${type}/:id/retry-email`, requireStaff, csrf, async (request, response) => {
    response.json(await call(`${type}.retry`, { id: uuid(request.params.id), confirmUncertain: request.body?.confirmUncertain === true }));
  });
  app.post('/api/admin/mail/verify', requireStaff, csrf, async (request, response) => response.json(await call('mail.status')));

  // Browser uploads use small requests, including on Vercel Hobby. The proxy validates
  // the assembled file before durable storage; an upload token grants no staff access.
  app.post('/api/uploads/start', async (request, response) => {
    formRequest(request);
    const { kind, filename, size } = request.body || {};
    if (!['cv', 'prescription'].includes(kind) || typeof filename !== 'string' || !filename.trim() || filename.length > 240 || /[\r\n\x00-\x1f]/.test(filename)) throw new PublicError(400, 'Invalid upload details.');
    if (!Number.isInteger(size) || size < 1 || size > (kind === 'cv' ? MAX_CV_BYTES : MAX_DIAGNOSTIC_UPLOAD_BYTES)) throw new PublicError(413, 'The file exceeds the permitted size.');
    const extension = filename.split('.').at(-1).toLowerCase();
    if (!(kind === 'cv' ? ['pdf','doc','docx'] : ['pdf','jpg','jpeg','png']).includes(extension)) throw new PublicError(400, 'This file type is not supported.');
    await limit(request, 'upload', 20);
    const token = nonce();
    await call('upload.start', { tokenHash: digest(token), kind, filename, size, chunkBytes: MAX_CHUNK_BYTES });
    response.status(201).json({ token, chunkBytes: MAX_CHUNK_BYTES });
  });
  app.post('/api/uploads/:token/chunks/:index', express.raw({ type: 'application/octet-stream', limit: MAX_CHUNK_BYTES }), async (request, response) => {
    formRequest(request);
    const index = Number(request.params.index);
    if (!Number.isInteger(index) || index < 0 || index > 15 || !Buffer.isBuffer(request.body) || request.body.length < 1) throw new PublicError(400, 'Invalid upload chunk.');
    response.json(await call('upload.chunk', { tokenHash: tokenHash(request.params.token), index, base64: request.body.toString('base64'), hash: digest(request.body) }));
  });

  function submitEnquiry(validate, category) {
    return async (request, response) => {
      formRequest(request);
      await limit(request, 'enquiry', 20);
      const uploaded = await uploadedForm(request, 'prescription');
      const enquiry = validate(uploaded.fields);
      if (['doctor','contact'].includes(enquiry.type) && uploaded.file) throw new PublicError(400, 'Doctor and Contact enquiries do not accept documents.');
      const file = await validatePrescription(uploaded.file);
      const id = randomUUID();
      response.status(201).json(await call('enquiries.submit', { id, reference: `GIMS-${category || (enquiry.type === 'doctor' ? 'DR' : 'DX')}-${new Date().getUTCFullYear()}-${id.slice(0,8).toUpperCase()}`,
        enquiry, payloadHash: payloadHash(enquiry, file), file: fileEnvelope(file), uploadHash: uploaded.uploadHash || '' }));
    };
  }
  app.post('/api/enquiries', submitEnquiry(validatePatientEnquiry));
  app.post('/api/diagnostics/enquiries', submitEnquiry(validateDiagnosticEnquiry));
  app.post('/api/contact/enquiries', submitEnquiry(validateContactEnquiry, 'CT'));
  app.post('/api/careers/applications', async (request, response) => {
    formRequest(request);
    await limit(request, 'application', 20);
    const uploaded = await uploadedForm(request, 'cv');
    const applicant = validateApplicant(uploaded.fields), file = await validateCv(uploaded.file);
    const id = randomUUID();
    response.status(201).json(await call('applications.submit', { id, reference: `GIMS-HR-${new Date().getUTCFullYear()}-${id.slice(0,8).toUpperCase()}`,
      applicant, payloadHash: payloadHash(applicant, file), file: fileEnvelope(file), uploadHash: uploaded.uploadHash || '' }));
  });
}
