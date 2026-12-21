import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { departments } from '../shared/departments.mjs';
import { CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL, contactServices } from '../shared/contact.mjs';
import { approvedInsuranceProviders } from '../shared/insurance.mjs';
import { insuranceDeskPage } from '../src/insurance.js';
import { pageMetadata, renderHead } from '../shared/seo.mjs';

/** Offline integration contracts: actual renderers/data, no browser, network, DB, SMTP or records. */
const approved = ['Cigna Global', 'Omega', 'Activa', 'Medicare', 'ICA', 'AXA', 'Henner', 'NICOL'];
const sourcePath = fileURLToPath(new URL('../src/main.js', import.meta.url));
const rawSource = readFileSync(sourcePath, 'utf8');
const insuranceSource = readFileSync(new URL('../src/insurance.js', import.meta.url), 'utf8');
const startup = /\/\/ Browser-only startup:[\s\S]*$/;
assert.match(rawSource, startup, 'Update only the offline bootstrap boundary if application startup changes.');
const mainSource = rawSource.replace(/^import[^\n]*\n/gm, '').replace(/^export[^\n]*\n/gm, '').replace(startup, '');
const decode = text => text.replace(/&(?:amp|lt|gt|quot|apos|nbsp);|&#(?:\d+|x[\da-f]+);/gi, entity => {
  const named = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&nbsp;': ' ' };
  if (entity.startsWith('&#')) return String.fromCodePoint(entity[2].toLowerCase() === 'x' ? parseInt(entity.slice(3), 16) : parseInt(entity.slice(2), 10));
  return named[entity.toLowerCase()];
});
const visibleText = html => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// This balanced DOM/event adapter supports only local markup and selectors. It neither
// fetches assets nor executes scripts, follows links, submits forms, or mocks page functions.
function splitOutside(text, separator) {
  const parts = []; let start = 0, depth = 0, quote = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quote) { if (char === quote) quote = ''; continue; }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === '[' || char === '(') depth++;
    else if (char === ']' || char === ')') depth--;
    else if (!depth && char === separator) { parts.push(text.slice(start, i)); start = i + 1; }
  }
  parts.push(text.slice(start)); return parts;
}
function matches(node, selector) {
  selector = selector.trim();
  const children = splitOutside(selector, '>');
  if (children.length > 1) return matches(node, children.pop()) && Boolean(node.parent && matches(node.parent, children.join('>')));
  const descendants = splitOutside(selector, ' ').filter(Boolean);
  if (descendants.length > 1) {
    if (!matches(node, descendants.pop())) return false;
    for (let parent = node.parent; parent; parent = parent.parent) if (matches(parent, descendants.join(' '))) return true;
    return false;
  }
  const bare = selector.replace(/\[[^\]]*\]/g, '');
  const tag = bare.match(/^[a-z][\w-]*/i)?.[0];
  if (tag && node.tagName !== tag.toLowerCase()) return false;
  for (const [, name] of bare.matchAll(/\.([\w-]+)/g)) if (!node.classList.contains(name)) return false;
  const id = bare.match(/#([\w-]+)/)?.[1];
  if (id && node.getAttribute('id') !== id) return false;
  for (const [, name, double, single, value] of selector.matchAll(/\[([\w-]+)(?:="([^"]*)"|='([^']*)'|=([^\]]+))?\]/g)) {
    if (!node.hasAttribute(name)) return false;
    const expected = double ?? single ?? value;
    if (expected !== undefined && node.getAttribute(name) !== expected) return false;
  }
  return true;
}
class MarkupNode {
  constructor(tagName, attrs = {}) {
    this.tagName = tagName; this.attrs = attrs; this.children = []; this.parent = null;
    this.listeners = new Map(); this.html = ''; this.start = 0; this.end = 0; this.contentStart = 0; this.contentEnd = 0;
    const values = () => new Set((this.attrs.class || '').split(/\s+/).filter(Boolean));
    const save = set => { this.attrs.class = [...set].join(' '); };
    this.classList = {
      contains: name => values().has(name),
      add: (...names) => { const set = values(); names.forEach(name => set.add(name)); save(set); },
      remove: (...names) => { const set = values(); names.forEach(name => set.delete(name)); save(set); },
      toggle: (name, force) => { const set = values(), enabled = force ?? !set.has(name); enabled ? set.add(name) : set.delete(name); save(set); return enabled; }
    };
  }
  getAttribute(name) { return this.attrs[name] ?? null; }
  hasAttribute(name) { return Object.hasOwn(this.attrs, name); }
  setAttribute(name, value) { this.attrs[name] = String(value); }
  get dataset() { return Object.fromEntries(Object.entries(this.attrs).filter(([name]) => name.startsWith('data-')).map(([name, value]) => [name.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), value])); }
  get innerHTML() { return this.html.slice(this.contentStart, this.contentEnd); }
  set innerHTML(html) {
    const parsed = parseMarkup(String(html));
    this.html = String(html); this.contentStart = 0; this.contentEnd = this.html.length;
    this.children = parsed.children; this.children.forEach(child => { child.parent = this; });
  }
  get textContent() { return visibleText(this.innerHTML); }
  appendChild(node) { node.parent = this; this.children.push(node); return node; }
  querySelectorAll(selector) {
    const selectors = splitOutside(selector, ','), result = [];
    const visit = node => { for (const child of node.children) { if (selectors.some(part => matches(child, part))) result.push(child); visit(child); } };
    visit(this); return result;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; }
  addEventListener(event, callback) { const list = this.listeners.get(event) || []; list.push(callback); this.listeners.set(event, list); }
  click() { for (const callback of this.listeners.get('click') || []) callback({ target: this, preventDefault() {} }); }
}
function parseMarkup(html) {
  assert.equal(typeof html, 'string', 'The actual page renderer must return markup.');
  const root = new MarkupNode('root'); root.html = html; root.contentEnd = html.length;
  const stack = [root], voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const token of html.matchAll(/<!--[\s\S]*?-->|<\/?[a-z][\w:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi)) {
    const markup = token[0]; if (markup.startsWith('<!--')) continue;
    const tag = markup.match(/^<\/?([\w:-]+)/)[1].toLowerCase();
    if (markup.startsWith('</')) {
      assert.ok(stack.length > 1, `Unexpected closing ${tag}.`);
      const node = stack.pop(); assert.equal(node.tagName, tag, 'Actual generated markup must remain balanced.');
      node.contentEnd = token.index; node.end = token.index + markup.length; continue;
    }
    const attrs = {}, attrSource = markup.slice(markup.indexOf(tag) + tag.length).replace(/\/?\s*>$/, '');
    for (const [, name, double, single, bare] of attrSource.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) attrs[name.toLowerCase()] = decode(double ?? single ?? bare ?? '');
    const node = new MarkupNode(tag, attrs); node.html = html; node.start = token.index;
    node.contentStart = token.index + markup.length; node.contentEnd = node.contentStart; node.end = node.contentStart;
    stack.at(-1).appendChild(node);
    if (!voidTags.has(tag) && !markup.endsWith('/>')) stack.push(node);
  }
  assert.equal(stack.length, 1, 'Actual generated markup must close every non-void element.'); return root;
}
function one(root, selector) {
  const nodes = root.querySelectorAll(selector); assert.equal(nodes.length, 1, `Expected exactly one ${selector}.`); return nodes[0];
}
const desk = () => parseMarkup(insuranceDeskPage());
function exposed(node) {
  for (; node; node = node.parent) {
    assert.notEqual(node.getAttribute('aria-hidden'), 'true'); assert.equal(node.hasAttribute('hidden'), false);
    assert.doesNotMatch(node.getAttribute('style') || '', /display\s*:\s*none|visibility\s*:\s*(?:hidden|collapse)/i);
  }
}
function harness({ reducedMotion = false } = {}) {
  const app = new MarkupNode('div', { id: 'app' }), body = new MarkupNode('body'), observers = [], attempted = [], scrollCalls = [];
  const forbidden = name => (...args) => { attempted.push({ name, args }); throw new Error(`${name} is forbidden in offline Insurance Desk tests.`); };
  class Observer {
    constructor(callback, options) { this.callback = callback; this.options = options; this.observed = []; this.disconnects = 0; observers.push(this); }
    observe(node) { this.observed.push(node); }
    unobserve() {}
    disconnect() { this.disconnects++; }
  }
  const window = { location: { hash: '#/insurance' }, scrollTo: (...args) => { scrollCalls.push(args); }, addEventListener() {},
    matchMedia: () => ({ matches: reducedMotion }), IntersectionObserver: Observer,
    alert: forbidden('alert'), requestAnimationFrame: forbidden('requestAnimationFrame'), setInterval: forbidden('setInterval'), setTimeout: forbidden('setTimeout') };
  const document = { title: '', body, querySelector: selector => selector === '#app' ? app : app.querySelector(selector), querySelectorAll: selector => app.querySelectorAll(selector) };
  const context = vm.createContext({
    document,
    window, IntersectionObserver: Observer, departments, CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL, contactServices,
    approvedInsuranceProviders, insuranceDeskPage, pageMetadata, renderHead,
    fetch: forbidden('fetch'), XMLHttpRequest: forbidden('XMLHttpRequest'), WebSocket: forbidden('WebSocket'),
    localStorage: { getItem: forbidden('records read'), setItem: forbidden('records write') },
    setTimeout: forbidden('setTimeout'), setInterval: forbidden('setInterval'), requestAnimationFrame: forbidden('requestAnimationFrame'),
    FormData: forbidden('FormData'), URLSearchParams, Headers, AbortController, Intl, console
  });
  vm.runInContext(`${mainSource}\nglobalThis.qa = { render, home, about, contact, header, footer, careChoice };`, context, { filename: sourcePath, timeout: 2000 });
  return { qa: context.qa, app, body, document, window, observers, attempted, scrollCalls };
}
const cardName = card => {
  const headings = card.querySelectorAll('h2, h3, h4');
  assert.equal(headings.length, 1, 'Each provider has one readable semantic name heading.');
  exposed(card); exposed(headings[0]); return headings[0].textContent;
};

