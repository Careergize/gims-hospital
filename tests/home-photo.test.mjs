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

/** Offline contracts against actual source; no browser, image decoding, API, SMTP or DB access. */
const sourcePath = fileURLToPath(new URL('../src/main.js', import.meta.url));
const rawSource = readFileSync(sourcePath, 'utf8');
const startup = /\/\/ Browser-only startup:[\s\S]*$/;
assert.match(rawSource, startup, 'Adjust only the harness bootstrap matcher if source startup changes.');
const mainSource = rawSource.replace(/^import[^\n]*\n/gm, '').replace(/^export[^\n]*\n/gm, '').replace(startup, '');
const css = postcss.parse(['home.css', 'home-photo.css'].map(name => readFileSync(new URL(`../src/${name}`, import.meta.url), 'utf8')).join('\n'));
const types = ['doctor', 'labs', 'scan'];
const revealSelector = '.section > .container, .location-banner > .container';
const decode = text => text.replace(/&(?:amp|lt|gt|quot|apos|nbsp);/g,
  entity => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&nbsp;': ' ' })[entity]);
const visibleText = html => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// A deliberately small markup/event adapter, not a browser. It supports the selectors
// used below and by the unchanged homepage enhancement; application functions are not mocked.
function matches(node, selector) {
  selector = selector.trim();
  const child = selector.lastIndexOf('>');
  if (child >= 0) return matches(node, selector.slice(child + 1)) && Boolean(node.parent && matches(node.parent, selector.slice(0, child)));
  const space = selector.lastIndexOf(' ');
  if (space >= 0) {
    if (!matches(node, selector.slice(space + 1))) return false;
    for (let parent = node.parent; parent; parent = parent.parent) if (matches(parent, selector.slice(0, space))) return true;
    return false;
  }
  const tag = selector.match(/^[a-z][\w-]*/i)?.[0];
  if (tag && node.tagName !== tag.toLowerCase()) return false;
  for (const [, name] of selector.matchAll(/\.([\w-]+)/g)) if (!node.classList.contains(name)) return false;
  const id = selector.match(/#([\w-]+)/)?.[1];
  if (id && node.getAttribute('id') !== id) return false;
  for (const [, name, quoted, bare] of selector.matchAll(/\[([\w-]+)(?:=["']([^"']*)["']|=([^\]]+))?\]/g)) {
    if (!node.hasAttribute(name)) return false;
    const value = quoted ?? bare;
    if (value !== undefined && node.getAttribute(name) !== value) return false;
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
      toggle: (name, force) => { const set = values(); const enabled = force ?? !set.has(name); enabled ? set.add(name) : set.delete(name); save(set); return enabled; }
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
  appendChild(node) { node.parent = this; this.children.push(node); return node; }
  querySelectorAll(selector) {
    const selectors = selector.split(','); const result = [];
    const visit = node => { for (const child of node.children) { if (selectors.some(part => matches(child, part))) result.push(child); visit(child); } };
    visit(this); return result;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; }
  addEventListener(event, callback) { const list = this.listeners.get(event) || []; list.push(callback); this.listeners.set(event, list); }
  click() { for (const callback of this.listeners.get('click') || []) callback({ target: this, preventDefault() {} }); }
}
function parseMarkup(html) {
  const root = new MarkupNode('root'); root.html = html; root.contentEnd = html.length;
  const stack = [root]; const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const token of html.matchAll(/<!--[\s\S]*?-->|<\/?[a-z][\w:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi)) {
    const markup = token[0]; if (markup.startsWith('<!--')) continue;
    const tag = markup.match(/^<\/?([\w:-]+)/)[1].toLowerCase();
    if (markup.startsWith('</')) {
      const node = stack.pop(); assert.equal(node.tagName, tag, 'Generated markup must remain balanced.');
      node.contentEnd = token.index; node.end = token.index + markup.length; continue;
    }
    const attrs = {};
    const attrSource = markup.slice(markup.indexOf(tag) + tag.length).replace(/\/?\s*>$/, '');
    for (const [, name, double, single, bare] of attrSource.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) attrs[name.toLowerCase()] = decode(double ?? single ?? bare ?? '');
    const node = new MarkupNode(tag, attrs); node.html = html; node.start = token.index;
    node.contentStart = token.index + markup.length; node.contentEnd = node.contentStart; node.end = node.contentStart;
    stack.at(-1).appendChild(node);
    if (!voidTags.has(tag) && !markup.endsWith('/>')) stack.push(node);
  }
  assert.equal(stack.length, 1, 'Generated markup must close all non-void elements.');
  return root;
}
function one(root, selector) {
  const nodes = root.querySelectorAll(selector);
  assert.equal(nodes.length, 1, `Expected exactly one ${selector}.`); return nodes[0];
}
function harness({ reducedMotion = false, observerSupport = true } = {}) {
  const app = new MarkupNode('div', { id: 'app' }); const body = new MarkupNode('body');
  const observers = [], networkCalls = [], mediaQueries = [];
  const forbidden = () => { throw new Error('Network, timers and animation loops are forbidden in these offline tests.'); };
  class Observer {
    constructor(callback, options) { this.callback = callback; this.options = options; this.observed = []; this.unobserved = []; this.disconnects = 0; observers.push(this); }
    observe(node) { this.observed.push(node); }
    unobserve(node) { this.unobserved.push(node); }
    disconnect() { this.disconnects++; }
  }
  const window = { location: { hash: '#/' }, scrollTo() {}, addEventListener() {},
    matchMedia: query => { mediaQueries.push(query); return { matches: reducedMotion }; },
    requestAnimationFrame: forbidden, setInterval: forbidden, setTimeout: forbidden,
    ...(observerSupport ? { IntersectionObserver: Observer } : {}) };
  const context = vm.createContext({
    document: { body, querySelector: selector => selector === '#app' ? app : app.querySelector(selector), querySelectorAll: selector => app.querySelectorAll(selector) },
    window, ...(observerSupport ? { IntersectionObserver: Observer } : {}),
    departments, CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL, contactServices,
    approvedInsuranceProviders, insuranceDeskPage, pageMetadata, renderHead,
    careersPage: () => '<main></main>', adminCareersPage: () => '<main></main>', adminLoginPage: () => '<main></main>',
    bindCareersPage() {}, bindAdminCareersPage() {}, bindAdminLoginPage() {},
    localStorage: { getItem: forbidden, setItem: forbidden },
    fetch: (...args) => { networkCalls.push(args); return forbidden(); },
    requestAnimationFrame: forbidden, setInterval: forbidden, setTimeout: forbidden,
    URLSearchParams, Headers, AbortController, Intl, console
  });
  vm.runInContext(`${mainSource}\nglobalThis.qa = { home, careChoice, enhanceHomepage, render, labServices, photo: typeof HOSPITAL_PHOTO === 'undefined' ? undefined : HOSPITAL_PHOTO };`, context, { filename: sourcePath, timeout: 2000 });
  const qa = context.qa; app.innerHTML = qa.home();
  return { qa, app, body, window, observers, networkCalls, mediaQueries };
}
function assertChoice(h, type) {
  const choice = one(h.app, '#care-choice');
  assert.equal(choice.innerHTML, h.qa.careChoice(type), 'The bound handler must render the actual careChoice function.');
  const action = one(choice, '.choice-action'); assert.equal(action.getAttribute('href'), `#/enquiry/${type}`);
  const catalogue = choice.querySelector('.choice-catalogue-link');
  if (type === 'doctor' || type === 'labs') assert.equal(catalogue?.getAttribute('href'), type === 'doctor' ? '#/departments' : '#/diagnostics');
  const tags = one(choice, '.choice-tags').querySelectorAll('span').map(node => visibleText(node.innerHTML));
  if (type === 'doctor') assert.deepEqual(tags, departments.map(([name]) => name));
  if (type === 'labs') assert.deepEqual(tags, Array.from(h.qa.labServices));
  if (type === 'scan') for (const name of ['Ultrasound', 'Echocardiogram', 'Doppler']) assert.ok(tags.some(tag => tag.includes(name)), `Keep the actual ${name} scan choice.`);
  for (const tab of h.app.querySelectorAll('.service-tab')) assert.equal(tab.getAttribute('aria-pressed'), String(tab.dataset.careType === type));
}

// Markup and accessibility contracts deliberately avoid exact prose, colors and layout spacing.
test('home has one photo beside the copy, with a frame and separate caption, not overlay text', () => {
  const h = harness(); const hero = one(h.app, 'section.hero'); const grid = one(hero, '.hero-grid');
  const copy = one(grid, '.hero-copy'); const figure = one(grid, 'figure.hospital-photo');
  assert.ok(copy.end <= figure.start, 'Keep copy before the photograph in DOM/mobile reading order.');
  one(copy, 'h1');
  const routes = copy.querySelectorAll('a').map(node => node.getAttribute('href'));
  for (const route of ['#/enquiry/doctor', 'tel:+231880148888', 'https://wa.me/231770333111']) assert.ok(routes.includes(route), `Retain the ${route} hero action.`);
  assert.equal(h.app.querySelectorAll('.hospital-photo').length, 1);
  const frame = one(figure, '.hospital-photo-frame'); one(frame, 'img');
  const caption = one(figure, 'figcaption'); assert.equal(caption.parent, figure);
  assert.ok(caption.start >= frame.end, 'Caption must be outside and after the photo frame.');
  assert.ok(visibleText(caption.innerHTML).length > 0, 'Caption must describe the actual hospital.');
  assert.equal(visibleText(frame.innerHTML), '', 'Do not place text over the building photograph.');
  assert.equal(frame.querySelectorAll('a, button, h1, h2, p').length, 0, 'Photo frame is not an action or headline overlay.');
});

test('hospital image is accessible, dimensioned and eagerly loaded with responsive public WebP sources', () => {
  const h = harness(); assert.ok(h.qa.photo, 'Declare HOSPITAL_PHOTO for the homepage photograph.');
  const image = one(h.app, '.hospital-photo img');
  assert.equal(image.getAttribute('width'), '1680'); assert.equal(image.getAttribute('height'), '944');
  const alt = image.getAttribute('alt') || '';
  assert.match(alt, /GIMS/i); assert.match(alt, /hospital|building/i); assert.match(alt, /sign/i); assert.match(alt, /entrance/i);
  assert.notEqual(image.getAttribute('aria-hidden'), 'true'); assert.notEqual(image.getAttribute('role'), 'presentation');
  assert.equal(image.getAttribute('loading'), 'eager'); assert.equal(image.getAttribute('fetchpriority'), 'high');
  assert.match(image.getAttribute('src') || '', /^\/(?!\/)[^?#\s]+\.webp$/i, 'Use a same-origin public WebP asset.');
  const sources = (image.getAttribute('srcset') || '').split(',').map(value => value.trim());
  assert.ok(sources.length >= 2, 'Supply multiple responsive widths.');
  const widths = sources.map(source => {
    const match = source.match(/^(\/(?!\/)[^?#\s]+\.webp)\s+(\d+)w$/i);
    assert.ok(match, `Invalid responsive public WebP source: ${source}`); return Number(match[2]);
  });
  assert.equal(new Set(widths).size, widths.length); assert.ok(widths.every(width => width > 0));
  assert.ok(Math.max(...widths) >= 1680, 'Retain a full-width source.');
  assert.match(image.getAttribute('sizes') || '', /\(max-width:\s*\d+px\)/i, 'Provide responsive image sizes, not one fixed desktop size.');
});

test('care selector occurs once immediately after the hero and before the trust strip', () => {
  const h = harness(); const main = one(h.app, 'main.home-page');
  const hero = one(main, 'section.hero'); const section = one(main, 'section.home-care-section'); const trust = one(main, 'section.trust-strip');
  assert.equal(section.parent, main); assert.equal(main.children[main.children.indexOf(hero) + 1], section);
  assert.ok(section.end <= trust.start); assert.equal(hero.querySelectorAll('.care-selector, [data-care-type], #care-choice').length, 0);
  const selector = one(section, '.care-selector'); assert.equal(h.app.querySelectorAll('.care-selector').length, 1);
  const group = one(selector, '.service-tabs'); assert.equal(group.getAttribute('role'), 'group'); assert.ok(group.getAttribute('aria-label'));
  const tabs = group.querySelectorAll('button.service-tab');
  assert.equal(tabs.length, 3); assert.deepEqual(tabs.map(tab => tab.dataset.careType).sort(), [...types].sort());
  assert.equal(h.app.querySelectorAll('[data-care-type]').length, 3);
  for (const tab of tabs) { assert.equal(tab.getAttribute('type'), 'button'); assert.equal(tab.getAttribute('aria-controls'), 'care-choice'); assert.ok(visibleText(tab.innerHTML)); }
  const choice = one(selector, '#care-choice'); assert.equal(h.app.querySelectorAll('#care-choice').length, 1);
  assert.equal(choice.getAttribute('aria-live'), 'polite'); assert.equal(choice.getAttribute('aria-atomic'), 'true'); assertChoice(h, 'doctor');
});

test('three quick links remain once below the hero grid but inside the hero', () => {
  const h = harness(); const hero = one(h.app, '.hero'); const grid = one(hero, '.hero-grid');
  const links = one(hero, '.hero-quick-links'); assert.equal(h.app.querySelectorAll('.hero-quick-links').length, 1);
  assert.equal(grid.querySelectorAll('.hero-quick-links').length, 0); assert.ok(links.start >= grid.end);
  assert.deepEqual(links.querySelectorAll('a.hero-quick-link').map(link => link.getAttribute('href')).sort(), ['#/enquiry/doctor', '#/diagnostics', '#/contact'].sort());
});

test('actual non-home render routes never include the hospital photograph or activate its observer', async () => {
  const h = harness(); const source = one(h.app, '.hospital-photo img').getAttribute('src');
  for (const route of ['/about', '/insurance', '/contact', ...types.map(type => `/enquiry/${type}`)]) {
    h.window.location.hash = `#${route}`; await h.qa.render();
    assert.equal(h.app.querySelectorAll('.hospital-photo, .hospital-photo-frame, .home-care-section').length, 0, route);
    assert.equal(h.app.querySelectorAll('img').filter(image => image.getAttribute('src') === source).length, 0, route);
    assert.equal(h.body.classList.contains('home-view'), false, route);
  }
  assert.equal(h.observers.length, 0); assert.equal(h.networkCalls.length, 0);
});

test('actual enhancement updates all three relocated service buttons and real care catalogue links', () => {
  const h = harness(); h.qa.enhanceHomepage();
  const section = one(h.app, '.home-care-section');
  for (const type of ['labs', 'scan', 'doctor']) {
    one(section, `[data-care-type="${type}"]`).click(); assertChoice(h, type);
  }
  assert.equal(h.networkCalls.length, 0);
});

test('unknown and prototype-like care types leave selection and content unchanged', () => {
  const h = harness(); const selector = one(h.app, '.care-selector');
  const unknowns = ['unknown', 'constructor', '__proto__'].map(type => selector.appendChild(parseMarkup(`<button type="button" data-care-type="${type}">Synthetic invalid type</button>`).children[0]));
  h.qa.enhanceHomepage(); one(h.app, '[data-care-type="labs"]').click(); assertChoice(h, 'labs');
  const before = one(h.app, '#care-choice').innerHTML;
  for (const button of unknowns) { button.click(); assert.equal(one(h.app, '#care-choice').innerHTML, before); assertChoice(h, 'labs'); assert.equal(button.getAttribute('aria-pressed'), 'false'); }
});

test('leaving home disconnects the previous observer and stops homepage enhancement', () => {
  const h = harness(); h.qa.enhanceHomepage(); assert.equal(h.observers.length, 1);
  const observer = h.observers[0]; const count = observer.observed.length;
  h.app.innerHTML = '<main class="about-page"><section class="section"><div class="container">Synthetic next route</div></section></main>';
  h.qa.enhanceHomepage();
  assert.equal(observer.disconnects, 1); assert.equal(observer.observed.length, count); assert.equal(h.observers.length, 1);
  assert.equal(h.body.classList.contains('home-view'), false); assert.equal(h.app.querySelectorAll('.reveal-pending').length, 0);
});

test('reduced motion creates no observer or hidden reveal state but all service tabs still work', () => {
  const h = harness({ reducedMotion: true }); h.qa.enhanceHomepage();
  assert.equal(h.observers.length, 0); assert.equal(h.app.querySelectorAll('.reveal-pending').length, 0);
  assert.ok(h.mediaQueries.includes('(prefers-reduced-motion: reduce)'));
  for (const type of types) { one(h.app, `[data-care-type="${type}"]`).click(); assertChoice(h, type); }
});

test('missing IntersectionObserver leaves content visible and the relocated service tabs usable', () => {
  const h = harness({ observerSupport: false }); h.qa.enhanceHomepage();
  assert.equal(h.observers.length, 0); assert.equal(h.app.querySelectorAll('.reveal-pending').length, 0);
  for (const type of types) { one(h.app, `[data-care-type="${type}"]`).click(); assertChoice(h, type); }
});

test('the existing full-page reveal targets and one-time observer lifecycle are retained', () => {
  const h = harness(); const targets = h.app.querySelectorAll(revealSelector); assert.ok(targets.length > 1);
  h.qa.enhanceHomepage(); assert.equal(h.observers.length, 1); const observer = h.observers[0];
  assert.equal(observer.options.threshold, 0.08); assert.deepEqual(observer.observed, targets);
  for (const target of targets) { assert.ok(target.classList.contains('reveal')); assert.ok(target.classList.contains('reveal-pending')); }
  observer.callback([{ target: targets[0], isIntersecting: false }]);
  assert.equal(targets[0].classList.contains('is-visible'), false); assert.equal(observer.unobserved.length, 0);
  observer.callback(targets.map(target => ({ target, isIntersecting: true })));
  assert.deepEqual(observer.unobserved, targets); for (const target of targets) assert.ok(target.classList.contains('is-visible'));
});

const selectors = rule => rule.selectors.map(selector => selector.replace(/\s+/g, ' ').trim());
const inMedia = (rule, pattern) => { for (let parent = rule.parent; parent; parent = parent.parent) if (parent.type === 'atrule' && parent.name === 'media' && pattern.test(parent.params)) return true; return false; };
const isReduced = rule => inMedia(rule, /prefers-reduced-motion\s*:\s*reduce/);
const property = (rule, name) => rule.nodes.filter(node => node.type === 'decl' && node.prop === name).at(-1)?.value;
const rules = []; css.walkRules(rule => { rules.push(rule); });
const photoPattern = /\.(?:hospital-photo(?:-[\w-]+)?|home-care-section)(?![\w-])/;
const photoRules = rules.filter(rule => selectors(rule).some(selector => photoPattern.test(selector)));
const basePhotoRules = photoRules.filter(rule => !isReduced(rule));
const reducedRules = rules.filter(isReduced);

test('new photo and care CSS stays homepage-scoped and displays the entire image without cropping or caption overlay', () => {
  for (const name of ['hospital-photo', 'hospital-photo-frame', 'home-care-section']) assert.ok(photoRules.some(rule => selectors(rule).some(selector => new RegExp(`\\.${name}(?![\\w-])`).test(selector))), `Style .${name}.`);
  for (const rule of photoRules) for (const selector of selectors(rule).filter(selector => photoPattern.test(selector))) assert.match(selector, /\.home-page(?:\s|[.:>+~]|$)/, `Keep new styling scoped: ${selector}`);
  const imageRules = basePhotoRules.filter(rule => selectors(rule).some(selector => /\.hospital-photo(?:-frame)?\s+(?:>\s*)?img\b/.test(selector)));
  assert.ok(imageRules.some(rule => property(rule, 'height') === 'auto'), 'Whole-photo image requires height: auto.');
  assert.ok(imageRules.some(rule => property(rule, 'width') === '100%' || property(rule, 'max-width') === '100%'), 'Photo must fit its responsive frame.');
  for (const rule of imageRules) {
    assert.notEqual(property(rule, 'object-fit'), 'cover', 'Do not crop the actual building.');
    const height = property(rule, 'height'); if (height) assert.equal(height, 'auto', 'No fixed-height photo cropping at any breakpoint.');
  }
  for (const rule of basePhotoRules.filter(rule => selectors(rule).some(selector => /figcaption/.test(selector)))) assert.notEqual(property(rule, 'position'), 'absolute', 'Caption must not overlay the photograph.');
});

test('responsive CSS stacks the hero at 900px and supplies small-screen photo or care adjustments at 760px', () => {
  assert.ok(rules.some(rule => inMedia(rule, /max-width\s*:\s*900px/) && selectors(rule).includes('.home-page .hero-grid') && /^(?:minmax\(0,\s*1fr\)|1fr)$/.test(property(rule, 'grid-template-columns') || '')), 'At <=900px keep the hero in one column; DOM order places the photo below copy.');
  assert.ok(photoRules.some(rule => inMedia(rule, /max-width\s*:\s*760px/)), 'Provide <=760px adjustments for the new photo/care layout.');
});

test('photo motion includes a finite entrance and continuous motion, with reduced-motion content kept visible', () => {
  const animated = basePhotoRules.filter(rule => property(rule, 'animation') && property(rule, 'animation') !== 'none');
  assert.ok(animated.some(rule => !/\binfinite\b/.test(property(rule, 'animation'))), 'Keep a once-only photo entrance.');
  assert.ok(animated.some(rule => /\binfinite\b/.test(property(rule, 'animation'))), 'Keep continuous CSS photo/frame/ornament motion.');
  const exactReduced = selector => reducedRules.filter(rule => selectors(rule).includes(selector));
  const universalReduced = reducedRules.filter(rule => selectors(rule).includes('.home-page *'));
  for (const rule of animated) for (const selector of selectors(rule).filter(selector => photoPattern.test(selector))) {
    const overrides = [...exactReduced(selector), ...universalReduced];
    assert.ok(overrides.some(override => /^none(?:\s*!important)?$/.test(property(override, 'animation') || '')) ||
      (overrides.some(override => /^(?:0|0\.0*1|\.0*1)ms(?:\s*!important)?$/.test(property(override, 'animation-duration') || '')) && overrides.some(override => property(override, 'animation-iteration-count')?.replace(/\s*!important$/, '') === '1')),
    `Disable ${selector} motion when reduced motion is requested.`);
  }
  const visible = exactReduced('.home-page .hospital-photo');
  assert.ok(visible.some(rule => property(rule, 'opacity')?.replace(/\s*!important$/, '') === '1'), 'Reduced-motion photo must not remain in its hidden entrance state.');
  assert.ok(visible.some(rule => property(rule, 'transform')?.replace(/\s*!important$/, '') === 'none'), 'Reduced-motion photo must stay in its final readable position.');
  assert.doesNotMatch(rawSource, /\b(?:requestAnimationFrame|setInterval)\s*\(/, 'Use CSS motion, not JavaScript parallax or perpetual animation loops.');
});
