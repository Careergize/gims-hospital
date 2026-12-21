import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { createApp, installErrorHandler } from '../server.mjs';

test('legacy PHP page links permanently redirect to clean pages without reading records', async () => {
  const app = createApp({ backend: 'mysql' });
  installErrorHandler(app);
  const server = createServer(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const id = '12345678-1234-4234-8234-123456789abc';
    for (const [path, target] of [['/careers.php', '/careers'], ['/admin/careers.php', '/admin/careers']]) {
      const response = await fetch(`${base}${path}?job=${id}`, { redirect: 'manual' });
      assert.equal(response.status, 301);
      assert.equal(response.headers.get('location'), `${target}?job=${id}`);
    }
    const invalid = await fetch(`${base}/careers.php?job=%3Cscript%3E`, { redirect: 'manual' });
    assert.equal(invalid.headers.get('location'), '/careers');
    for (const path of ['/careers', '/admin', '/admin/careers']) {
      const response = await fetch(base + path, { redirect: 'manual' });
      assert.equal(response.headers.has('location'), false, 'Clean routes must not redirect back to fragments.');
    }
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
