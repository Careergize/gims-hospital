import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { departments } from '../shared/departments.mjs';
import { pageMetadata, renderHead } from '../shared/seo.mjs';

/**
 * Synthetic notification regression checks against actual source functions.
 * No live API, SMTP, database or patient-record access is performed.
 */
const sourcePath = fileURLToPath(new URL('../src/main.js', import.meta.url));
const rawSource = readFileSync(sourcePath, 'utf8');
const startup = /\/\/ Browser-only startup:[\s\S]*$/;
assert.match(rawSource, startup, 'Adjust only the harness bootstrap matcher if source startup changes.');
const mainSource = rawSource.replace(/^import[^\n]*\n/gm, '').replace(/^export[^\n]*\n/gm, '').replace(startup, '');

class SyntheticFormData {
  constructor(form) { this.data = new Map(Object.entries(form?.values || {})); }
  entries() { return this.data.entries(); }
  get(key) { return this.data.get(key) ?? null; }
  set(key, value) { this.data.set(key, value); }
}
class SyntheticFile {
  constructor(name, size = 1) { this.name = name; this.size = size; }
}

function makeForm(type, values) {
  const callbacks = {};
  const status = { textContent: '', className: '', focus() {} };
  const submit = { disabled: false };
  return {
    id: 'enquiry-form', dataset: { type }, values, callbacks, status, submit,
    addEventListener(event, callback) { callbacks[event] = callback; },
    querySelector(selector) {
      return selector === '.form-status' ? status :
        selector === 'button[type="submit"]' ? submit : null;
    }
  };
}

