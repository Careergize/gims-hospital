import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { PUBLIC_PAGES } from '../shared/seo.mjs';

let vite, renderPage;
before(async () => {
  vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
  ({ renderPage } = await vite.ssrLoadModule('/src/entry-server.js'));
});
after(async () => { await vite?.close(); });

const job = { id: '12345678-1234-4234-8234-123456789abc', jobRole: 'Nurse <specialist>', department: 'Clinical & Care', yearsOfExperience: '3 years', qualification: 'Registered nurse', jobLocation: 'Monrovia', deletedAt: null };

test('actual server renderer returns complete public pages and clean internal links without a browser', () => {
  for (const path of Object.keys(PUBLIC_PAGES)) {
    const html = renderPage(path, { jobs: [job], mailReady: false });
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
    assert.match(html, /<header class="site-header"/);
    assert.match(html, /<footer class="site-footer"/);
    assert.doesNotMatch(html, /href="#\//);
    assert.ok(html.length > 3000, path);
  }
});

test('actual careers renderer includes escaped public jobs, requirements, initial state and mail readiness', () => {
  const html = renderPage('/careers', { jobs: [job], job, mailReady: false });
  assert.match(html, /<h1>Nurse &lt;specialist&gt; at GIMS Hospital<\/h1>/);
  assert.match(html, /Registered nurse/);
  assert.match(html, /data-initial-jobs=/);
  assert.match(html, /data-mail-ready="false"/);
  assert.match(html, /Online applications unavailable/);
  assert.doesNotMatch(html, /Loading current opportunities|Nurse <specialist>/);
});

test('actual staff and error renderers do not access browser-local records or show an authenticated dashboard', () => {
  for (const path of ['/admin', '/admin/careers']) {
    const html = renderPage(path);
    assert.match(html, /data-gims-login-form/);
    assert.doesNotMatch(html, /Good morning, GIMS team|gimsEnquiries|data-admin-job-form/);
  }
  assert.match(renderPage('/careers', { notFound: true }), /We couldn’t find that page/);
  assert.match(renderPage('/careers', { unavailable: true }), /temporarily unavailable/);
});

test('all server-visible data-entry forms use explicit POST actions instead of leaking fields into GET URLs', () => {
  for (const path of ['/contact', '/enquiry/doctor', '/enquiry/labs', '/enquiry/scan', '/careers', '/admin']) {
    const html = renderPage(path, { jobs: [job], mailReady: true });
    const forms = [...html.matchAll(/<form\b[^>]*>/g)].map(match => match[0]);
    assert.ok(forms.length, path);
    for (const form of forms) {
      assert.match(form, /method="post"/, path);
      assert.match(form, /action="\/api\//, path);
    }
  }
});
