import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { departments } from '../shared/departments.mjs';
import { pageMetadata, renderHead } from '../shared/seo.mjs';

/**
 * Contact-only source-function contract checks. All records and responses are
 * synthetic: no browser, real mail, database, or live API access is performed.
 * Shared Contact exports are stubbed when evaluating the application source.
 */
const CONTACT_PRIMARY_EMAIL = 'info@gimshealth.org';
const CONTACT_COPY_EMAIL = 'admin@gimshealth.org';
const contactServices = Object.freeze([
  '24/7 Walk-In & Emergency Inquiry',
  'General Consultation',
  'Diagnostics & Lab',
  'International Insurance / Billing',
  'Corporate Health Services',
  'Other'
]);
const sourcePath = fileURLToPath(new URL('../src/main.js', import.meta.url));
const rawSource = readFileSync(sourcePath, 'utf8');
const startup = /\/\/ Browser-only startup:[\s\S]*$/;
assert.match(rawSource, startup, 'Adjust only the harness bootstrap matcher if source startup changes.');
const mainSource = rawSource.replace(/^import[^\n]*\n/gm, '').replace(/^export[^\n]*\n/gm, '').replace(startup, '');
const initialHtml = '<main><form id="contact-form">Synthetic contact form remains here</form></main>';
const reference = 'GIMS-CT-2026-QA000001';
const synthetic = Object.freeze({
  name: 'ContactSyntheticQA', phone: '+231 000 111 222',
  service: 'Corporate Health Services',
  message: 'PRIVATE-CONTACT-ONLY\n<img/src=x/onerror=alert(1)>&"\' Message remains plain text.'
});

class SyntheticFormData {
  constructor(form) { this.data = new Map(Object.entries(form?.values || {})); }
  entries() { return this.data.entries(); }
  get(key) { return this.data.get(key) ?? null; }
  set(key, value) { this.data.set(key, value); }
}
class SyntheticFile {
  constructor(name, size = 1) { this.name = name; this.size = size; }
}

function makeForm(values = { ...synthetic }) {
  const callbacks = {};
  const status = { textContent: '', className: '', focus() {} };
  const submit = { disabled: false };
  return {
    id: 'contact-form', dataset: {}, values: { ...values }, callbacks, status, submit,
    resetCalls: 0,
    reset() { this.resetCalls += 1; this.values = {}; },
    addEventListener(event, callback) { callbacks[event] = callback; },
    querySelector(selector) {
      return selector === '.form-status' ? status :
        selector === 'button[type="submit"]' ? submit : null;
    }
  };
}

function harness(form = null, fetchImpl = null) {
  const app = { innerHTML: initialHtml }, storage = new Map(), calls = [], storageAccesses = [];
  let uuidCalls = 0;
  const selectors = { '#app': app, ...(form ? { '#contact-form': form } : {}) };
  const context = vm.createContext({
    document: {
      querySelector: selector => selectors[selector] || null,
      querySelectorAll: () => [],
      body: { classList: { toggle() {} } }
    },
    window: {
      location: { hash: '#/contact' }, scrollTo() {},
      matchMedia: () => ({ matches: true }), addEventListener() {}
    },
    localStorage: {
      getItem(key) { storageAccesses.push(['get', key]); return storage.get(key) ?? null; },
      setItem(key, value) { storageAccesses.push(['set', key]); storage.set(key, value); },
      removeItem(key) { storageAccesses.push(['remove', key]); storage.delete(key); },
      clear() { storageAccesses.push(['clear']); storage.clear(); }
    },
    departments, CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL, contactServices, pageMetadata, renderHead,
    FormData: SyntheticFormData, File: SyntheticFile, Element: class {},
    Headers, AbortController, URLSearchParams, Intl, console,
    crypto: { randomUUID: () => `00000000-0000-4000-8000-${String(++uuidCalls).padStart(12, '0')}` },
    // This is the only fetch visible to the actual application functions.
    fetch: async (...args) => {
      calls.push(args);
      if (!fetchImpl) throw new Error('Unexpected synthetic fetch; live network is unavailable.');
      return fetchImpl(...args);
    },
    careersPage: () => '<main>External careers stub</main>',
    adminCareersPage: () => '<main>External admin careers stub</main>',
    adminLoginPage: () => '<main>External admin login stub</main>',
    bindCareersPage() {}, bindAdminCareersPage() {}, bindAdminLoginPage() {}
  });
  vm.runInContext(`${mainSource}\nglobalThis.qa = { contact, confirmation, bindEvents };`, context, {
    filename: sourcePath, timeout: 2000
  });
  return { qa: context.qa, app, storage, storageAccesses, calls, uuidCalls: () => uuidCalls };
}