function harness(form = null, fetchImpl = null) {
  const app = { innerHTML: '' }, storage = new Map(), calls = [];
  const storageReads = [];
  let uuidCalls = 0;
  const selectors = { '#app': app, ...(form ? { '#enquiry-form': form } : {}) };
  const document = {
    querySelector: selector => selectors[selector] || null,
    querySelectorAll: () => [],
    body: { classList: { toggle() {} } }
  };
  const context = vm.createContext({
    document,
    window: {
      location: { hash: `#/enquiry/${form?.dataset.type || 'labs'}` },
      scrollTo() {}, matchMedia: () => ({ matches: true }), addEventListener() {}
    },
    localStorage: {
      getItem: key => { storageReads.push(key); return storage.get(key) ?? null; },
      setItem: (key, value) => storage.set(key, value)
    },
    departments, pageMetadata, renderHead,
    FormData: SyntheticFormData, File: SyntheticFile, Element: class {},
    Headers, AbortController, URLSearchParams, Intl, console,
    crypto: { randomUUID: () => `00000000-0000-4000-8000-${String(++uuidCalls).padStart(12, '0')}` },
    // This is the only fetch visible to application code. It never performs I/O.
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
  vm.runInContext(`${mainSource}\nglobalThis.qa = { confirmation, bindEvents };`, context, {
    filename: sourcePath, timeout: 2000
  });
  return { qa: context.qa, app, storage, storageReads, calls };
}

const synthetic = Object.freeze({
  name: 'Synthetic QA', email: 'notification-qa@example.invalid',
  mobile: '000 000 000', whatsapp: '000 000 000', dob: '1990-01-01',
  service: 'Synthetic service', preferredDate: '2027-01-01',
  timeSlot: 'Morning', referralSource: 'Self-referred', details: 'Synthetic only'
});
const reference = 'GIMS-DX-2026-QA000001'; // Not the user-submitted live reference.
const diagnosticTypes = ['labs', 'scan', 'doctor'];

function decodeEntities(value) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, key) => {
    if (key[0] === '#') {
      return String.fromCodePoint(key[1].toLowerCase() === 'x' ?
        parseInt(key.slice(2), 16) : parseInt(key.slice(1), 10));
    }
    return named[key.toLowerCase()] ?? entity;
  });
}
function confirmationHtml(html) {
  // Header/footer contain generic 'patient desk' navigation. Inspect only main.
  const match = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
  assert.ok(match, 'A confirmation main must render.');
  return match[0];
}
function visibleText(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}
function assertRecorded(html, ref = reference) {
  const text = visibleText(confirmationHtml(html));
  assert.ok(text.includes(ref), 'Keep the exact server-recorded reference visible.');
  assert.match(text, /\b(recorded|saved|stored)\b/i, 'Separate recorded enquiry from notification delivery.');
  return text;
}
function assertContactPath(html) {
  assert.match(confirmationHtml(html), /href\s*=\s*["'](?:https:\/\/wa\.me\/231770333111(?:\?[^"']*)?|tel:\+231(?:880148888|770333111)|#\/contact)["']/i,
    'Offer a real WhatsApp, telephone or contact-page fallback; a home link is insufficient.');
}
function assertNoInboxClaim(text) {
  // Ignore explicitly qualified/negative clauses, but catch positive inbox claims.
  const clauses = text.split(/[.!?;]|\bbut\b|\bhowever\b/i);
  for (const clause of clauses) {
    if (/\b(not|never|cannot|can't|unconfirmed|unverified|uncertain)\b|no\s+guarantee/i.test(clause)) continue;
    assert.doesNotMatch(clause, /(?:\b(?:delivered|received|reached|arrived)\b.{0,60}\binbox\b|\binbox\b.{0,60}\b(?:delivered|received|confirmed)\b)/i,
      'Provider acceptance must not be presented as confirmed inbox delivery.');
    assert.doesNotMatch(clause, /\b(?:email|notification)\b.{0,50}\b(?:successfully\s+)?delivered\b|\b(?:delivery|receipt)\b.{0,30}\bconfirmed\b/i,
      'Do not convert a sent status into an unqualified delivery/receipt claim.');
  }
}
function assertUnconfirmed(html, ref = reference) {
  const text = assertRecorded(html, ref);
  assert.match(text, /(?:\b(?:email|notification)\b.{0,100}\b(?:unconfirmed|uncertain|unknown|pending|sending|failed|unavailable|not\s+(?:yet\s+)?(?:confirmed|sent)|cannot\s+(?:be\s+)?confirm|could\s+not\s+(?:be\s+)?(?:confirmed|sent))\b|\b(?:unconfirmed|uncertain|unknown|pending|failed)\b.{0,60}\b(?:email|notification)\b)/i,
    'Explicitly disclose that the hospital email notification is unconfirmed.');
  assertContactPath(html);
  assertNoInboxClaim(text);
  assert.doesNotMatch(text, /\b(?:your\s+)?(?:request|enquiry)\b.{0,35}\b(?:is\s+with|has\s+reached|was\s+received\s+by|has\s+been\s+sent\s+to)\b.{0,50}\b(?:patient\s+desk|hospital|GIMS)\b/i,
    'An unconfirmed notification must not claim the hospital or patient desk has received the request.');
  assert.doesNotMatch(text, /\b(?:we|our\s+(?:team|patient\s+desk)|(?:the\s+)?(?:GIMS\s+)?(?:hospital|patient\s+desk|team))\b.{0,25}\bwill\b.{0,60}\b(?:follow\s*up|contact|respond|reply|be\s+in\s+touch)\b/i,
    'Do not promise hospital follow-up while notification is unconfirmed.');
  assert.doesNotMatch(text, /\b(?:email|notification)\b\s+(?:(?:was|is|has\s+been)\s+)?(?:successfully\s+)?(?:sent|accepted)\b|\b(?:provider|mail\s+service)\b\s+(?:has\s+)?accepted\b/i,
    'A non-sent status must not be described as sent/provider-accepted.');
  return text;
}
function assertSent(html) {
  const text = assertRecorded(html);
  assert.match(text, /\b(?:email|notification)\b.{0,70}\b(?:sent|accepted)\b|\b(?:provider|mail\s+service)\b.{0,50}\baccepted\b/i,
    'A sent status should disclose email notification sent/provider acceptance.');
  assertNoInboxClaim(text);
  assertContactPath(html);
  return text;
}
async function submit(form, h) {
  h.qa.bindEvents();
  assert.equal(typeof form.callbacks.submit, 'function', 'Bind the real enquiry submit hook.');
  await form.callbacks.submit({ preventDefault() {} });
}

// Eight top-level cases; loops are deterministic synthetic status coverage.
test('sent Labs and Scan confirmations report acceptance, not inbox delivery', () => {
  const h = harness();
  for (const type of diagnosticTypes) {
    assertSent(h.qa.confirmation(reference, { ...synthetic, type }, { emailStatus: 'sent' }));
  }
  assert.equal(h.calls.length, 0);
});

test('failed and uncertain Labs and Scan confirmations preserve reference without receipt/follow-up promises', () => {
  const h = harness();
  for (const type of diagnosticTypes) for (const emailStatus of ['failed', 'uncertain']) {
    assertUnconfirmed(h.qa.confirmation(reference, { ...synthetic, type }, { emailStatus }));
  }
});

test('pending, sending, unknown and unrecognized diagnostic statuses fail closed', () => {
  const h = harness();
  for (const type of diagnosticTypes) for (const emailStatus of ['pending', 'sending', 'unknown', 'future-status']) {
    assertUnconfirmed(h.qa.confirmation(reference, { ...synthetic, type }, { emailStatus }));
  }
});

test('missing diagnostic emailStatus never defaults to a receipt claim', () => {
  const h = harness();
  for (const type of diagnosticTypes) {
    // Labs/Scan always pass the third object, even when the server omits status.
    // Omission of that entire optional object may select the legacy doctor UI.
    for (const notification of [{}, { emailStatus: undefined }, { emailStatus: null }, { emailStatus: '' }]) {
      assertUnconfirmed(h.qa.confirmation(reference, { ...synthetic, type }, notification));
    }
  }
});

test('actual Labs and Scan submit hooks carry server emailStatus into the rendered confirmation', async () => {
  for (const type of diagnosticTypes) {
    for (const emailStatus of ['sent', 'failed', 'uncertain', 'pending', 'sending', 'unknown', undefined]) {
      const form = makeForm(type, { ...synthetic });
      const result = { reference, ...(emailStatus === undefined ? {} : { emailStatus }) };
      const h = harness(form, async () => {
        assert.equal(form.submit.disabled, true, 'Disable duplicate submission while waiting.');
        return { ok: true, json: async () => result };
      });
      await submit(form, h);
      assert.equal(h.calls.length, 1);
      const [url, options] = h.calls[0];
      assert.equal(url, type === 'doctor' ? '/api/enquiries' : '/api/diagnostics/enquiries');
      assert.equal(options.method, 'POST');
      assert.equal(options.body.get('type'), type);
      assert.equal(options.headers['X-GIMS-Request'], '1');
      assert.equal(options.credentials, 'same-origin');
      assert.equal(h.storage.size, 0, 'New enquiries must not fall back to browser-local storage.');
      assert.equal(h.storageReads.length, 0, 'New submissions must not read old browser-local entries.');
      if (emailStatus === 'sent') assertSent(h.app.innerHTML);
      else assertUnconfirmed(h.app.innerHTML);
      const main = confirmationHtml(h.app.innerHTML);
      const whatsapp = main.match(/href=["'](https:\/\/wa\.me\/231770333111\?[^"']*)["']/i);
      if (whatsapp) {
        const url = new URL(decodeEntities(whatsapp[1]));
        assert.ok(url.searchParams.get('text')?.includes(reference), 'Prefilled WhatsApp message retains the server reference.');
      }
    }
  }
});

test('actual confirmation HTML escapes supplied names for Labs, Scan and the retained doctor renderer', () => {
  const h = harness();
  const name = '<img/src=x/onerror=alert(1)>&"\'QA'; // Synthetic string, never browser-executed.
  for (const type of ['labs', 'scan', 'doctor']) {
    const data = { ...synthetic, name, ...(type === 'doctor' ? {} : { type }) };
    const html = confirmationHtml(h.qa.confirmation(reference, data,
      type === 'doctor' ? undefined : { emailStatus: 'failed' }));
    assert.doesNotMatch(html, /<img\/src=x\/onerror=alert\(1\)>/i, 'Do not interpolate an executable name as raw markup.');
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    assert.ok(heading, 'Retain the thank-you heading.');
    assert.doesNotMatch(heading[1], /<\s*(?:img|script|svg|iframe)\b/i);
    assert.ok(visibleText(heading[1]).includes(name), 'Escaping must preserve the supplied first name as visible text, not silently erase it.');
  }
});

test('actual diagnostic submit server errors and fetch failures re-enable submission and keep the form', async () => {
  for (const type of diagnosticTypes) for (const failure of ['http', 'network']) {
    const form = makeForm(type, { ...synthetic });
    const message = failure === 'http' ? 'Synthetic server unavailable; please try again.' : 'Synthetic offline failure.';
    const h = harness(form, async () => {
      assert.equal(form.submit.disabled, true);
      if (failure === 'network') throw new Error(message);
      return { ok: false, json: async () => ({ error: message }) };
    });
    await submit(form, h);
    assert.equal(h.calls.length, 1);
    assert.equal(form.submit.disabled, false, 'Allow retry after an unsuccessful request.');
    assert.match(form.status.className, /\berror\b/);
    assert.equal(form.status.textContent, message);
    assert.equal(h.app.innerHTML, '', 'A failed HTTP/network request must not render a recorded confirmation.');
    assert.equal(h.storage.size, 0);
  }
});

test('Doctor network retry preserves submission ID and leaves legacy browser records untouched', async () => {
  const form = makeForm('doctor', { ...synthetic, service: 'Pediatrics' });
  let attempts = 0;
  const h = harness(form, async () => {
    if (++attempts === 1) throw new Error('Synthetic dropped response');
    return { ok: true, json: async () => ({ reference, emailStatus: 'sent' }) };
  });
  const legacy = JSON.stringify([{ ref: 'LEGACY-ONLY', name: 'Old synthetic entry', type: 'doctor' }]);
  h.storage.set('gimsEnquiries', legacy);
  await submit(form, h);
  assert.equal(form.submit.disabled, false);
  await form.callbacks.submit({ preventDefault() {} });
  assert.equal(h.calls.length, 2);
  assert.equal(h.calls[0][1].body.get('submissionId'), h.calls[1][1].body.get('submissionId'));
  assert.equal(h.calls[1][0], '/api/enquiries');
  assert.equal(h.storage.get('gimsEnquiries'), legacy);
  assert.deepEqual(h.storageReads, []);
  for (const [, options] of h.calls) assert.doesNotMatch(JSON.stringify([...options.body.entries()]), /LEGACY-ONLY|Old synthetic entry/);
  assertSent(h.app.innerHTML);
});
