import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import app from '../api/index.mjs';
import { trustedOriginsFor } from '../server/trusted-origins.mjs';

test('Vercel origins are exact deployment hosts and require Vercel environment', () => {
  const values = { VERCEL_URL: 'gims-fixture-123.vercel.app', VERCEL_PROJECT_PRODUCTION_URL: 'gims-fixture.vercel.app' };
  assert.equal(trustedOriginsFor(values).has(`https://${values.VERCEL_URL}`), false);
  const origins = trustedOriginsFor({ ...values, VERCEL: '1' });
  assert.ok(origins.has(`https://${values.VERCEL_URL}`));
  assert.ok(origins.has(`https://${values.VERCEL_PROJECT_PRODUCTION_URL}`));
  assert.equal(origins.has('https://unrelated.vercel.app'), false);
  assert.equal(origins.has(`https://${values.VERCEL_URL}.evil.example`), false);
  for (const host of ['example.com/path', 'user@example.com', 'example.com?query=1']) {
    assert.throws(() => trustedOriginsFor({ VERCEL: '1', VERCEL_URL: host }));
  }
});

test('serverless entry serves API routes with JSON errors and legacy redirects', async () => {
  const server = createServer(app).listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const auth = await fetch(`${base}/api/auth/me`);
    assert.equal(auth.status, 200);
    assert.equal((await auth.json()).authenticated, false);
    const unknown = await fetch(`${base}/api/unknown`);
    assert.equal(unknown.status, 404);
    assert.match(unknown.headers.get('content-type'), /application\/json/);
    const legacy = await fetch(`${base}/careers.php`, { redirect: 'manual' });
    assert.equal(legacy.status, 302);
    assert.equal(legacy.headers.get('location'), '/#/careers');
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
