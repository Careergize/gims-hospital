import { randomBytes, createHash, timingSafeEqual, scrypt } from 'node:crypto';
import { promisify } from 'node:util';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';

const trustedOrigins = new Set(JSON.parse(readFileSync(new URL('./origins.json', import.meta.url),'utf8')));
import { getDb } from './db.mjs';
import { PublicError } from './validation.mjs';

const derive = promisify(scrypt);
const COOKIE = 'gims_admin_session';
const digest = value => createHash('sha256').update(value).digest('hex');
const nonce = () => randomBytes(32).toString('hex');
const cookieOptions = { httpOnly: true, secure: true, sameSite: 'none', path: '/' };
const allowedEmail = () => String(process.env.GIMS_ADMIN_EMAIL || '').trim().toLowerCase();
const hashOptions = { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };
let provisionPromise;

export function loginReady() {
  const password = process.env.GIMS_ADMIN_PASSWORD;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(allowedEmail()) && typeof password === 'string' && password.length >= 12 && password.length <= 128;
}
export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const key = await derive(password, salt, 64, hashOptions);
  return `scrypt$131072$8$1$${salt}$${key.toString('hex')}`;
}
export async function verifyPassword(password, encoded) {
  if (typeof password !== 'string' || password.length > 128) return false;
  const parts = String(encoded || '').split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt' || parts[1] !== '131072' || parts[2] !== '8' || parts[3] !== '1' || !/^[a-f0-9]{32}$/.test(parts[4]) || !/^[a-f0-9]{128}$/.test(parts[5])) return false;
  const key = await derive(password, parts[4], 64, hashOptions);
  return timingSafeEqual(key, Buffer.from(parts[5], 'hex'));
}
export async function ensureLocalAdmin() {
  if (!loginReady()) return null;
  if (!provisionPromise) provisionPromise = (async () => {
    const db = getDb(), email = allowedEmail();
    const [rows] = await db.execute('SELECT id, password_hash FROM gims_local_admins WHERE email = ?', [email]);
    if (rows.length) {
      if (!await verifyPassword(process.env.GIMS_ADMIN_PASSWORD, rows[0].password_hash)) {
        const hash = await hashPassword(process.env.GIMS_ADMIN_PASSWORD);
        await db.execute('UPDATE gims_local_admins SET password_hash = ?, password_changed_at = UTC_TIMESTAMP() WHERE id = ?', [hash, rows[0].id]);
        await db.execute('DELETE FROM gims_admin_sessions WHERE open_id = ?', [`local:${rows[0].id}`]);
      }
      return rows[0].id;
    }
    const id = randomUUID(), hash = await hashPassword(process.env.GIMS_ADMIN_PASSWORD);
    try {
      await db.execute('INSERT INTO gims_local_admins (id, email, password_hash) VALUES (?, ?, ?)', [id, email, hash]);
    } catch (error) {
      if (error.code !== 'ER_DUP_ENTRY') throw error;
      const [existing] = await db.execute('SELECT id FROM gims_local_admins WHERE email = ?', [email]);
      if (!existing.length) throw error;
      return existing[0].id;
    }
    return id;
  })().finally(() => { provisionPromise = undefined; });
  return provisionPromise;
}
export function cookies(request) {
  const result = {};
  for (const piece of String(request.headers.cookie || '').split(';')) {
    const i = piece.indexOf('=');
    if (i > 0) try { result[piece.slice(0, i).trim()] = decodeURIComponent(piece.slice(i + 1)); } catch { /* Ignore malformed cookies. */ }
  }
  return result;
}
export function requireSameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin || origin === 'null') throw new PublicError(403, 'Reload this page and try again.');
  let parsed;
  try { parsed = new URL(origin); } catch { throw new PublicError(403, 'Invalid request origin.'); }
  if (parsed.origin !== origin || !['https:', 'http:'].includes(parsed.protocol) || !trustedOrigins.has(parsed.origin)) throw new PublicError(403, 'Invalid request origin.');
  const fetchSite = request.headers['sec-fetch-site'];
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') throw new PublicError(403, 'Cross-site requests are not accepted.');
  // JSON/custom-header requests require a browser preflight cross-origin. This
  // API never grants CORS. Preview may rewrite Origin; do not derive browser
  // URLs from the internal request Host.
  return parsed.origin;
}
export async function resolveAuth(request) {
  const token = cookies(request)[COOKIE];
  if (!token || !/^gims_[a-f0-9]{64}$/.test(token)) return { authenticated: false, authorized: false, loginReady: loginReady() };
  const [rows] = await getDb().execute(`SELECT i.id, i.email, s.csrf_token FROM gims_admin_sessions s
    JOIN gims_local_admins i ON s.open_id = CONCAT('local:', i.id)
    WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()`, [digest(token)]);
  if (!rows.length || rows[0].email !== allowedEmail()) return { authenticated: false, authorized: false, loginReady: loginReady() };
  return { authenticated: true, authorized: true, loginReady: true, user: { name: 'GIMS Admin', email: rows[0].email }, csrfToken: rows[0].csrf_token };
}
export async function requireAdmin(request, response, next) {
  try {
    request.admin = await resolveAuth(request);
    if (!request.admin.authenticated) throw new PublicError(401, 'Sign in with your GIMS Admin email and password.');
    if (!request.admin.authorized) throw new PublicError(403, 'This account is not authorized for the GIMS staff workspace.');
    next();
  } catch (error) { next(error); }
}
export function requireCsrf(request, response, next) {
  try {
    requireSameOrigin(request);
    const supplied = request.headers['x-csrf-token'], expected = request.admin?.csrfToken;
    if (typeof supplied !== 'string' || !expected || supplied.length !== expected.length || !timingSafeEqual(Buffer.from(supplied), Buffer.from(expected))) throw new PublicError(403, 'Your sign-in session changed. Reload and try again.');
    next();
  } catch (error) { next(error); }
}
async function limitLogin(request, email) {
  const db = getDb(), window = Math.floor(Date.now() / (15 * 60 * 1000));
  const budgets = [[`admin-login-ip:${request.ip}`,10],[`admin-login-peer:${request.socket.remoteAddress}`,30],[`admin-login-email:${email}`,5]];
  await db.execute('DELETE FROM gims_career_rate_limits WHERE expires_at < UTC_TIMESTAMP()');
  const keys = [];
  for (const [identity, limit] of budgets) {
    const key = digest(`${process.env.GIMS_RATE_LIMIT_SECRET || ''}:${identity}:${window}`);keys.push(key);
    await db.execute(`INSERT INTO gims_career_rate_limits (bucket_key, attempts, window_start, expires_at) VALUES (?, 1, UTC_TIMESTAMP(), DATE_ADD(UTC_TIMESTAMP(), INTERVAL 30 MINUTE)) ON DUPLICATE KEY UPDATE attempts = attempts + 1`,[key]);
    const [rows] = await db.execute('SELECT attempts FROM gims_career_rate_limits WHERE bucket_key = ?', [key]);
    if (rows[0].attempts > limit) throw new PublicError(429,'Too many sign-in attempts. Wait 15 minutes and try again.');
  }
  return keys;
}
export function installAuth(app) {
  app.get('/api/auth/me', async (request, response) => response.json(await resolveAuth(request)));
  app.post('/api/auth/login', async (request, response) => {
    requireSameOrigin(request);
    if (request.headers['x-gims-request'] !== '1' || !request.is('application/json')) throw new PublicError(403,'Use the GIMS Admin sign-in form.');
    if (!loginReady()) throw new PublicError(503,'The GIMS Admin password has not been configured yet.');
    const email = typeof request.body?.email === 'string' ? request.body.email.trim().toLowerCase().slice(0,254) : '';
    const password = request.body?.password;
    const keys = await limitLogin(request,email);
    await ensureLocalAdmin();
    const [rows] = await getDb().execute('SELECT id, email, password_hash FROM gims_local_admins WHERE email = ?', [allowedEmail()]);
    if (!rows.length) throw new PublicError(503,'The Admin account is not ready.');
    const passwordValid = await verifyPassword(password,rows[0].password_hash);
    if (email !== allowedEmail() || !passwordValid) throw new PublicError(401,'The email or password is incorrect.');
    await getDb().execute('DELETE FROM gims_admin_sessions WHERE expires_at < UTC_TIMESTAMP()');
    const token = `gims_${nonce()}`, csrfToken = nonce();
    await getDb().execute('INSERT INTO gims_admin_sessions (token_hash, open_id, csrf_token, expires_at) VALUES (?, ?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 8 HOUR))', [digest(token),`local:${rows[0].id}`,csrfToken]);
    for (const key of keys) await getDb().execute('DELETE FROM gims_career_rate_limits WHERE bucket_key = ?', [key]);
    response.cookie(COOKIE,token,{...cookieOptions,maxAge:8*60*60*1000});
    response.json({authenticated:true,authorized:true,user:{name:'GIMS Admin',email:rows[0].email},csrfToken});
  });
  app.post('/api/auth/logout', requireAdmin, requireCsrf, async (request,response) => {
    await getDb().execute('DELETE FROM gims_admin_sessions WHERE token_hash = ?', [digest(cookies(request)[COOKIE])]);
    response.clearCookie(COOKIE,cookieOptions);
    response.json({ok:true});
  });
}