function decodeEntities(value) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, key) => {
    if (key[0] === '#') return String.fromCodePoint(key[1].toLowerCase() === 'x' ?
      parseInt(key.slice(2), 16) : parseInt(key.slice(1), 10));
    return named[key.toLowerCase()] ?? entity;
  });
}
function mainHtml(html) {
  const match = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
  assert.ok(match, 'Render a full Contact confirmation main, not an inline success message.');
  return match[0];
}
function visibleText(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}
function assertNoPromisesOrInboxProof(text) {
  assert.doesNotMatch(text,
    /\b(?:we|our\s+(?:team|patient\s+desk)|(?:the\s+)?(?:GIMS\s+)?(?:hospital|patient\s+desk|team))\b.{0,25}\bwill\b.{0,60}\b(?:follow\s*up|contact|respond|reply|be\s+in\s+touch)\b/i,
    'Contact confirmation must not promise patient-desk follow-up.');
  for (const clause of text.split(/[.!?;]|\bbut\b|\bhowever\b/i)) {
    if (/\b(not|never|cannot|can't|unconfirmed|unverified|uncertain)\b|no\s+guarantee/i.test(clause)) continue;
    assert.doesNotMatch(clause,
      /\b(?:delivered|received|reached|arrived)\b.{0,60}\binbox\b|\binbox\b.{0,60}\b(?:delivered|received|confirmed)\b|\b(?:email|notification)\b.{0,50}\b(?:successfully\s+)?delivered\b|\b(?:delivery|receipt)\b.{0,30}\bconfirmed\b/i,
      'Provider acceptance is not proof of inbox delivery.');
  }
}
function assertRecorded(html, ref = reference) {
  const text = visibleText(mainHtml(html));
  assert.ok(text.includes(ref), 'Show the exact saved server reference.');
  assert.match(text, /\b(recorded|saved|stored)\b/i, 'Separate recording from email notification.');
  assert.ok(text.includes(CONTACT_PRIMARY_EMAIL), 'Disclose the primary Contact email address.');
  assert.ok(text.includes(CONTACT_COPY_EMAIL), 'Disclose the Contact copy email address.');
  assertNoPromisesOrInboxProof(text);
  return text;
}
function assertSent(html, ref = reference) {
  const text = assertRecorded(html, ref);
  assert.match(text, /\b(?:provider|mail\s+service)\b.{0,80}\baccepted\b|\baccepted\b.{0,80}\b(?:provider|mail\s+service)\b/i,
    'Sent means provider acceptance, not merely a saved record.');
  assert.match(text, /\bboth\b|\b(?:for|to)\s+info@gimshealth\.org.{0,60}(?:\b(?:cc|copy|copied)\b.{0,30}admin@gimshealth\.org|admin@gimshealth\.org.{0,30}\b(?:cc|copy|copied)\b)/i,
    'A sent Contact status covers the primary and Cc recipients.');
  assert.match(text, /\binbox\b.{0,80}\b(?:not|unconfirmed|unverified|cannot)\b|\b(?:not|unconfirmed|unverified|cannot)\b.{0,80}\binbox\b/i,
    'Explicitly qualify provider acceptance as not confirmed inbox delivery.');
}
function assertUnconfirmed(html, ref = reference, partial = false) {
  const text = assertRecorded(html, ref);
  assert.match(text,
    /\b(?:email|notification)\b.{0,120}\b(?:unconfirmed|uncertain|not\s+(?:yet\s+)?confirmed|cannot\s+(?:be\s+)?confirm)\b|\b(?:unconfirmed|uncertain)\b.{0,120}\b(?:email|notification)\b/i,
    'Non-sent and missing Contact statuses fail closed as explicitly unconfirmed.');
  assert.doesNotMatch(text,
    /\b(?:request|enquiry|message)\b.{0,35}\b(?:is\s+with|has\s+reached|was\s+received\s+by|has\s+been\s+sent\s+to)\b.{0,50}\b(?:patient\s+desk|hospital|GIMS)\b/i,
    'An unconfirmed notification cannot claim the desk has received the Contact message.');
  if (partial) {
    assert.match(text, /\bboth\b.{0,180}\b(?:unconfirmed|not\s+(?:yet\s+)?confirmed)\b|\b(?:unconfirmed|not\s+(?:yet\s+)?confirmed)\b.{0,180}\bboth\b/i,
      'Partial acceptance must explicitly leave notification to both recipients unconfirmed.');
  } else {
    assert.doesNotMatch(text,
      /\b(?:email|notification)\b\s+(?:(?:was|is|has\s+been)\s+)?(?:successfully\s+)?(?:sent|accepted)\b|\b(?:provider|mail\s+service)\b\s+(?:has\s+)?accepted\b/i,
      'A non-sent status cannot be promoted to provider acceptance.');
  }
}
function assertPrivateFollowUp(html, ref = reference, data = synthetic) {
  const links = [...mainHtml(html).matchAll(/href\s*=\s*(["'])(.*?)\1/gi)]
    .map(match => decodeEntities(match[2]));
  const mailLinks = links.filter(link => /^mailto:/i.test(link));
  assert.ok(mailLinks.length, 'Offer a reference-only Contact follow-up email.');
  for (const link of mailLinks) {
    const url = new URL(link);
    assert.equal(url.pathname, CONTACT_PRIMARY_EMAIL, 'Contact follow-up To must be info@gimshealth.org.');
    assert.equal(url.searchParams.get('cc'), CONTACT_COPY_EMAIL, 'Contact follow-up must Cc admin@gimshealth.org.');
    assert.ok(url.searchParams.get('subject')?.includes(ref), 'Follow-up subject retains the recorded reference.');
    assert.ok(url.searchParams.get('body')?.includes(ref), 'Follow-up body retains the recorded reference.');
  }
  for (const link of links.filter(link => /^(?:mailto:|https:\/\/wa\.me\/)/i.test(link))) {
    const url = new URL(link);
    const message = [...url.searchParams.values()].join('\n');
    for (const field of ['name', 'phone', 'service', 'message']) {
      if (data[field]) assert.ok(!message.includes(data[field]), `Do not forward Contact ${field} through Email or WhatsApp.`);
    }
    assert.ok(!message.includes('PRIVATE-CONTACT-ONLY'), 'Never forward even part of the private Contact message.');
  }
}
function assertNoLocalAccess(h) {
  assert.deepEqual(h.storageAccesses, [], 'Contact submission must not read, save, or mutate browser-local records.');
}
function bindSubmit(form, h) {
  h.qa.bindEvents();
  assert.equal(typeof form.callbacks.submit, 'function', 'Bind the actual Contact submit handler.');
  return () => form.callbacks.submit({ preventDefault() {} });
}
function assertPreserved(form, h, values = synthetic) {
  assert.equal(h.app.innerHTML, initialHtml, 'Do not replace the Contact form with a fake recorded confirmation.');
  assert.equal(form.resetCalls, 0, 'Do not reset Contact fields before a recorded success.');
  assert.deepEqual(form.values, { ...values }, 'Preserve the user-entered Contact values.');
  assertNoLocalAccess(h);
}

test('Contact remains a function and renders exactly the six current enquiry labels', () => {
  const h = harness();
  assert.equal(typeof h.qa.contact, 'function');
  const html = h.qa.contact();
  const form = html.match(/<form\b[^>]*\bid=["']contact-form["'][^>]*>[\s\S]*?<\/form>/i);
  assert.ok(form, 'Keep the Contact form separately scoped from general/enquiry forms.');
  const select = form[0].match(/<select\b[^>]*\bname=["']service["'][^>]*>([\s\S]*?)<\/select>/i);
  assert.ok(select, 'Keep a service catalogue in Contact.');
  const labels = [...select[1].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)]
    .filter(match => !/\bvalue\s*=\s*["']\s*["']/i.test(match[1]))
    .map(match => visibleText(match[2]));
  assert.deepEqual(labels, [...contactServices]);
  assert.equal(h.calls.length, 0);
  assertNoLocalAccess(h);
});

test('sent Contact confirmation reports provider acceptance for primary and Cc, never inbox proof', () => {
  const h = harness();
  const html = h.qa.confirmation(reference, { ...synthetic, type: 'contact' }, { emailStatus: 'sent' });
  assertSent(html);
  assertPrivateFollowUp(html);
  assert.equal(h.calls.length, 0);
});

test('partial Contact acceptance explicitly leaves both recipients unconfirmed', () => {
  const h = harness();
  const html = h.qa.confirmation(reference, { ...synthetic, type: 'contact' }, { emailStatus: 'partial' });
  assertUnconfirmed(html, reference, true);
  assertPrivateFollowUp(html);
});

test('failed, pending, sending, uncertain, unknown and missing Contact statuses fail closed', () => {
  const h = harness();
  for (const notification of [
    ...['failed', 'pending', 'sending', 'uncertain', 'unknown', 'future-status'].map(emailStatus => ({ emailStatus })),
    {}, { emailStatus: undefined }, { emailStatus: null }, { emailStatus: '' }
  ]) {
    const html = h.qa.confirmation(reference, { ...synthetic, type: 'contact' }, notification);
    assertUnconfirmed(html);
    assertPrivateFollowUp(html);
  }
});

test('Contact confirmation escapes supplied name and reference while preserving reference-only links', () => {
  const h = harness();
  const name = '<img/src=x/onerror=alert(1)>&"\'QA';
  const ref = '<svg/onload=alert(2)>&"\'REF';
  const data = { ...synthetic, name, type: 'contact' };
  const html = mainHtml(h.qa.confirmation(ref, data, { emailStatus: 'failed' }));
  assert.doesNotMatch(html, /<\s*(?:img|svg|script|iframe)\b/i, 'Never interpolate executable supplied markup.');
  const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  assert.ok(heading);
  assert.ok(visibleText(heading[1]).includes(name), 'Escaping preserves the supplied first name as text.');
  assertUnconfirmed(html, ref);
  assertPrivateFollowUp(html, ref, data);
});

test('actual Contact submit sends multipart to the fixed endpoint and propagates every notification status', async () => {
  for (const emailStatus of ['sent', 'partial', 'failed', 'pending', 'sending', 'uncertain', 'unknown', 'future-status', undefined, null, '']) {
    const form = makeForm();
    const result = { reference, ...(emailStatus === undefined ? {} : { emailStatus }) };
    const h = harness(form, async () => {
      assert.equal(form.submit.disabled, true, 'Disable Contact submission throughout the request.');
      assertPreserved(form, h);
      return { ok: true, json: async () => result };
    });
    await bindSubmit(form, h)();
    assert.equal(h.calls.length, 1);
    const [url, options] = h.calls[0];
    assert.equal(url, '/api/contact/enquiries');
    assert.equal(options.method, 'POST');
    assert.equal(options.credentials, 'same-origin');
    const headers = new Headers(options.headers);
    assert.equal(headers.get('X-GIMS-Request'), '1');
    assert.equal(headers.get('Content-Type'), null, 'Let FormData supply its multipart boundary.');
    assert.ok(options.body instanceof SyntheticFormData, 'Send multipart FormData, not JSON or a mailto redirect.');
    assert.equal(options.body.get('type'), 'contact');
    assert.equal(options.body.get('submissionId'), form.dataset.submissionId);
    assert.match(form.dataset.submissionId, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    assert.equal(h.uuidCalls(), 1);
    for (const [field, value] of Object.entries(synthetic)) assert.equal(options.body.get(field), value, `Preserve plaintext ${field} in the request.`);
    assertNoLocalAccess(h);
    if (emailStatus === 'sent') assertSent(h.app.innerHTML);
    else assertUnconfirmed(h.app.innerHTML, reference, emailStatus === 'partial');
    assertPrivateFollowUp(h.app.innerHTML);
  }
});

test('Contact does not reset or render success while awaiting the recorded response', async () => {
  const form = makeForm();
  let resolveResponse;
  const response = new Promise(resolve => { resolveResponse = resolve; });
  const h = harness(form, () => response);
  const pending = bindSubmit(form, h)();
  assert.equal(h.calls.length, 1);
  assert.equal(form.submit.disabled, true);
  assert.doesNotMatch(form.status.className, /\bsuccess\b/);
  assertPreserved(form, h);
  resolveResponse({ ok: true, json: async () => ({ reference, emailStatus: 'sent' }) });
  await pending;
  assertSent(h.app.innerHTML);
});

test('Contact HTTP rejection, network failure and invalid response JSON show errors and preserve the form', async () => {
  for (const failure of ['http', 'network', 'json']) {
    const form = makeForm();
    const message = `Synthetic Contact ${failure} rejection.`;
    const h = harness(form, async () => {
      assert.equal(form.submit.disabled, true);
      if (failure === 'network') throw new Error(message);
      if (failure === 'json') return { ok: true, json: async () => { throw new Error(message); } };
      // Even an HTTP rejection carrying a reference cannot produce confirmation.
      return { ok: false, status: 422, json: async () => ({ error: message, reference, emailStatus: 'sent' }) };
    });
    await bindSubmit(form, h)();
    assert.equal(h.calls.length, 1);
    assert.equal(form.submit.disabled, false, 'Re-enable Contact submission for retry after rejection.');
    assert.match(form.status.className, /\berror\b/);
    assert.equal(form.status.textContent, message);
    assertPreserved(form, h);
  }
});

test('Contact response.ok without a nonempty saved reference cannot produce a recorded success', async () => {
  for (const ref of [undefined, null, '', '   ']) {
    const form = makeForm();
    const h = harness(form, async () => ({
      ok: true, json: async () => ({ ...(ref === undefined ? {} : { reference: ref }), emailStatus: 'sent' })
    }));
    await bindSubmit(form, h)();
    assert.equal(h.calls.length, 1);
    assert.equal(form.submit.disabled, false);
    assert.match(form.status.className, /\berror\b/);
    assert.ok(form.status.textContent.trim(), 'Explain that the Contact record was not confirmed.');
    assertPreserved(form, h);
  }
});

test('Contact network retry keeps one UUID and never reads or changes legacy browser-local records', async () => {
  const form = makeForm();
  let attempts = 0;
  const h = harness(form, async () => {
    assert.equal(form.submit.disabled, true);
    if (++attempts === 1) throw new Error('Synthetic dropped Contact response.');
    return { ok: true, json: async () => ({ reference, emailStatus: 'sent' }) };
  });
  const legacy = JSON.stringify([{ ref: 'LEGACY-CONTACT-ONLY', name: 'Old synthetic Contact', type: 'contact' }]);
  h.storage.set('gimsEnquiries', legacy);
  const submit = bindSubmit(form, h);
  await submit();
  assertPreserved(form, h);
  assert.equal(form.submit.disabled, false);
  const id = form.dataset.submissionId;
  assert.ok(id, 'Assign the id before a request can fail.');
  await submit();
  assert.equal(h.calls.length, 2);
  assert.equal(h.uuidCalls(), 1, 'Retry must reuse the original UUID.');
  assert.equal(form.dataset.submissionId, id);
  for (const [url, options] of h.calls) {
    assert.equal(url, '/api/contact/enquiries');
    assert.equal(options.body.get('submissionId'), id);
    assert.doesNotMatch(JSON.stringify([...options.body.entries()]), /LEGACY-CONTACT-ONLY|Old synthetic Contact/);
  }
  assert.equal(h.storage.get('gimsEnquiries'), legacy);
  assert.equal(h.storage.size, 1);
  assertNoLocalAccess(h);
  assertSent(h.app.innerHTML);
});

test('Contact preserves a pre-existing form submission UUID without generating a replacement', async () => {
  const form = makeForm();
  const id = '11111111-1111-4111-8111-111111111111';
  form.dataset.submissionId = id;
  const h = harness(form, async () => ({ ok: true, json: async () => ({ reference, emailStatus: 'pending' }) }));
  await bindSubmit(form, h)();
  assert.equal(h.uuidCalls(), 0, 'Use form.dataset.submissionId ||= crypto.randomUUID().');
  assert.equal(form.dataset.submissionId, id);
  assert.equal(h.calls[0][1].body.get('submissionId'), id);
  assertUnconfirmed(h.app.innerHTML);
  assertNoLocalAccess(h);
});
