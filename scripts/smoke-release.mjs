import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { PUBLIC_PAGES } from '../shared/seo.mjs';

// This is deliberately offline: no real database or SMTP configuration is used.
for (const name of Object.keys(process.env)) {
  if (name === 'DATABASE_URL' || name.startsWith('GIMS_APPS_SCRIPT_') || name === 'GIMS_BACKEND' || name.startsWith('GIMS_SMTP_') || name.startsWith('GIMS_ADMIN_') || name === 'MANUS_WEBDEV_TEST_ACTIVE') delete process.env[name];
}
let checks = 0;
const verify = (condition, message) => { assert.ok(condition, message); checks++; };
const manifest = JSON.parse(await readFile(new URL('../ASSET_MANIFEST.json', import.meta.url), 'utf8'));

async function checkRoutes(base, label) {
  for (const path of Object.keys(PUBLIC_PAGES)) {
    const response = await fetch(base + path);
    const html = await response.text();
    verify(response.status === (path === '/careers' ? 503 : 200), `${label}: ${path} status`);
    verify(html.includes('property="og:title"') && html.includes('name="description"'), `${label}: ${path} metadata`);
    verify(!html.includes('<!--app-html-->') && !html.includes('<!--seo-head-->') && html.includes('<main'), `${label}: ${path} rendered body`);
  }
  for (const item of manifest) {
    const response = await fetch(base + item.path);
    verify(response.status === 200 && response.headers.get('content-type')?.startsWith('image/'), `${label}: portable ${item.path}`);
    const data = new Uint8Array(await response.arrayBuffer());
    verify(data.byteLength === item.bytes, `${label}: image byte count ${item.path}`);
  }
  const home = await (await fetch(base + '/')).text();
  const bundle = home.match(/src="([^"\s]+\/assets\/[^"\s]+\.js)"/) || home.match(/src="(\/assets\/[^"\s]+\.js)"/);
  verify(Boolean(bundle), `${label}: browser JS reference`);
  const bundleResponse = await fetch(base + bundle[1]);
  verify(bundleResponse.status === 200 && !(await bundleResponse.text()).startsWith('<!doctype'), `${label}: browser JS served`);
  const sitemap = await fetch(base + '/sitemap.xml');
  const xml = await sitemap.text();
  verify(sitemap.status === 200 && xml.includes('https://www.gimshealth.org/insurance') && !xml.includes('/admin'), `${label}: safe public sitemap`);
  const robots = await fetch(base + '/robots.txt');
  verify(robots.status === 200 && (await robots.text()).includes('Sitemap: https://www.gimshealth.org/sitemap.xml'), `${label}: robots`);
  const missing = await fetch(base + '/not-a-real-page');
  verify(missing.status === 404 && missing.headers.get('x-robots-tag')?.includes('noindex'), `${label}: real 404`);
  const staff = await fetch(base + '/admin/careers');
  const staffHtml = await staff.text();
  verify(staff.status === 200 && staff.headers.get('cache-control') === 'private, no-store' && staff.headers.get('x-robots-tag')?.includes('noindex'), `${label}: staff privacy`);
  verify(!staffHtml.includes('<!--app-html-->'), `${label}: staff safe shell`);
  const health = await fetch(base + '/health');
  verify(health.status === 503 && (await health.text()).includes('Google backend setup or availability needs attention'), `${label}: missing database fails clearly`);
  const jobs = await fetch(base + '/api/careers/jobs');
  verify(jobs.status === 503 && jobs.headers.get('content-type')?.includes('application/json'), `${label}: missing database API JSON error`);
  const old = await fetch(base + '/careers.php', { redirect: 'manual' });
  verify(old.status === 301 && old.headers.get('location') === '/careers', `${label}: legacy redirect`);
  for (const path of ['/api/enquiries', '/api/diagnostics/enquiries', '/api/contact/enquiries', '/api/careers/applications']) {
    const response = await fetch(base + path, { method: 'POST', headers: { Origin: 'https://www.gimshealth.org' } });
    verify(response.status === 403, `${label}: ${path} missing form header rejected before writes`);
  }
}

const { default: app } = await import('../app.mjs');
const server = createServer(app).listen(0, '127.0.0.1');
await once(server, 'listening');
const base = `http://127.0.0.1:${server.address().port}`;
try {
  await checkRoutes(base, 'Vercel adapter locally');
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const nodePort = probe.address().port;
  probe.close();
  await once(probe, 'close');
  const child = spawn(process.execPath, ['server.mjs'], {
    cwd: new URL('../', import.meta.url),
    env: { ...process.env, PORT: String(nodePort), NODE_ENV: 'production' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let output = '';
  child.stdout.on('data', chunk => { output += chunk; });
  child.stderr.on('data', chunk => { output += chunk; });
  try {
    for (let attempt = 0; attempt < 100 && !output.includes('server listening'); attempt++) {
      if (child.exitCode !== null) throw new Error(`Node startup failed: ${output}`);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    verify(output.includes('server listening'), 'Node production listener ready');
    await checkRoutes(`http://127.0.0.1:${nodePort}`, 'Node production');
  } finally {
    child.kill('SIGTERM');
    if (child.exitCode === null) await once(child, 'exit');
  }
} finally {
  server.close();
  await once(server, 'close');
}
console.log(`Release smoke passed: ${checks} checks. No real database connection, saved form submission, or email was used.`);
