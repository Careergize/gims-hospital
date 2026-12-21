import { PublicError } from './validation.mjs';

export function appsScriptConfigured(environment = process.env) {
  try {
    const url = new URL(environment.GIMS_APPS_SCRIPT_URL);
    return url.origin === 'https://script.google.com' && /^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname)
      && !url.search && !url.hash && /^[a-f0-9]{64}$/i.test(environment.GIMS_APPS_SCRIPT_TOKEN || '');
  } catch { return false; }
}

// Server-to-server only. Never put this URL/token or Google file IDs in browser code.
export function createAppsScriptClient({ environment = process.env, fetchImpl = fetch } = {}) {
  return async (action, data = {}) => {
    if (!appsScriptConfigured(environment)) throw new PublicError(503, 'Google backend setup is pending. Please contact the hospital.');
    let response, envelope;
    try {
      response = await fetchImpl(environment.GIMS_APPS_SCRIPT_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: 1, token: environment.GIMS_APPS_SCRIPT_TOKEN, action, data }),
        redirect: 'follow', signal: AbortSignal.timeout(45000)
      });
      if (!response.ok) throw new Error('Backend HTTP error');
      envelope = await response.json();
    } catch { throw new PublicError(503, 'The hospital service is temporarily unavailable. If you already submitted, keep your reference and avoid duplicate submissions.'); }
    if (!envelope || typeof envelope.ok !== 'boolean') throw new PublicError(503, 'The hospital service returned an invalid response.');
    if (!envelope.ok) {
      const status = [400, 401, 403, 404, 409, 413, 429, 503].includes(envelope.status) ? envelope.status : 503;
      const messages = {
        400: 'Invalid request. Check your details and try again.', 401: 'Please sign in again.',
        403: 'This request is not permitted.', 404: 'The requested record was not found.',
        409: 'The record changed or this submission reference was already used. Reload before trying again.',
        413: 'The upload exceeds the allowed size.', 429: 'Too many requests. Please wait before trying again.',
        503: 'Google backend setup or availability needs attention. Please contact the hospital.'
      };
      throw new PublicError(status, messages[status]);
    }
    return envelope.data;
  };
}

export const callAppsScript = createAppsScriptClient();
