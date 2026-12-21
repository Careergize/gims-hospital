import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { requireSameOrigin, requireCsrf } from '../server/auth.mjs';
import { createApp, installErrorHandler } from '../server.mjs';

const alias = 'https://gimshealthfinal.manus.space';
const preview = 'https://8328-i1gri63h7catrooxp7ek9-0d9f8552.us5.manus.computer';
const trusted = JSON.parse(readFileSync(new URL('../server/origins.json', import.meta.url), 'utf8'));
const requestFor = (origin, fetchSite = 'same-origin') => ({
  headers: { origin, 'sec-fetch-site': fetchSite },
});

test('verified GIMS site alias and current Preview pass exact-origin validation', () => {
  for (const origin of [alias, preview, 'https://www.gimshealth.org', 'https://gimshealth.org']) {
    assert.ok(trusted.includes(origin));
    assert.equal(requireSameOrigin(requestFor(origin)), origin);
  }
});

test('trusted-origin data contains only unique canonical HTTP or HTTPS origins', () => {
  assert.equal(new Set(trusted).size, trusted.length);
  for (const origin of trusted) {
    const parsed = new URL(origin);
    assert.ok(['https:', 'http:'].includes(parsed.protocol));
    assert.equal(parsed.origin, origin);
  }
});

test('untrusted, malformed, opaque and lookalike origins remain rejected', () => {
  for (const origin of [
    undefined, 'null', 'not a URL', 'https://untrusted.example',
    'https://unrelated.manus.space', 'https://www.gimshealth.org.attacker.invalid',
    'https://gimshealthfinal.manus.space.attacker.invalid',
    'https://www.gimshealth.org/', 'https://www.gimshealth.org/path',
    'https://www.gimshealth.org,https://untrusted.example',
    'http://www.gimshealth.org', 'https://www.gimshealth.org:8443',
    'https://user@www.gimshealth.org',
    `${preview}.attacker.invalid`, `${preview}/`, `${preview}/contact`,
    'https://8328-unrelated-project.us5.manus.computer',
  ]) {
    assert.throws(() => requireSameOrigin(requestFor(origin)), error => error.status === 403);
  }
});

test('cross-site and same-site requests are denied even for trusted origins', () => {
  for (const origin of [alias, preview, 'https://www.gimshealth.org']) {
    for (const fetchSite of ['cross-site', 'same-site']) {
      assert.throws(() => requireSameOrigin(requestFor(origin, fetchSite)), /Cross-site requests/);
    }
    assert.equal(requireSameOrigin(requestFor(origin, 'none')), origin);
  }
});

test('staff CSRF checks are not bypassed by adding trusted GIMS origins', async () => {
  const token = 'a'.repeat(64);
  const invoke = (origin, supplied) => new Promise(resolve => {
    requireCsrf({ headers: { ...requestFor(origin).headers, 'x-csrf-token': supplied }, admin: { csrfToken: token } }, {}, resolve);
  });
  for (const origin of [alias, preview]) {
    assert.ok(await invoke(origin, undefined));
    assert.ok(await invoke(origin, 'b'.repeat(64)));
    assert.equal(await invoke(origin, token), undefined);
  }
});

test('Contact, Doctor and Labs routes pass approved origins but still reject missing form headers before mail or storage', async () => {
  const app = createApp({ backend: 'mysql' });
  installErrorHandler(app);
  const server = createServer(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const path of ['/api/contact/enquiries', '/api/enquiries', '/api/diagnostics/enquiries']) {
      for (const origin of [alias, preview, 'https://www.gimshealth.org']) {
        const response = await fetch(`${base}${path}`, {
          method: 'POST', headers: requestFor(origin).headers,
        });
        assert.equal(response.status, 403);
        assert.deepEqual(await response.json(), { error: 'Submit your enquiry using the GIMS form.' });
        assert.equal(response.headers.get('cache-control'), 'no-store');
        assert.equal(response.headers.get('access-control-allow-origin'), null);
      }
      const rejected = await fetch(`${base}${path}`, {
        method: 'POST', headers: requestFor('https://untrusted.example').headers,
      });
      assert.equal(rejected.status, 403);
      assert.deepEqual(await rejected.json(), { error: 'Invalid request origin.' });
      const crossSite = await fetch(`${base}${path}`, {
        method: 'POST', headers: requestFor(preview, 'cross-site').headers,
      });
      assert.equal(crossSite.status, 403);
      assert.deepEqual(await crossSite.json(), { error: 'Cross-site requests are not accepted.' });
    }
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
