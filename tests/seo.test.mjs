import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, request as httpRequest } from 'node:http';
import { once } from 'node:events';
import express from 'express';
import { SITE_ORIGIN, pageMetadata, renderHead, sitemapXml } from '../shared/seo.mjs';
import { installSeo } from '../server/seo.mjs';

// Deliberately import neither server.mjs nor any DB/mail module. Every HTTP
// request below goes to an ephemeral loopback server with in-memory loaders.
const PUBLIC_PAGES = new Map([
  ['/', 'GIMS Hospital in Monrovia'],
  ['/about', 'About GIMS Hospital'],
  ['/departments', 'Hospital departments'],
  ['/diagnostics', 'Diagnostic services'],
  ['/insurance', 'Medical insurance desk'],
  ['/facility', 'Hospital facilities'],
  ['/news', 'Hospital news'],
  ['/careers', 'Careers at GIMS Hospital'],
  ['/contact', 'Contact GIMS Hospital'],
  ['/enquiry/doctor', 'Doctor enquiry'],
  ['/enquiry/labs', 'Laboratory enquiry'],
  ['/enquiry/scan', 'Scan enquiry'],
]);
const ACTIVE_JOB = Object.freeze({
  id: '11111111-1111-4111-8111-111111111111',
  jobRole: 'Nurse & Midwife',
  department: 'Nursing',
  yearsOfExperience: '3–5 years',
  qualification: 'Registered nurse with maternal & child health experience',
  jobLocation: 'Monrovia, Liberia',
  applicationNote: 'Synthetic public application instructions.',
  deletedAt: null,
});
const DELETED_JOB = Object.freeze({
  ...ACTIVE_JOB,
  id: '22222222-2222-4222-8222-222222222222',
  jobRole: 'Removed vacancy that must not be advertised',
  deletedAt: '2026-01-01T00:00:00.000Z',
});
const MISSING_JOB_ID = '33333333-3333-4333-8333-333333333333';
const PRIVATE_MARKER = 'SYNTHETIC-PRIVATE-APPLICANT-DO-NOT-EXPOSE';
const ERROR_MARKER = 'SYNTHETIC-INTERNAL-JOB-LOADER-ERROR';
const TEMPLATE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><!--seo-head--></head>
<body><div id="app"><!--app-html--></div><script type="module" src="/assets/app.js"></script></body></html>`;

function decodeEntities(value) {
  return String(value).replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt);/gi, (entity, name) => {
    const lower = name.toLowerCase();
    if (lower.startsWith('#x')) return String.fromCodePoint(parseInt(lower.slice(2), 16));
    if (lower.startsWith('#')) return String.fromCodePoint(parseInt(lower.slice(1), 10));
    return { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' }[lower] ?? entity;
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function attributes(tag) {
  const result = {};
  for (const match of tag.matchAll(/([^\s=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    result[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3]);
  }
  return result;
}

function headOf(html) {
  return html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? html;
}

function titleOf(html) {
  const titles = [...headOf(html).matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
  assert.equal(titles.length, 1, 'each response has exactly one title');
  return decodeEntities(titles[0][1]);
}

function metaValue(html, key) {
  const tags = [...headOf(html).matchAll(/<meta\b[^>]*>/gi)]
    .map(match => attributes(match[0]))
    .filter(tag => tag.name === key || tag.property === key);
  assert.equal(tags.length, 1, `exactly one ${key} meta tag`);
  assert.equal(typeof tags[0].content, 'string', `${key} has a content attribute`);
  return tags[0].content;
}

function canonicalOf(html) {
  const links = [...headOf(html).matchAll(/<link\b[^>]*>/gi)]
    .map(match => attributes(match[0]))
    .filter(tag => (tag.rel || '').toLowerCase().split(/\s+/).includes('canonical'));
  assert.equal(links.length, 1, 'each response has exactly one canonical link');
  return links[0].href;
}

function assertHead(html, metadata) {
  assert.equal(titleOf(html), metadata.title);
  assert.equal(metaValue(html, 'description'), metadata.description);
  assert.equal(canonicalOf(html), metadata.canonical);
  assert.equal(metaValue(html, 'robots'), metadata.robots);
  assert.equal(metaValue(html, 'og:title'), metadata.title);
  assert.equal(metaValue(html, 'og:description'), metadata.description);
  assert.equal(metaValue(html, 'og:url'), metadata.canonical);
  assert.equal(metaValue(html, 'og:image'), metadata.image);
  assert.equal(metaValue(html, 'twitter:title'), metadata.title);
  assert.equal(metaValue(html, 'twitter:description'), metadata.description);
  assert.equal(metaValue(html, 'twitter:image'), metadata.image);
  assert.match(metaValue(html, 'twitter:card'), /^(?:summary|summary_large_image)$/);
}

function sitemapLocations(xml) {
  assert.match(xml, /<urlset\b[^>]*xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["']/);
  assert.match(xml, /<\/urlset>\s*$/);
  return [...xml.matchAll(/<loc\b[^>]*>([^<]+)<\/loc>/g)].map(match => decodeEntities(match[1].trim()));
}

async function fixture(t, { loadJobs } = {}) {
  const app = express();
  app.set('trust proxy', true);
  const state = { jobLoads: 0, renders: [] };
  await installSeo(app, {
    loadTemplate: async () => TEMPLATE,
    loadJobs: async () => {
      state.jobLoads++;
      if (loadJobs) return loadJobs();
      return {
        jobs: [{ ...ACTIVE_JOB }, { ...DELETED_JOB }],
        mailReady: false,
        // Extra loader fields must never reach an anonymous admin page.
        applications: [{ fullName: PRIVATE_MARKER, email: 'private@example.invalid' }],
      };
    },
    renderPage(path, data = {}) {
      state.renders.push({ path, data });
      const normalized = String(path).split('?')[0].replace(/\/+$/, '') || '/';
      const heading = PUBLIC_PAGES.get(normalized) || (normalized.startsWith('/admin') ? 'Administrator sign in' : 'Page not found');
      const selected = data.job ? `<p class="selected-role">${escapeHtml(data.job.jobRole)}</p>` : '';
      return `<main data-seo-fixture="true"><h1>${escapeHtml(heading)}</h1><p>Read useful hospital information and find the right care in Monrovia, Liberia.</p>${selected}</main>`;
    },
  });
  // Missing assets/API routes must fall through instead of becoming an HTML SPA.
  app.use((req, res) => res.status(404).type('text/plain').send('Fixture resource not found.'));
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    res.status(500).type('text/plain').send('Unexpected fixture server error.');
  });
  const server = createServer(app);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  async function get(path, headers = {}) {
    return new Promise((resolve, reject) => {
      const request = httpRequest(base + path, { headers, agent: false }, response => {
        const chunks = [];
        response.on('data', chunk => chunks.push(chunk));
        response.on('error', reject);
        response.on('end', () => resolve({
          status: response.statusCode,
          headers: response.headers,
          text: Buffer.concat(chunks).toString('utf8'),
        }));
      });
      request.setTimeout(5000, () => request.destroy(new Error('Local SEO test request timed out')));
      request.on('error', reject);
      request.end();
    });
  }
  async function page(path, headers = {}) {
    let result;
    for (let redirects = 0; redirects <= 4; redirects++) {
      result = await get(path, headers);
      if (![301, 302, 303, 307, 308].includes(result.status)) return result;
      assert.ok(result.headers.location, 'redirect must have a location');
      const location = new URL(result.headers.location, base);
      assert.ok([base, SITE_ORIGIN].includes(location.origin), 'redirect must not use an untrusted host');
      assert.equal(location.hash, '', 'clean page URLs must not redirect back to hash-only routing');
      // Even an absolute canonical redirect is replayed locally, never online.
      path = location.pathname + location.search;
    }
    assert.fail(`SEO alias redirected too many times: ${path}`);
  }
  return { get, page, state };
}

test('SEO metadata declares the production origin and distinct metadata for all twelve public pages', () => {
  assert.equal(SITE_ORIGIN, 'https://www.gimshealth.org');
  const titles = new Set();
  for (const path of PUBLIC_PAGES.keys()) {
    const metadata = pageMetadata(path);
    assert.equal(typeof metadata.title, 'string', path);
    assert.ok(metadata.title.trim().length > 0, `${path} needs a title`);
    assert.equal(typeof metadata.description, 'string', path);
    assert.ok(metadata.description.trim().length > 0, `${path} needs a description`);
    assert.equal(metadata.canonical, SITE_ORIGIN + path);
    assert.doesNotMatch(metadata.robots, /noindex/i, path);
    assert.equal(new URL(metadata.image).protocol, 'https:');
    assertHead(renderHead(metadata), metadata);
    titles.add(metadata.title);
  }
  assert.equal(titles.size, PUBLIC_PAGES.size, 'public pages must not reuse the home title');
});

test('metadata normalizes duplicate trailing-slash pathname aliases', () => {
  for (const [alias, clean] of [
    ['/about/', '/about'],
    ['/about///', '/about'],
    ['/enquiry/doctor///', '/enquiry/doctor'],
    ['/contact///', '/contact'],
  ]) {
    const metadata = pageMetadata(alias);
    assert.equal(metadata.canonical, SITE_ORIGIN + clean, alias);
    assert.equal(metadata.title, pageMetadata(clean).title, alias);
  }
});

test('unknown, administrator, and unavailable metadata are not indexable', () => {
  for (const path of ['/admin', '/admin/login', '/admin/careers']) {
    assert.match(pageMetadata(path).robots, /noindex/i, path);
  }
  assert.match(pageMetadata('/not-a-public-page', { notFound: true }).robots, /noindex/i);
  assert.match(pageMetadata('/careers', { unavailable: true }).robots, /noindex/i);
  const selected = pageMetadata('/careers', { job: ACTIVE_JOB });
  assert.ok(selected.title.includes(ACTIVE_JOB.jobRole));
  assert.equal(selected.canonical, `${SITE_ORIGIN}/careers?job=${ACTIVE_JOB.id}`);
});

test('head rendering escapes title, descriptions, URLs, and social attributes without duplicate tags', () => {
  const hostile = `Nurse & "Midwife" 'care' </title><script id="seo-injected">alert(1)</script><meta name="injected" content="x">`;
  const metadata = {
    ...pageMetadata('/careers'),
    title: hostile,
    description: hostile,
    canonical: `${SITE_ORIGIN}/careers?x=${hostile}`,
    image: `${SITE_ORIGIN}/image.png?x=${hostile}`,
  };
  const head = renderHead(metadata);
  assertHead(head, metadata);
  assert.doesNotMatch(head, /<script\b[^>]*id=["']seo-injected["']/i);
  assert.doesNotMatch(head, /<meta\b[^>]*name=["']injected["']/i);
  assert.doesNotMatch(head, /Nurse & "/);
  assert.match(head, /&amp;/);
  assert.match(head, /&lt;/);
});

test('static sitemap contains exactly the twelve public canonical URLs and never admin/hash routes', () => {
  const locations = sitemapLocations(sitemapXml());
  assert.deepEqual([...locations].sort(), [...PUBLIC_PAGES.keys()].map(path => SITE_ORIGIN + path).sort());
  assert.equal(new Set(locations).size, locations.length, 'no duplicate sitemap locations');
  for (const location of locations) {
    const url = new URL(location);
    assert.equal(url.origin, SITE_ORIGIN);
    assert.equal(url.hash, '');
    assert.equal(url.search, '');
    assert.doesNotMatch(url.pathname, /^\/(?:admin|api)(?:\/|$)/i);
  }
});

test('optional sitemap job input cannot advertise deleted jobs or contaminate the canonical origin', () => {
  // Dynamic job URLs are optional: static-only implementations may ignore jobs.
  const locations = sitemapLocations(sitemapXml([
    ACTIVE_JOB, ACTIVE_JOB, DELETED_JOB,
    { ...ACTIVE_JOB, id: '\"><script>not-a-job-id</script>' },
  ]));
  assert.equal(new Set(locations).size, locations.length);
  assert.ok(!locations.some(location => location.includes(DELETED_JOB.id)));
  for (const location of locations) {
    const url = new URL(location);
    assert.equal(url.origin, SITE_ORIGIN);
    assert.equal(url.hash, '');
    assert.doesNotMatch(url.pathname, /^\/(?:admin|api)(?:\/|$)/i);
  }
});

test('initial HTTP HTML has metadata and meaningful rendered content on every public clean route', async t => {
  const { get } = await fixture(t);
  const titles = new Set();
  for (const [path, heading] of PUBLIC_PAGES) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers['content-type'] || '', /^text\/html\b/i, path);
    assertHead(response.text, pageMetadata(path));
    assert.ok(response.text.includes(`<h1>${escapeHtml(heading)}</h1>`), `${path} needs initial rendered body content`);
    assert.match(response.text, /<div\b[^>]*id=["']app["'][^>]*>\s*<main\b/i);
    assert.match(response.text, /useful hospital information/);
    assert.doesNotMatch(response.text, /<!--(?:seo-head|app-html)-->/);
    assert.doesNotMatch(response.text, new RegExp(PRIVATE_MARKER));
    assert.doesNotMatch(response.text, new RegExp(DELETED_JOB.jobRole));
    titles.add(titleOf(response.text));
  }
  assert.equal(titles.size, PUBLIC_PAGES.size);
});

test('canonical and social URLs never use hostile Host or proxy headers', async t => {
  const { get } = await fixture(t);
  const response = await get('/about?utm_source=untrusted.example.invalid', {
    Host: 'untrusted.example.invalid',
    'X-Forwarded-Host': 'proxy-attacker.example.invalid',
    'X-Forwarded-Proto': 'http',
  });
  assert.equal(response.status, 200);
  assert.equal(canonicalOf(response.text), `${SITE_ORIGIN}/about`);
  assert.equal(metaValue(response.text, 'og:url'), `${SITE_ORIGIN}/about`);
  assert.doesNotMatch(headOf(response.text), /untrusted\.example\.invalid|proxy-attacker\.example\.invalid/);
});

test('browsers and crawlers receive the same server-rendered public HTML', async t => {
  const { get } = await fixture(t);
  for (const path of ['/about', `/careers?job=${ACTIVE_JOB.id}`]) {
    const browser = await get(path, { 'User-Agent': 'Mozilla/5.0 SEO regression browser' });
    for (const userAgent of ['Googlebot/2.1', 'bingbot/2.0', 'facebookexternalhit/1.1', 'Twitterbot/1.0']) {
      const crawler = await get(path, { 'User-Agent': userAgent });
      assert.equal(crawler.status, browser.status, `${path}: ${userAgent}`);
      assert.equal(crawler.headers['content-type'], browser.headers['content-type']);
      assert.equal(crawler.text, browser.text, `${path}: no crawler-only HTML or cloaking`);
    }
  }
});

test('HTTP duplicate trailing-slash aliases resolve to one canonical URL without tracking queries', async t => {
  const { page } = await fixture(t);
  for (const [alias, clean] of [
    ['/about/', '/about'],
    ['/about///', '/about'],
    ['/enquiry/doctor///', '/enquiry/doctor'],
    ['/contact/?utm_campaign=synthetic', '/contact'],
  ]) {
    const response = await page(alias);
    assert.equal(response.status, 200, alias);
    assert.equal(canonicalOf(response.text), SITE_ORIGIN + clean, alias);
    assert.equal(titleOf(response.text), pageMetadata(clean).title, alias);
  }
});

test('anonymous admin pages are 200/noindex shells without loading or rendering private records', async t => {
  const { get, state } = await fixture(t);
  for (const path of ['/admin', '/admin/careers']) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers['content-type'] || '', /^text\/html\b/i);
    assert.match(metaValue(response.text, 'robots'), /noindex/i);
    assert.doesNotMatch(response.text, new RegExp(PRIVATE_MARKER));
    assert.doesNotMatch(response.text, /private@example\.invalid/);
  }
  assert.equal(state.jobLoads, 0, 'anonymous admin shells must not query careers data');
  assert.doesNotMatch(JSON.stringify(state.renders), new RegExp(PRIVATE_MARKER));
});

test('unknown public pages return actual HTTP 404 and noindex instead of a soft 200', async t => {
  const { get } = await fixture(t);
  const response = await get('/this-page-does-not-exist');
  assert.equal(response.status, 404);
  assert.match(response.headers['content-type'] || '', /^text\/html\b/i);
  assert.match(metaValue(response.text, 'robots'), /noindex/i);
  assert.ok(titleOf(response.text).trim());
  assert.match(response.text, /<main\b/i);
  assert.doesNotMatch(response.text, new RegExp(PRIVATE_MARKER));
});

test('existing active careers job is indexable and role-specific even when SMTP is unavailable', async t => {
  const { get } = await fixture(t);
  const response = await get(`/careers?job=${ACTIVE_JOB.id}&utm_source=synthetic`);
  assert.equal(response.status, 200, 'mailReady:false must not hide a public vacancy');
  assertHead(response.text, pageMetadata('/careers', { job: ACTIVE_JOB }));
  assert.ok(titleOf(response.text).includes(ACTIVE_JOB.jobRole));
  assert.doesNotMatch(metaValue(response.text, 'robots'), /noindex/i);
  assert.equal(canonicalOf(response.text), `${SITE_ORIGIN}/careers?job=${ACTIVE_JOB.id}`);
  assert.doesNotMatch(headOf(response.text), /utm_source/);
});

test('missing, deleted, and malformed careers job selections return 404/noindex', async t => {
  const { get } = await fixture(t);
  for (const id of [MISSING_JOB_ID, DELETED_JOB.id, 'not-a-job-id']) {
    const response = await get(`/careers?job=${encodeURIComponent(id)}`);
    assert.equal(response.status, 404, id);
    assert.match(metaValue(response.text, 'robots'), /noindex/i, id);
    assert.doesNotMatch(titleOf(response.text), /Nurse & Midwife|Removed vacancy/);
    assert.doesNotMatch(response.text, new RegExp(PRIVATE_MARKER));
  }
});

test('careers loader failure is 503/noindex, never a phantom missing vacancy or leaked exception', async t => {
  const { get } = await fixture(t, { loadJobs: async () => { throw new Error(ERROR_MARKER); } });
  for (const path of ['/careers', `/careers?job=${ACTIVE_JOB.id}`]) {
    const response = await get(path);
    assert.equal(response.status, 503, path);
    assert.match(response.headers['content-type'] || '', /^text\/html\b/i);
    assert.match(metaValue(response.text, 'robots'), /noindex/i);
    assert.doesNotMatch(titleOf(response.text), /not found|404/i);
    assert.doesNotMatch(response.text, new RegExp(ERROR_MARKER));
    assert.doesNotMatch(response.text, /Error:|\bat (?:file:|loadJobs\b)/);
  }
  assert.equal((await get('/about')).status, 200, 'job storage failure does not take unrelated pages offline');
});

test('HTTP sitemap and robots publish production clean URLs without private data', async t => {
  const { get, state } = await fixture(t);
  const sitemap = await get('/sitemap.xml', { Host: 'untrusted.example.invalid' });
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers['content-type'] || '', /(?:application|text)\/xml\b/i);
  const locations = sitemapLocations(sitemap.text);
  const staticLocations = sitemapLocations(sitemapXml());
  for (const location of staticLocations) assert.ok(locations.includes(location), location);
  assert.equal(new Set(locations).size, locations.length);
  for (const location of locations) {
    assert.ok(staticLocations.includes(location) || location === `${SITE_ORIGIN}/careers?job=${ACTIVE_JOB.id}`);
  }
  assert.doesNotMatch(sitemap.text, /untrusted\.example\.invalid|#|\/admin(?:\/|<)/);
  assert.doesNotMatch(sitemap.text, new RegExp(`${DELETED_JOB.id}|${PRIVATE_MARKER}`));
  const loadsBeforeRobots = state.jobLoads;
  const robots = await get('/robots.txt', { Host: 'untrusted.example.invalid' });
  assert.equal(robots.status, 200);
  assert.match(robots.headers['content-type'] || '', /^text\/plain\b/i);
  assert.match(robots.text, /^User-agent:\s*\*\s*$/im);
  assert.ok(robots.text.split(/\r?\n/).some(line => line.trim() === `Sitemap: ${SITE_ORIGIN}/sitemap.xml`));
  assert.match(robots.text, /^Disallow:\s*\/admin\/?\s*$/im);
  assert.doesNotMatch(robots.text, /untrusted\.example\.invalid|#\/|SYNTHETIC-PRIVATE/);
  assert.equal(state.jobLoads, loadsBeforeRobots, 'robots must not load careers data');
});

test('HTTP sitemap retains the twelve static pages when the optional jobs loader fails', async t => {
  const { get } = await fixture(t, { loadJobs: async () => { throw new Error(ERROR_MARKER); } });
  const response = await get('/sitemap.xml');
  assert.equal(response.status, 200);
  assert.deepEqual(sitemapLocations(response.text).sort(), sitemapLocations(sitemapXml()).sort());
  assert.doesNotMatch(response.text, new RegExp(ERROR_MARKER));
});

test('missing static assets and API routes remain non-HTML 404s, not SEO page fallbacks', async t => {
  const { get, state } = await fixture(t);
  for (const path of [
    '/assets/seo-missing.js',
    '/assets/seo-missing.css',
    '/assets/seo-missing.js.map',
    '/manus-storage/seo-missing.png',
    '/seo-missing.ico',
    '/api/seo-missing',
  ]) {
    const response = await get(path);
    assert.equal(response.status, 404, path);
    assert.doesNotMatch(response.headers['content-type'] || '', /text\/html/i, path);
    assert.doesNotMatch(response.text, /<!doctype|<html\b|<main\b|<div\b[^>]*id=["']app["']/i, path);
  }
  assert.equal(state.renders.length, 0, 'static/API misses must not call the page renderer');
  assert.equal(state.jobLoads, 0);
});