const selectors = rule => rule.selectors.map(selector => selector.replace(/\s+/g, ' ').trim());
const clean = value => value?.replace(/\s*!important\s*$/i, '').trim();
const property = (rule, name) => clean(rule.nodes.filter(node => node.type === 'decl' && node.prop === name).at(-1)?.value);
const inMedia = (rule, pattern) => { for (let parent = rule.parent; parent; parent = parent.parent) if (parent.type === 'atrule' && parent.name === 'media' && pattern.test(parent.params)) return true; return false; };
const reduced = rule => inMedia(rule, /prefers-reduced-motion\s*:\s*reduce/i);
function stylesheet() {
  const text = readFileSync(new URL('../src/insurance.css', import.meta.url), 'utf8'), css = postcss.parse(text), rules = [];
  css.walkRules(rule => { if (rule.parent.type !== 'atrule' || !/keyframes$/i.test(rule.parent.name)) rules.push(rule); });
  return { text, css, rules };
}
function styleFor(node, rules, { width = 1200, reducedMotion = false, interactive = false } = {}) {
  const result = {}, priorities = {};
  for (const rule of rules) {
    let active = true;
    for (let parent = rule.parent; parent; parent = parent.parent) if (parent.type === 'atrule') {
      if (parent.name !== 'media') { active = false; break; }
      if (/prefers-reduced-motion\s*:\s*reduce/i.test(parent.params) && !reducedMotion) active = false;
      const max = parent.params.match(/max-width\s*:\s*(\d+)px/i), min = parent.params.match(/min-width\s*:\s*(\d+)px/i);
      if (max && width > Number(max[1])) active = false;
      if (min && width < Number(min[1])) active = false;
    }
    if (!active) continue;
    const matching = selectors(rule).filter(selector => {
      if (/::|:(?:before|after)\b/.test(selector)) return false;
      if (!interactive && /:(?:hover|focus(?:-within|-visible)?)\b/.test(selector)) return false;
      const simple = selector.replace(/:(?:hover|focus(?:-within|-visible)?)/g, '');
      if (/[:+~]/.test(simple.replace(/\[[^\]]*\]/g, ''))) return false;
      return matches(node, simple);
    });
    if (!matching.length) continue;
    const specificity = Math.max(...matching.map(selector => (selector.match(/#/g) || []).length * 100 + (selector.match(/\.|\[|:(?!:)/g) || []).length * 10 + (selector.match(/(?:^|[ >])[a-z][\w-]*/gi) || []).length));
    for (const declaration of rule.nodes.filter(node => node.type === 'decl')) {
      const priority = specificity + (declaration.important ? 10000 : 0);
      if (priority >= (priorities[declaration.prop] ?? -1)) { result[declaration.prop] = clean(declaration.value); priorities[declaration.prop] = priority; }
    }
  }
  return result;
}
const singleColumn = value => /^(?:1fr|minmax\(\s*0\s*,\s*1fr\s*\)|repeat\(\s*1\s*,\s*(?:1fr|minmax\(\s*0\s*,\s*1fr\s*\))\s*\))$/.test(value || '');

// Approved names are user-supplied fixtures; all page HTML and router behavior is actual application code.
test('the shared registry is frozen and contains exactly the eight approved names in order', () => {
  assert.ok(Array.isArray(approvedInsuranceProviders)); assert.ok(Object.isFrozen(approvedInsuranceProviders));
  assert.deepEqual(approvedInsuranceProviders, approved); assert.equal(new Set(approvedInsuranceProviders).size, 8);
  assert.throws(() => approvedInsuranceProviders.push('Unapproved fixture'), TypeError);
  assert.throws(() => { approvedInsuranceProviders[0] = 'Unapproved fixture'; }, TypeError);
  assert.deepEqual(approvedInsuranceProviders, approved);
});

test('the real page and homepage import/use the shared registry instead of maintaining duplicate lists', () => {
  assert.match(insuranceSource, /import\s*\{[^}]*\bapprovedInsuranceProviders\b[^}]*\}\s*from\s*['"]\.\.\/shared\/insurance\.mjs['"]/);
  assert.match(rawSource, /import\s*\{[^}]*\binsuranceDeskPage\b[^}]*\}\s*from\s*['"]\.\/insurance\.js['"]/);
  assert.match(rawSource, /import\s*\{[^}]*\bapprovedInsuranceProviders\b[^}]*\}\s*from\s*['"](?:\.\.\/shared\/insurance\.mjs|\.\/insurance\.js)['"]/);
  assert.match(rawSource, /approvedInsuranceProviders\.map\s*\(/);
  assert.match(insuranceSource, /approvedInsuranceProviders\.map\s*\(/);
  for (const name of approved) {
    assert.ok(!rawSource.includes(`'${name}'`) && !rawSource.includes(`"${name}"`), `Do not duplicate ${name} in main.js.`);
    assert.ok(!insuranceSource.includes(`'${name}'`) && !insuranceSource.includes(`"${name}"`), `Do not duplicate ${name} in the page module.`);
  }
});

test('actual page markup has a single Insurance Desk main/h1 and the approved-provider section heading', () => {
  const root = desk(), main = one(root, 'main.insurance-page'); assert.equal(root.querySelectorAll('main').length, 1);
  const heading = one(main, 'h1'); assert.equal(heading.textContent, 'Insurance Desk'); exposed(heading);
  assert.equal(main.querySelectorAll('h2').filter(node => node.textContent === 'Approved medical insurance providers').length, 1);
  assert.equal(root.querySelectorAll('header.site-header, footer.site-footer').length, 0, 'The page renderer must not duplicate shared shell markup.');
});

test('actual provider cards have exactly the approved names, without extra providers or classifications', () => {
  const root = desk(), cards = root.querySelectorAll('.insurance-provider'); assert.equal(cards.length, 8);
  assert.deepEqual(cards.map(cardName), approved);
  for (const card of cards) {
    assert.equal(card.querySelectorAll('img, picture, source, svg, canvas, object, iframe').length, 0, 'Use readable names, not invented official insurer logos.');
    assert.doesNotMatch(card.textContent, /\b(?:local|international|global provider|government|private insurer|premium|platinum|gold|tier|cashless|direct[- ]billing|approved services?)\b/i, 'Do not invent provider classifications, tiers or per-provider services.');
    assert.equal(card.querySelectorAll('a, button').length, 0, 'Provider cards are not fabricated insurer portals.');
    const additionalText = card.textContent.replace(cardName(card), '').replace(/[✓✔]/g, '').trim();
    assert.match(additionalText, /^(?:Approved provider)?$/, 'Cards contain only the approved name and optional neutral approved-provider status; no extra names or services.');
  }
});

test('provider names and all meaningful page content remain accessible with unique valid IDs', () => {
  const root = desk(), ids = root.querySelectorAll('[id]').map(node => node.getAttribute('id'));
  assert.equal(new Set(ids).size, ids.length); assert.ok(ids.every(Boolean));
  for (const node of root.querySelectorAll('h1, h2, h3, p, li, a')) exposed(node);
  for (const node of root.querySelectorAll('[aria-labelledby], [aria-describedby]')) {
    for (const attr of ['aria-labelledby', 'aria-describedby']) for (const id of (node.getAttribute(attr) || '').split(/\s+/).filter(Boolean)) one(root, `#${id}`);
  }
  for (const link of root.querySelectorAll('a')) assert.ok(link.textContent || link.getAttribute('aria-label'), 'Each action has an accessible name.');
  assert.equal(root.querySelectorAll('[role="button"]').length, 0, 'Use native anchors for contact navigation.');
});

test('professional guidance verifies individual policy/services and makes authorisation/payment conditional', () => {
  const text = desk().textContent;
  assert.match(text, /(?:verify|confirm|check)[^.]*polic(?:y|ies)|polic(?:y|ies)[^.]*(?:verify|confirm|check)/i);
  assert.match(text, /(?:specific|individual|your)[^.]*polic(?:y|ies)/i);
  assert.match(text, /services?|treatment/i);
  assert.match(text, /pre[-\s]?authori[sz]ation/i); assert.match(text, /payment|billing/i);
  assert.match(text, /depend(?:s|ent)?|subject to|vary|varies/i); assert.match(text, /provider|insurer/i);
  assert.match(text, /cashless/i); assert.match(text, /(?:insurer|insurance|provider) approval/i);
  assert.match(text, /(?:not|no|cannot|doesn.t)[^.]*guarantee|guarantee[^.]*(?:not|no)/i, 'No guaranteed cashless coverage or insurer approval.');
  for (const sentence of text.split(/[.!?]/)) {
    if (/\b(?:guaranteed|automatic|unlimited)\b[^;]*(?:cover(?:age)?|approval|cashless|payment)/i.test(sentence)) assert.match(sentence, /\b(?:no|not|never|cannot|doesn.t)\b/i, 'Never promise guaranteed benefits.');
  }
  assert.doesNotMatch(text, /\b(?:all policies accepted|all services covered|fully covered|no out[- ]of[- ]pocket|instant approval|100% cover(?:age)?|claims? processing|claims? settlement)\b/i);
});

test('what-to-bring guidance includes member card, identity, and applicable referral/authorisation', () => {
  const root = desk(), heading = root.querySelectorAll('h2, h3').find(node => /^(?:what to bring|bring (?:with|to)|prepare for|before your visit)/i.test(node.textContent));
  assert.ok(heading, 'Provide an easy-to-find preparation heading.');
  let section = heading.parent;
  while (section && section.tagName !== 'section') section = section.parent;
  assert.ok(section, 'Preparation guidance belongs to a semantic section.');
  const text = section.textContent;
  assert.match(text, /(?:insurance|member|membership)[^.]*(?:card)|card[^.]*(?:insurance|member)/i);
  assert.match(text, /identity|identification|photo ID|\bID\b|passport/i);
  assert.match(text, /referral/i); assert.match(text, /authori[sz]ation/i); assert.match(text, /if applicable|where applicable|if required|when required|if (?:you have|needed)/i);
});

test('the desk routes to the existing contact form and names its International Insurance / Billing selection', () => {
  const root = desk(), actions = root.querySelectorAll('a').filter(link => link.getAttribute('href') === '#/contact');
  assert.ok(actions.length > 0); assert.ok(actions.every(link => /contact|enquir|desk|message|insurance/i.test(link.textContent)));
  assert.match(root.textContent, /International Insurance\s*\/\s*Billing/);
  assert.match(root.textContent, /select|choose/i);
  const h = harness(), contactRoot = parseMarkup(h.qa.contact()), form = one(contactRoot, '#contact-form');
  const options = one(form, 'select[name="service"]').querySelectorAll('option').map(node => node.textContent);
  assert.ok(options.includes('International Insurance / Billing'), 'Use the actual existing contact enquiry category.');
  assert.equal(form.querySelectorAll('input[type="file"]').length, 0); assert.deepEqual(h.attempted, []);
});

test('desk contact actions are correct non-sending anchors with no prefilled document transmission', () => {
  const root = desk(), links = root.querySelectorAll('a'), hrefs = links.map(link => link.getAttribute('href'));
  for (const href of ['#/contact', 'tel:+231880148888', 'https://wa.me/231770333111', 'mailto:info@gimshealth.org']) assert.ok(hrefs.includes(href), `Keep ${href}.`);
  const allowed = new Set(['#/', '#/contact', 'tel:+231880148888', 'tel:+231770333111', 'https://wa.me/231770333111', 'mailto:info@gimshealth.org']);
  for (const link of links) {
    assert.ok(allowed.has(link.getAttribute('href')), `No unconfirmed insurer, payment, upload or API action: ${link.getAttribute('href')}`);
    if (link.getAttribute('target') === '_blank') assert.match(link.getAttribute('rel') || '', /\b(?:noopener|noreferrer)\b/);
  }
  assert.equal(root.querySelectorAll('form, input, select, textarea, button, script, iframe, object, embed').length, 0, 'No new live form, sender or embedded service.');
  for (const node of root.querySelectorAll('*')) for (const name of Object.keys(node.attrs)) assert.doesNotMatch(name, /^on/i, 'Static desk markup must not include event senders.');
  assert.doesNotMatch(insuranceSource, /\b(?:fetch|XMLHttpRequest|WebSocket|FormData|sendBeacon|localStorage|sessionStorage|setInterval|requestAnimationFrame)\b|\/api\//, 'The page is rendering and navigation only.');
});

test('users are not invited to transmit insurance or identity documents through public form or WhatsApp', () => {
  const text = desk().textContent;
  for (const sentence of text.split(/[.!?]/)) {
    const transmission = /\b(?:upload(?:ing)?|send(?:ing)?|shar(?:e|ing)|attach(?:ing)?)\b/i.test(sentence);
    const documents = /\b(?:documents?|cards?|identity|identification|passport|records?|polic(?:y|ies))\b/i.test(sentence);
    if (transmission && documents) assert.match(sentence, /\b(?:not|never|avoid|don.t)\b/i, 'No positive request to transmit private documents.');
  }
  assert.equal(desk().querySelectorAll('input[type="file"], [download]').length, 0);
  for (const link of desk().querySelectorAll('a')) {
    if (/^(?:mailto:|https:\/\/wa\.me\/)/.test(link.getAttribute('href') || '')) assert.doesNotMatch(link.getAttribute('href'), /\?/, 'No prefilled private-document transmission through Email or WhatsApp.');
  }
});

test('urgent-care guidance says to call and not wait for a form or WhatsApp reply', () => {
  const root = desk(), emergency = root.querySelectorAll('p, aside, section').filter(node => /emergency|urgent care/i.test(node.textContent) && /call/i.test(node.textContent) && /not wait|don.t wait|never wait/i.test(node.textContent));
  assert.ok(emergency.length > 0, 'Emergency guidance must say call now rather than wait for online replies.');
  assert.ok(emergency.some(node => node.querySelectorAll('a').some(link => link.getAttribute('href') === 'tel:+231880148888' || link.getAttribute('href') === 'tel:+231770333111')), 'Emergency guidance includes a direct call action.');
});

test('actual main router renders the real desk for canonical, trailing-slash and query hashes without side effects', async () => {
  const h = harness();
  for (const hash of ['#/insurance', '#/insurance/', '#/insurance?topic=policy', '#/insurance/?topic=policy']) {
    const beforeScroll = h.scrollCalls.length;
    h.window.location.hash = hash; await h.qa.render();
    const main = one(h.app, 'main.insurance-page'); assert.equal(main.innerHTML, one(desk(), 'main.insurance-page').innerHTML.replaceAll('href="#/', 'href="/'), 'Router uses the actual imported page renderer with clean public links.');
    assert.equal(h.app.querySelectorAll('main, h1').length, 2); assert.deepEqual(main.querySelectorAll('.insurance-provider').map(cardName), approved);
    assert.equal(h.body.classList.contains('home-view'), false); assert.equal(h.app.querySelectorAll('.home-page, .hospital-photo, .home-care-section').length, 0);
    one(h.app, 'header.site-header'); one(h.app, 'footer.site-footer');
    assert.equal(h.document.title, 'Insurance Desk | GIMS Hospital');
    assert.equal(h.scrollCalls.length, beforeScroll + 1, 'Each Insurance Desk entry scrolls to the top once.');
    assert.deepEqual(h.scrollCalls.at(-1), [0, 0]);
  }
  assert.equal(h.observers.length, 0); assert.deepEqual(h.attempted, []);
});

test('leaving Insurance Desk sets the specific destination title without asserting unrelated route scroll behavior', async () => {
  const h = harness();
  for (const [route, title] of [
    ['#/about', 'About GIMS Hospital | Patient-First Care in Monrovia'],
    ['#/contact', 'Contact GIMS Hospital | Congo Town, Monrovia, Liberia']
  ]) {
    h.window.location.hash = '#/insurance'; await h.qa.render(); assert.equal(h.document.title, 'Insurance Desk | GIMS Hospital');
    h.window.location.hash = route; await h.qa.render(); assert.equal(h.document.title, title);
  }
  assert.deepEqual(h.attempted, []);
});

test('actual primary navigation and footer expose Insurance Desk and the route is active', async () => {
  const h = harness(); await h.qa.render();
  const nav = one(h.app, 'nav.main-nav'), link = one(nav, 'a[href="/insurance"]');
  assert.equal(link.textContent, 'Insurance Desk'); assert.ok(link.classList.contains('active'));
  const footerLink = one(one(h.app, 'footer.site-footer'), 'a[href="/insurance"]'); assert.equal(footerLink.textContent, 'Insurance Desk');
  for (const route of ['/', '/about', '/departments', '/diagnostics', '/facility', '/news', '/careers', '/contact']) one(nav, `a[href="${route}"]`);
  one(h.app, '.mobile-menu').click(); assert.ok(nav.classList.contains('open'));
  link.click(); assert.equal(nav.classList.contains('open'), false); assert.deepEqual(h.attempted, []);
});

test('actual homepage uses the same complete shared provider list and links its desk to the dedicated page', () => {
  const h = harness(), root = parseMarkup(h.qa.home()), section = one(root, '.insurance-section');
  const list = one(section, '.insurance-list'); assert.deepEqual(list.querySelectorAll('span').map(node => node.textContent), approvedInsuranceProviders);
  const links = section.querySelectorAll('a'); assert.equal(links.length, 1); assert.equal(links[0].getAttribute('href'), '#/insurance');
  assert.match(links[0].textContent, /insurance desk/i);
  assert.equal(root.querySelectorAll('.insurance-provider, .insurance-page').length, 0, 'The homepage keeps its compact list, not the entire desk page.');
  one(root, 'figure.hospital-photo'); one(root, 'section.home-care-section'); one(root, '#care-choice'); assert.deepEqual(h.attempted, []);
});

test('actual transitions retain homepage tab handlers, observer cleanup, and About-only portrait isolation', async () => {
  const h = harness(); h.window.location.hash = '#/'; await h.qa.render();
  assert.ok(h.body.classList.contains('home-view')); assert.equal(h.observers.length, 1);
  one(h.app, '[data-care-type="labs"]').click(); assert.equal(one(h.app, '#care-choice').innerHTML, h.qa.careChoice('labs'));
  const observer = h.observers[0]; h.window.location.hash = '#/insurance'; await h.qa.render();
  assert.equal(observer.disconnects, 1); assert.equal(h.body.classList.contains('home-view'), false);
  assert.equal(h.app.querySelectorAll('.hospital-photo, .home-care-section, .about-person, [data-portrait-for]').length, 0);
  h.window.location.hash = '#/about'; await h.qa.render();
  const about = one(h.app, 'main.about-page'); assert.equal(about.querySelectorAll('.about-person').length, 2);
  assert.deepEqual(about.querySelectorAll('[data-portrait-for]').map(node => node.getAttribute('data-portrait-for')), ['anuroop', 'brenda']);
  assert.equal(about.querySelectorAll('.insurance-provider, .insurance-page, .hospital-photo, .home-care-section').length, 0);
  assert.equal(about.innerHTML, one(parseMarkup(h.qa.about()), 'main.about-page').innerHTML.replaceAll('href="#/', 'href="/'));
  h.window.location.hash = '#/'; await h.qa.render();
  one(h.app, 'figure.hospital-photo'); one(h.app, '[data-care-type="scan"]').click(); assert.equal(one(h.app, '#care-choice').innerHTML, h.qa.careChoice('scan'));
  assert.equal(h.app.querySelectorAll('.about-person, .insurance-provider, .insurance-page').length, 0); assert.deepEqual(h.attempted, []);
});

test('actual desk and home navigation remains visible and usable with reduced motion', async () => {
  const h = harness({ reducedMotion: true }); await h.qa.render();
  assert.equal(h.observers.length, 0); assert.equal(h.app.querySelectorAll('.reveal-pending').length, 0);
  assert.deepEqual(one(h.app, '.insurance-page').querySelectorAll('.insurance-provider').map(cardName), approved);
  h.window.location.hash = '#/'; await h.qa.render();
  assert.equal(h.observers.length, 0); assert.equal(h.app.querySelectorAll('.reveal-pending').length, 0);
  one(h.app, '[data-care-type="doctor"]').click(); assert.equal(one(h.app, '#care-choice').innerHTML, h.qa.careChoice('doctor'));
  assert.deepEqual(h.attempted, []);
});

test('the public route manifest declares Insurance Desk once and retains existing public routes', () => {
  const manifest = JSON.parse(readFileSync(new URL('../public/manus-routes.json', import.meta.url), 'utf8'));
  assert.ok(Array.isArray(manifest.routes)); const routes = manifest.routes.filter(route => route.path === '/insurance');
  assert.equal(routes.length, 1); assert.match(routes[0].title, /Insurance Desk/i);
  for (const path of ['/', '/about', '/departments', '/diagnostics', '/facility', '/news', '/careers', '/contact', '/enquiry/doctor', '/enquiry/labs', '/enquiry/scan']) assert.equal(manifest.routes.filter(route => route.path === path).length, 1, `Retain ${path}.`);
  assert.equal(manifest.routes.some(route => route.path.endsWith('.php')), false, 'Legacy aliases redirect to clean pages rather than becoming duplicate page entries.');
});

test('insurance CSS is imported once, scoped to the desk, with only narrow responsive navigation exceptions', () => {
  assert.equal([...rawSource.matchAll(/^import\s+['"]\.\/insurance\.css['"];?\s*$/gm)].length, 1);
  const { text, css, rules } = stylesheet(); assert.ok(rules.length > 0);
  for (const rule of rules) for (const selector of selectors(rule)) {
    if (/^\.insurance-page(?=[\s.:>+~#\[]|$)/.test(selector)) continue;
    assert.ok(inMedia(rule, /max-width\s*:\s*\d+px/i), `Only responsive navigation may be unscoped: ${selector}`);
    assert.match(selector, /^(?:\.site-header\s+)?\.(?:nav-wrap|main-nav|nav-actions|mobile-menu)(?=[\s.:>+~#\[]|$)/, `No unrelated route/global styling: ${selector}`);
    assert.doesNotMatch(selector, /\.home-page|\.about-page|\b(?:body|html|main|footer)\b/, 'Navigation adjustments must not restyle page content.');
  }
  css.walkAtRules(rule => assert.ok(!['import', 'font-face'].includes(rule.name.toLowerCase()), 'No new external assets.'));
  assert.doesNotMatch(text.replace(/\/\*[\s\S]*?\*\//g, ''), /url\s*\(|image-set\s*\(/i, 'No invented official-logo CSS imagery.');
  assert.ok(rules.some(rule => selectors(rule).some(selector => /\.insurance-provider(?![\w-])/.test(selector))), 'Style provider cards.');
});

test('the added navigation stylesheet is header-only and uses the existing tablet menu without changing phone rules', async () => {
  assert.equal([...rawSource.matchAll(/^import\s+['"]\.\/navigation\.css['"];?\s*$/gm)].length, 1);
  const css = postcss.parse(readFileSync(new URL('../src/navigation.css', import.meta.url), 'utf8')), navigationRules = [];
  css.walkRules(rule => { navigationRules.push(rule); }); assert.ok(navigationRules.length > 0);
  for (const rule of navigationRules) {
    for (const selector of selectors(rule)) assert.match(selector, /^\.site-header\s+\.(?:nav-wrap|main-nav|nav-actions|mobile-menu)(?=[\s.:>+~#\[]|$)/, 'Navigation adjustment cannot affect content or footer.');
    assert.ok(inMedia(rule, /min-width\s*:\s*(?:761|1121)px/i), 'Leave the existing <=760px phone rules unchanged.');
  }
  css.walkAtRules(rule => assert.ok(!['import', 'font-face'].includes(rule.name.toLowerCase())));
  const base = postcss.parse(readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')), allRules = [];
  base.walkRules(rule => { if (rule.parent.type !== 'atrule' || !/keyframes$/i.test(rule.parent.name)) allRules.push(rule); });
  allRules.push(...navigationRules);
  const h = harness(); await h.qa.render(); const nav = one(h.app, '.main-nav'), toggle = one(h.app, '.mobile-menu');
  for (const width of [761, 900, 1120]) {
    nav.classList.remove('open'); assert.equal(styleFor(nav, allRules, { width })['display'], 'none');
    assert.equal(styleFor(toggle, allRules, { width })['display'], 'block');
    toggle.click(); assert.ok(nav.classList.contains('open')); assert.equal(styleFor(nav, allRules, { width })['display'], 'flex');
    one(nav, 'a[href="/insurance"]').click(); assert.equal(nav.classList.contains('open'), false);
  }
  assert.deepEqual(h.attempted, []);
});

test('provider cards use fewer responsive columns on small screens without hidden or clipped names', () => {
  const { rules } = stylesheet(), root = desk(), cards = root.querySelectorAll('.insurance-provider'), grid = cards[0].parent;
  assert.ok(cards.every(card => card.parent === grid), 'The eight provider cards share one grid.');
  const desktop = styleFor(grid, rules); assert.equal(desktop.display, 'grid');
  assert.ok(desktop['grid-template-columns'] && !singleColumn(desktop['grid-template-columns']), 'Provider grid uses multiple desktop columns.');
  const columns = value => singleColumn(value) ? 1 : Number((value || '').match(/^repeat\(\s*(\d+)\s*,/)?.[1]);
  assert.ok(columns(desktop['grid-template-columns']) > 1, 'Desktop columns are explicitly declared.');
  assert.ok(rules.some(rule => inMedia(rule, /max-width\s*:\s*\d+px/i) && selectors(rule).some(selector => matches(grid, selector)) && property(rule, 'grid-template-columns')), 'Provide a deliberate small-screen provider-grid breakpoint.');
  for (const width of [560, 360, 320]) {
    const layout = styleFor(grid, rules, { width }), count = columns(layout['grid-template-columns']);
    assert.ok(count >= 1 && count <= 2 && count < columns(desktop['grid-template-columns']), `Use at most two, and fewer than desktop, columns at ${width}px.`);
    if (count > 1) assert.match(layout['grid-template-columns'], /minmax\(\s*0\s*,\s*1fr\s*\)/, 'Allow narrow cards to shrink without intrinsic-text overflow.');
    for (const card of cards) {
      const style = styleFor(card, rules, { width });
      assert.notEqual(style.display, 'none'); assert.notEqual(style.visibility, 'hidden'); assert.notEqual(style['white-space'], 'nowrap');
      assert.notEqual(style['text-overflow'], 'ellipsis'); assert.notEqual(style.position, 'absolute');
      assert.ok(style.opacity === undefined || Number(style.opacity) > 0);
      const nameStyle = styleFor(one(card, 'h3'), rules, { width });
      assert.notEqual(nameStyle['white-space'], 'nowrap'); assert.notEqual(nameStyle['text-overflow'], 'ellipsis');
      if (count > 1) assert.match(nameStyle['overflow-wrap'] || style['overflow-wrap'] || '', /break-word|anywhere/, 'Long provider names can wrap in narrow columns.');
    }
  }
});

test('preparation steps have responsive layout and preserve readable document order', () => {
  const { rules } = stylesheet(), root = desk(), stepRules = rules.filter(rule => selectors(rule).some(selector => /\.insurance-[\w-]*steps?(?![\w-])/.test(selector)));
  assert.ok(stepRules.length > 0, 'Style the desk preparation/next-step layout.');
  assert.ok(stepRules.some(rule => inMedia(rule, /max-width\s*:\s*\d+px/i)), 'Adjust preparation steps for small screens.');
  const steps = root.querySelectorAll('*').filter(node => Object.keys(node.attrs).includes('class') && node.attrs.class.split(/\s+/).some(name => /^insurance-[\w-]*steps?$/.test(name)));
  assert.ok(steps.length > 0, 'Step styling belongs to actual desk markup.');
  for (const width of [1200, 760, 560, 360]) for (const node of steps) {
    const style = styleFor(node, rules, { width }); assert.notEqual(style.display, 'none'); assert.notEqual(style.visibility, 'hidden'); assert.notEqual(style.position, 'absolute');
    assert.doesNotMatch(style['flex-direction'] || '', /reverse/); assert.notEqual(style['grid-auto-flow'], 'dense');
  }
});

test('desk actions preserve keyboard focus and motion is disabled under reduced-motion preference', () => {
  const { rules } = stylesheet();
  const base = postcss.parse(readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')), allRules = [...rules];
  base.walkRules(rule => { if (rule.parent.type !== 'atrule' || !/keyframes$/i.test(rule.parent.name)) allRules.push(rule); });
  for (const link of desk().querySelectorAll('a')) {
    const style = styleFor(link, allRules, { interactive: true });
    assert.ok(!/^(?:none|0(?:px)?)(?:\s|$)/.test(style.outline || '') || Boolean(style['box-shadow'] && style['box-shadow'] !== 'none'), 'Retain native focus outlines or a visible replacement.');
    assert.notEqual(link.getAttribute('tabindex'), '-1', 'Contact anchors stay keyboard-reachable.');
  }
  assert.ok(rules.some(reduced), 'Keep an explicit scoped reduced-motion override.');
  const root = desk(), nodes = root.querySelectorAll('*');
  for (const width of [1200, 760, 560, 360]) for (const node of nodes) {
    const normal = styleFor(node, rules, { width, interactive: true }), quiet = styleFor(node, rules, { width, interactive: true, reducedMotion: true });
    if (normal.transition && normal.transition !== 'none') assert.equal(quiet.transition, 'none', 'Reduced motion disables desk transitions.');
    if (normal.animation && normal.animation !== 'none') assert.equal(quiet.animation, 'none', 'Reduced motion disables desk animations.');
    if (normal.transform && normal.transform !== 'none') assert.equal(quiet.transform, 'none', 'Reduced motion disables interactive transforms.');
    assert.notEqual(quiet.display, 'none'); assert.notEqual(quiet.visibility, 'hidden'); assert.notEqual(quiet['content-visibility'], 'hidden');
    assert.ok(quiet.opacity === undefined || Number(quiet.opacity) > 0, 'Content must not depend on animation to become readable.');
  }
});
