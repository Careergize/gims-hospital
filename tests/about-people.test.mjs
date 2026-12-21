import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { departments } from '../shared/departments.mjs';
import { approvedInsuranceProviders } from '../shared/insurance.mjs';
import { insuranceDeskPage } from '../src/insurance.js';

/** Offline source contracts only: no application startup, browser, network, timers, forms, SMTP or DB. */
const sourcePath = fileURLToPath(new URL('../src/main.js', import.meta.url));
const rawSource = readFileSync(sourcePath, 'utf8');
const boundary = rawSource.indexOf('\nfunction departmentsPage(');
assert.ok(boundary > 0, 'The safe source prefix must end before departmentsPage and application startup.');
const prefix = rawSource.slice(0, boundary).replace(/^import[^\n]*\n/gm, '').replace(/^export[^\n]*\n/gm, '');
const forbidden = () => { throw new Error('Browser, network, timers and application startup are forbidden in About source tests.'); };
const context = vm.createContext({ departments, approvedInsuranceProviders, insuranceDeskPage,
  fetch: forbidden, XMLHttpRequest: forbidden, WebSocket: forbidden,
  setTimeout: forbidden, setInterval: forbidden, requestAnimationFrame: forbidden });
for (const name of ['window', 'document', 'localStorage', 'navigator']) {
  Object.defineProperty(context, name, { get: forbidden });
}
vm.runInContext(prefix, context, { filename: sourcePath, timeout: 2000 });
const renderActual = name => vm.runInContext(`${name}()`, context, { filename: sourcePath, timeout: 2000 });
const decode = text => text.replace(/&(?:amp|lt|gt|quot|apos|nbsp);|&#(?:\d+|x[\da-f]+);/gi, entity => {
  const named = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&nbsp;': ' ' };
  if (entity.startsWith('&#')) return String.fromCodePoint(entity[2].toLowerCase() === 'x' ? parseInt(entity.slice(3), 16) : parseInt(entity.slice(2), 10));
  return named[entity.toLowerCase()];
});
const visibleText = html => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// A balanced, deliberately small markup adapter; no application helpers or generated output are mocked.
class MarkupNode {
  constructor(tag, attrs, html, start, contentStart) {
    this.tag = tag; this.attrs = attrs; this.html = html; this.start = start;
    this.contentStart = contentStart; this.contentEnd = contentStart; this.end = contentStart;
    this.parent = null; this.children = [];
  }
  getAttribute(name) { return this.attrs[name] ?? null; }
  hasAttribute(name) { return Object.hasOwn(this.attrs, name); }
  get innerHTML() { return this.html.slice(this.contentStart, this.contentEnd); }
  hasClass(name) { return (this.attrs.class || '').split(/\s+/).includes(name); }
  querySelectorAll(selector) {
    const result = [], selectors = selector.split(',');
    const visit = node => { for (const child of node.children) { if (selectors.some(part => matches(child, part))) result.push(child); visit(child); } };
    visit(this); return result;
  }
}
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
  if (tag && node.tag !== tag.toLowerCase()) return false;
  for (const [, name] of selector.matchAll(/\.([\w-]+)/g)) if (!node.hasClass(name)) return false;
  const id = selector.match(/#([\w-]+)/)?.[1];
  if (id && node.getAttribute('id') !== id) return false;
  for (const [, name, double, single, bare] of selector.matchAll(/\[([\w-]+)(?:="([^"]*)"|='([^']*)'|=([^\]]+))?\]/g)) {
    if (!node.hasAttribute(name)) return false;
    const value = double ?? single ?? bare;
    if (value !== undefined && node.getAttribute(name) !== value) return false;
  }
  return true;
}
function parseMarkup(html) {
  const root = new MarkupNode('root', {}, html, 0, 0); root.contentEnd = html.length;
  const stack = [root], voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const token of html.matchAll(/<!--[\s\S]*?-->|<\/?[a-z][\w:-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi)) {
    const markup = token[0]; if (markup.startsWith('<!--')) continue;
    const tag = markup.match(/^<\/?([\w:-]+)/)[1].toLowerCase();
    if (markup.startsWith('</')) {
      assert.ok(stack.length > 1, `Unexpected closing ${tag}.`);
      const node = stack.pop(); assert.equal(node.tag, tag, 'Actual generated markup must remain balanced.');
      node.contentEnd = token.index; node.end = token.index + markup.length; continue;
    }
    const attrs = {}, attrSource = markup.slice(markup.indexOf(tag) + tag.length).replace(/\/?\s*>$/, '');
    for (const [, name, double, single, bare] of attrSource.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      attrs[name.toLowerCase()] = decode(double ?? single ?? bare ?? '');
    }
    const node = new MarkupNode(tag, attrs, html, token.index, token.index + markup.length);
    node.parent = stack.at(-1); node.parent.children.push(node);
    if (!voidTags.has(tag) && !markup.endsWith('/>')) stack.push(node);
  }
  assert.equal(stack.length, 1, 'Actual generated markup must close all non-void elements.');
  return root;
}
function one(root, selector) {
  const nodes = root.querySelectorAll(selector);
  assert.equal(nodes.length, 1, `Expected exactly one ${selector}.`); return nodes[0];
}
const aboutMarkup = () => parseMarkup(renderActual('about'));
const expectedPeople = [
  { key: 'anuroop', name: 'Anuroop Hector Gomez', role: 'Founder / President', id: 'about-anuroop-name' },
  { key: 'brenda', name: 'Brenda Anuroop Gomez', role: 'Chief Executive Officer (CEO)', id: 'about-brenda-name' }
];
const approvedProfiles = {
  anuroop: [
    'Anuroop Hector Gomez is the Founder and President of GIMS Hospital. He has spent more than 16 years in Liberia and is committed to helping shape the country’s healthcare sector.',
    'His vision for GIMS is to improve access to quality medical treatment and put patient wellbeing at the centre of care. His focus is on supporting experienced medical professionals and modern facilities that help deliver compassionate, patient-centred treatment.'
  ],
  brenda: [
    'Brenda Anuroop Gomez serves as Chief Executive Officer of GIMS Hospital, providing executive leadership for the organisation.',
    'Her role supports the hospital’s commitment to quality medical services and a positive patient experience. She focuses on supporting the GIMS team and keeping patient needs central to how the hospital’s services are organised and delivered.'
  ]
};
function portraitAsset(url, person, width) {
  const widths = width === undefined ? '(?:240|480)' : String(width);
  assert.match(url || '', new RegExp(`^/manus-storage/public/gims-${person.key}-portrait-${widths}[_-][a-z\\d_-]+\\.webp$`, 'i'), `${person.name}: use the corresponding relative managed public WebP with a storage hash, never another person or substitute.`);
}
function portraitCandidates(node, person) {
  const candidates = (node.getAttribute('srcset') || '').split(',').map(candidate => candidate.trim().split(/\s+/));
  assert.equal(candidates.length, 2, `${person.name}: provide exactly the 240w and 480w portrait candidates.`);
  assert.deepEqual(candidates.map(candidate => candidate[1]).sort(), ['240w', '480w']);
  for (const [url, descriptor, ...extra] of candidates) {
    assert.equal(extra.length, 0, 'A portrait srcset candidate has only its URL and width descriptor.');
    portraitAsset(url, person, Number(descriptor.slice(0, -1)));
  }
  return candidates.map(candidate => candidate[0]);
}
function exposed(node) {
  for (; node; node = node.parent) {
    assert.notEqual(node.getAttribute('aria-hidden'), 'true', 'Portraits and their captions remain exposed to assistive technology.');
    assert.equal(node.hasAttribute('hidden'), false, 'Portraits and their captions must not be hidden.');
    assert.doesNotMatch(node.getAttribute('style') || '', /(?:display\s*:\s*none|visibility\s*:\s*(?:hidden|collapse))/i);
  }
}
// Approved existing paragraphs, not a second implementation of about(). Whitespace alone is normalized.
const approvedParagraphs = [
  'At GIMS Hospital, we believe that exceptional healthcare is a fundamental right for everyone.',
  'Established in 2022, our private hospital is dedicated to providing world-class medical services tailored to meet the diverse needs of our community.',
  'Managed by a team of highly skilled expatriate doctors, we pride ourselves on delivering compassionate care backed by advanced medical technology and state-of-the-art facilities.',
  'Our vision is to be a beacon of hope and healing in the healthcare landscape. We strive to create an environment where patients feel valued, respected, and cared for. Our mission is simple: to provide comprehensive healthcare solutions that enhance the quality of life for our patients while ensuring their comfort and safety at every step of their journey with us.',
  'From the moment you step into GIMS Hospital, you will notice our commitment to excellence reflected in our state-of-the-art facilities. Designed with patient comfort in mind, our hospital features modern examination rooms, advanced diagnostic equipment, and comfortable waiting areas that create a welcoming atmosphere for all visitors.',
  'Choosing GIMS Hospital means choosing quality care delivered by professionals who genuinely care about your health. Our expatriate doctors bring diverse expertise from around the globe, ensuring that you receive the best possible treatment based on international standards.',
  'We invite you to experience the difference at GIMS Hospital—where your health is not just our job; it’s our passion. Whether you’re seeking routine care or specialized treatment, we are here for you every step of the way. Contact us today to learn more about our services or schedule an appointment with one of our dedicated healthcare professionals.',
  'Your journey towards better health begins here at GIMS Hospital—where compassion meets excellence in healthcare!'
];

function stylesheet() {
  const text = readFileSync(new URL('../src/about-people.css', import.meta.url), 'utf8');
  const css = postcss.parse(text), rules = []; css.walkRules(rule => rules.push(rule));
  return { text, css, rules };
}
function layoutRules(aboutRules) {
  // Read and parse the existing local base stylesheet; @import is never resolved or fetched.
  const css = postcss.parse(readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8'));
  const rules = []; css.walkRules(rule => rules.push(rule)); return [...rules, ...aboutRules];
}
function insidePerson(node) {
  for (let parent = node.parent; parent; parent = parent.parent) if (parent.hasClass('about-person')) return true;
  return false;
}
const selectors = rule => rule.selectors.map(selector => selector.replace(/\s+/g, ' ').trim());
const property = (rule, name) => rule.nodes.filter(node => node.type === 'decl' && node.prop.toLowerCase() === name).at(-1)?.value;
const inMedia = (rule, pattern) => {
  for (let parent = rule.parent; parent; parent = parent.parent) if (parent.type === 'atrule' && parent.name === 'media' && pattern.test(parent.params)) return true;
  return false;
};
const reduced = rule => inMedia(rule, /prefers-reduced-motion\s*:\s*reduce/i);
const baseRules = rules => rules.filter(rule => !rule.parent || rule.parent.type === 'root');
const cleanValue = value => value?.replace(/\s*!important\s*$/i, '').trim();
const singleColumn = value => /^(?:1fr|minmax\(\s*0\s*,\s*1fr\s*\)|repeat\(\s*1\s*,\s*(?:1fr|minmax\(\s*0\s*,\s*1fr\s*\))\s*\))$/.test(cleanValue(value) || '');
function styleFor(node, rules, { width = 1200, reducedMotion = false, interactive = false } = {}) {
  // Only the small selector vocabulary used by these scoped static cards is needed.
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
      if (/[:+~]/.test(simple)) return false;
      return matches(node, simple);
    });
    if (!matching.length) continue;
    const specificity = Math.max(...matching.map(selector => (selector.match(/#/g) || []).length * 100 + (selector.match(/\.|\[|:(?!:)/g) || []).length * 10 + (selector.match(/(?:^|[ >])[a-z][\w-]*/gi) || []).length));
    for (const declaration of rule.nodes.filter(node => node.type === 'decl')) {
      const priority = specificity + (declaration.important ? 10000 : 0), name = declaration.prop.toLowerCase();
      if (priority >= (priorities[name] ?? -1)) { result[name] = cleanValue(declaration.value); priorities[name] = priority; }
    }
  }
  return result;
}

test('actual About leadership section follows Vision and Mission and preserves establishment copy', () => {
  const root = aboutMarkup(), main = one(root, 'main.about-page');
  const sections = main.children.filter(node => node.tag === 'section');
  const visionIndex = sections.findIndex(section => visibleText(section.innerHTML).includes('Our Vision and Mission'));
  const leadershipIndex = sections.findIndex(section => section.hasClass('about-leadership-section'));
  const facilitiesIndex = sections.findIndex(section => visibleText(section.innerHTML).includes('State-of-the-Art Facilities'));
  assert.ok(visionIndex >= 0 && leadershipIndex > visionIndex && facilitiesIndex > leadershipIndex, 'Leadership follows Vision and Mission and precedes facilities.');
  const leadership = one(main, 'section.about-leadership-section');
  assert.equal(leadership.getAttribute('aria-labelledby'), 'about-leadership-title');
  assert.equal(visibleText(one(leadership, 'h2#about-leadership-title').innerHTML), 'Our leadership');
  const establishment = sections.find(section => visibleText(section.innerHTML).includes('Established in 2022'));
  assert.ok(establishment, 'Keep the establishment section.');
  const intro = one(establishment, '.container.about-intro');
  assert.equal(establishment.querySelectorAll('.about-story').length, 0, 'Do not add the removed story layout.');
  const people = one(leadership, 'div.about-people'); assert.equal(people.parent.tag, 'div');
  assert.equal(leadership.querySelectorAll('aside.about-people').length, 0);
  assert.equal(people.children.filter(node => node.tag === 'figure').length, 2);
  assert.equal(people.querySelectorAll('figure.about-person').length, 2);
  assert.equal(main.querySelectorAll('figure.about-person').length, 2);
  assert.deepEqual(intro.querySelectorAll('p').map(node => visibleText(node.innerHTML)), approvedParagraphs.slice(1, 3));
  assert.match(visibleText(intro.innerHTML), /Established in 2022/);
});

test('Anuroop and Brenda each have exactly one accessible correctly mapped responsive portrait', () => {
  const root = aboutMarkup(), spaces = root.querySelectorAll('.about-photo-space');
  assert.equal(spaces.length, 2);
  assert.deepEqual(spaces.map(node => node.getAttribute('data-portrait-for')).sort(), expectedPeople.map(person => person.key).sort());
  assert.equal(root.querySelectorAll('[data-portrait-for]').length, 2);
  assert.equal(root.querySelectorAll('img').length, 2, 'About contains only the two supplied leadership portraits.');
  for (const person of expectedPeople) {
    const space = one(root, `.about-photo-space[data-portrait-for="${person.key}"]`);
    assert.equal(space.tag, 'div'); exposed(space);
    assert.equal(space.children.length, 1, `${person.name}: one img, optionally within one picture wrapper.`);
    assert.ok(['img', 'picture'].includes(space.children[0].tag));
    assert.equal(visibleText(space.innerHTML), '', 'No initials, fallback text or substitute silhouette inside the portrait frame.');
    for (const node of space.querySelectorAll('*')) assert.ok(['img', 'picture', 'source'].includes(node.tag), 'Only responsive portrait image markup belongs in the frame.');
    const image = one(space, 'img'); exposed(image);
    assert.doesNotMatch(image.getAttribute('role') || '', /^(?:none|presentation)$/i);
    const alt = image.getAttribute('alt');
    assert.ok(alt && alt.includes(person.name), `${person.name}: descriptive alt includes the correct full name.`);
    assert.match(alt, person.key === 'anuroop' ? /Founder\s*(?:\/|and)\s*President/i : /Chief Executive Officer/i, 'Portrait alt includes the correct leadership role.');
    const other = expectedPeople.find(candidate => candidate.key !== person.key);
    assert.ok(!alt.includes(other.name), 'Do not swap or combine the two identities.');
    assert.doesNotMatch(alt, person.key === 'anuroop' ? /Chief Executive Officer|\bCEO\b/i : /\bFounder\b|\bPresident\b/i, 'Do not give a portrait the other person’s role.');
    for (const dimension of ['width', 'height']) {
      assert.match(image.getAttribute(dimension) || '', /^\d+$/, `Declare a positive intrinsic ${dimension}.`);
      assert.ok(Number(image.getAttribute(dimension)) > 0);
    }
    assert.equal(image.getAttribute('loading'), 'lazy');
    assert.equal(image.getAttribute('decoding'), 'async');
    portraitAsset(image.getAttribute('src'), person);
    const candidates = portraitCandidates(image, person);
    assert.ok(candidates.includes(image.getAttribute('src')), 'Fallback src is one of the supplied responsive WebPs.');
    const sizes = image.getAttribute('sizes') || '';
    assert.match(sizes, /\(\s*(?:max|min)-width\s*:\s*\d+(?:\.\d+)?px\s*\)/i, 'Use responsive viewport-dependent sizes.');
    assert.match(sizes, /\d+(?:\.\d+)?(?:vw|px|rem)/i, 'Sizes declares a usable responsive image slot.');
    assert.doesNotMatch(sizes, /(?:^|,)\s*(?:auto|0(?:px|vw|rem)?)\s*(?:,|$)/i);
    for (const source of space.querySelectorAll('source')) {
      assert.equal(source.parent.tag, 'picture');
      if (source.hasAttribute('type')) assert.equal(source.getAttribute('type'), 'image/webp');
      portraitCandidates(source, person);
    }
    assert.equal(space.parent.tag, 'figure'); assert.ok(space.parent.hasClass('about-person'));
  }
});

test('accessible captions and professional profiles use the owner-confirmed full names, roles and tenure', () => {
  const root = aboutMarkup(), people = one(root, 'section.about-leadership-section div.about-people');
  for (const person of expectedPeople) {
    const space = one(people, `[data-portrait-for="${person.key}"]`), figure = space.parent;
    const caption = one(figure, 'figcaption');
    assert.equal(figure.getAttribute('aria-labelledby'), person.id);
    const heading = one(caption, `h3#${person.id}`);
    assert.equal(one(root, `#${person.id}`), heading);
    assert.equal(visibleText(heading.innerHTML), person.name);
    assert.equal(caption.parent, figure); assert.ok(caption.start >= space.end, 'Caption stays after/outside the portrait frame.');
    const role = one(figure, '.about-person-role');
    assert.equal(visibleText(role.innerHTML), person.role);
    const profiles = figure.querySelectorAll('p.about-person-profile');
    assert.equal(profiles.length, 2, `${person.name}: exactly two profile paragraphs.`);
    assert.deepEqual(profiles.map(profile => visibleText(profile.innerHTML)), approvedProfiles[person.key], 'Preserve both full approved professional profile paragraphs.');
    const profileText = profiles.map(profile => visibleText(profile.innerHTML)).join(' ');
    assert.ok(profiles[0].start >= role.end, 'Professional profile stays below the role.');
    assert.ok(profileText.length > 0);
    assert.doesNotMatch(visibleText(figure.innerHTML), /\b(?:Dr\.|M\.?D\.?|MBBS|Ph\.?D\.?|board[- ]certified|award[- ]winning|surgeon|cardiologist|physician|graduated|qualifications|degrees?)\b/i, 'No unverified clinical credentials, qualifications or achievements.');
    if (person.key === 'anuroop') {
      assert.match(profileText, /(?:more than|over)\s+16\s+years\s+in\s+Liberia/i, 'Retain the supplied tenure in Liberia.');
      assert.match(profileText, /health(?:care)?\s+sector|healthcare/i);
      assert.match(profileText, /patients?|patient care/i);
    } else {
      assert.doesNotMatch(profileText, /\b(?:\d+\s+years?|tenure|decades?|founded|founder|trained|awards?|achievements?)\b/i, 'Brenda has no supplied tenure, founder status, qualifications or achievements.');
      assert.match(`${visibleText(caption.innerHTML)} ${profileText}`, /Chief Executive Officer|\bCEO\b/);
    }
    for (let node = figure; node; node = node.parent) {
      assert.notEqual(node.getAttribute('aria-hidden'), 'true', 'Names remain exposed to assistive technology.');
      assert.equal(node.hasAttribute('hidden'), false);
    }
  }
  assert.equal(root.querySelectorAll('.about-person-role').length, 2);
  assert.equal(root.querySelectorAll('.about-person-profile').length, 4);
});

test('About adds no unrelated imagery, live form or JavaScript event behavior', () => {
  const root = aboutMarkup();
  assert.equal(root.querySelectorAll('svg, canvas, video, audio, object, embed, iframe, script, link, form, input, button').length, 0);
  for (const imageNode of root.querySelectorAll('img, picture, source')) {
    let frame = imageNode.parent;
    while (frame && !frame.hasClass('about-photo-space')) frame = frame.parent;
    assert.ok(frame, 'All About image markup is confined to one of the two leadership portrait frames.');
  }
  for (const node of root.querySelectorAll('*')) for (const [name, value] of Object.entries(node.attrs)) {
    assert.doesNotMatch(name, /^on/i, 'Static About cards must not add event handlers.');
    if (name === 'style') assert.doesNotMatch(value, /url\s*\(|background-image|image-set\s*\(/i);
    if (name === 'href') assert.doesNotMatch(value, /^\s*(?:javascript|data):/i);
  }
});

test('actual welcome heading, all eight approved paragraphs and contact actions are retained', () => {
  const root = aboutMarkup(), heading = one(root, 'h1');
  assert.equal(visibleText(heading.innerHTML), 'Welcome to GIMS Hospital - Your Health, Our Priority');
  assert.equal(visibleText(one(heading, '.about-title-welcome').innerHTML), 'Welcome to');
  assert.equal(visibleText(one(heading, '.about-title-hospital').innerHTML), 'GIMS Hospital');
  assert.deepEqual(root.querySelectorAll('p').filter(node => !insidePerson(node)).map(node => visibleText(node.innerHTML)), approvedParagraphs);
  assert.deepEqual(root.querySelectorAll('h2').map(node => visibleText(node.innerHTML)), ['Our Vision and Mission', 'Our leadership', 'State-of-the-Art Facilities', 'Why Choose GIMS Hospital?']);
  const actions = root.querySelectorAll('a');
  assert.deepEqual(actions.map(node => node.getAttribute('href')), ['#/contact', '#/contact', '#/contact']);
  assert.deepEqual(actions.map(node => visibleText(node.innerHTML)), ['Contact GIMS Hospital ↗', 'Talk to the patient desk ↗', 'Contact GIMS Hospital ↗']);
});

test('actual homepage and remaining route source remain free of About-only portraits', () => {
  const html = renderActual('home'), root = parseMarkup(html); one(root, 'main.home-page');
  assert.equal(root.querySelectorAll('.about-story, .about-people, .about-person, .about-photo-space, .about-person-role, .about-person-profile, [data-portrait-for], #about-anuroop-name, #about-brenda-name').length, 0);
  assert.doesNotMatch(visibleText(html), /Anuroop Hector Gomez|Anuroop H Gomez|\bBrenda\b/);
  assert.doesNotMatch(html, /gims-(?:anuroop|brenda)-portrait|Anuroop Hector Gomez|Brenda Anuroop Gomez/i, 'No leadership portrait src, srcset or alt is added to home.');
  assert.doesNotMatch(rawSource.slice(boundary), /gims-(?:anuroop|brenda)-portrait|about-photo-space|data-portrait-for|about-(?:anuroop|brenda)-name/i, 'Other route source must not acquire About-only portrait assets or markup.');
  one(root, 'figure.hospital-photo');
});

test('the dedicated stylesheet is imported once and every new selector is About-scoped', () => {
  assert.equal([...rawSource.matchAll(/^import\s+['"]\.\/about-people\.css['"];?\s*$/gm)].length, 1);
  const { css, rules } = stylesheet(); assert.ok(rules.length > 0);
  for (const rule of rules) for (const selector of selectors(rule)) assert.match(selector, /^\.about-page(?=[\s.:>+~#\[]|$)/, `Do not affect home or other routes: ${selector}`);
  for (const name of ['about-leadership-section', 'about-people', 'about-person', 'about-photo-space']) assert.ok(rules.some(rule => selectors(rule).some(selector => new RegExp(`\\.${name}(?![\\w-])`).test(selector))), `Style .${name}.`);
  css.walkAtRules(rule => assert.ok(!['import', 'font-face'].includes(rule.name.toLowerCase()), 'No new network asset loading.'));
});

test('responsive CSS places cards side by side and stacks them at 900px with smaller cards at 560px', () => {
  const { rules } = stylesheet(), allRules = layoutRules(rules), root = aboutMarkup(), people = one(root, '.about-people'), person = people.querySelectorAll('.about-person')[0];
  const desktopPeople = styleFor(people, allRules), desktopPerson = styleFor(person, allRules);
  const gridPair = desktopPeople.display === 'grid' && /repeat\(\s*2\s*,|(?:1fr|minmax\([^)]*\))\s+(?:1fr|minmax\([^)]*\))/.test(desktopPeople['grid-template-columns'] || '');
  const flexPair = desktopPeople.display === 'flex' && !['column', 'column-reverse'].includes(desktopPeople['flex-direction']);
  assert.ok(gridPair || flexPair, 'Anuroop and Brenda cards sit side by side.');
  assert.ok(rules.some(rule => inMedia(rule, /max-width\s*:\s*900px/i) && selectors(rule).some(selector => /\.about-people(?![\w-])/.test(selector)) && singleColumn(property(rule, 'grid-template-columns'))), 'Provide the <=900px people breakpoint.');
  assert.ok(desktopPerson['grid-template-columns'] && !singleColumn(desktopPerson['grid-template-columns']), 'Desktop cards place portrait beside text.');
  for (const width of [900, 760]) assert.ok(singleColumn(styleFor(people, allRules, { width })['grid-template-columns']), `People stay single-column at ${width}px.`);
  for (const width of [560, 360]) assert.ok(singleColumn(styleFor(person, allRules, { width })['grid-template-columns']), `Cards stack portrait and text at ${width}px.`);
  assert.ok(rules.some(rule => inMedia(rule, /max-width\s*:\s*560px/i) && selectors(rule).some(selector => /\.about-(?:person|photo-space|people)(?![\w-])|figcaption/.test(selector)) && rule.nodes.some(node => node.type === 'decl')), 'Provide small-screen card adjustments at <=560px.');
  const frame = one(root, '.about-photo-space[data-portrait-for="anuroop"]'), caption = one(person, 'figcaption');
  assert.ok(frame.start < caption.start, 'At small sizes, the portrait precedes the caption in document order.');
  for (const width of [560, 360]) {
    const frameStyle = styleFor(frame, allRules, { width }), captionStyle = styleFor(caption, allRules, { width });
    assert.notEqual(frameStyle.position, 'absolute'); assert.notEqual(captionStyle.position, 'absolute', 'Small-screen captions do not overlay portraits.');
    assert.ok(Number(frameStyle.order || 0) <= Number(captionStyle.order || 0), 'Small-screen CSS must not reverse portrait and caption order.');
  }
});

test('portrait frames and images retain the complete photograph in a white 4:5 responsive frame', () => {
  const { rules } = stylesheet(), allRules = layoutRules(rules), root = aboutMarkup();
  const white = value => /^(?:#fff(?:fff)?|white|rgba?\(\s*255[\s,]+255[\s,]+255(?:\s*[,/]\s*1)?\s*\))$/i.test(value || '');
  for (const person of expectedPeople) {
    const frame = one(root, `.about-photo-space[data-portrait-for="${person.key}"]`), image = one(frame, 'img');
    for (const width of [1200, 900, 760, 560, 360]) for (const reducedMotion of [false, true]) for (const interactive of [false, true]) {
      const options = { width, reducedMotion, interactive }, frameStyle = styleFor(frame, allRules, options), imageStyle = styleFor(image, allRules, options);
      assert.match(frameStyle['aspect-ratio'] || '', /^4\s*\/\s*5$/, 'Reserve a 4:5 frame before the image loads.');
      assert.ok(white(frameStyle.background || frameStyle['background-color']), 'A white portrait background preserves the supplied full frame.');
      assert.equal(imageStyle.display, 'block');
      assert.equal(imageStyle.width, '100%'); assert.equal(imageStyle.height, '100%');
      assert.equal(imageStyle['object-fit'], 'contain', 'Never crop the supplied portrait with cover or zoom.');
      assert.ok(!imageStyle.transform || imageStyle.transform === 'none', 'Do not zoom, rotate or translate the portrait image.');
      assert.ok(!imageStyle['clip-path'] || imageStyle['clip-path'] === 'none', 'Do not clip the supplied portrait.');
      for (const nodeStyle of [frameStyle, imageStyle]) {
        assert.notEqual(nodeStyle.display, 'none'); assert.notEqual(nodeStyle.visibility, 'hidden');
        assert.ok(nodeStyle.opacity === undefined || Number(nodeStyle.opacity) > 0);
      }
    }
  }
});

test('cards and portrait frames have visible borders and shadows with restrained card-only hover motion', () => {
  const { rules } = stylesheet(), allRules = layoutRules(rules), root = aboutMarkup();
  for (const node of root.querySelectorAll('.about-person, .about-photo-space')) {
    const style = styleFor(node, allRules);
    const border = style.border || `${style['border-width'] || ''} ${style['border-style'] || ''} ${style['border-color'] || ''}`;
    assert.match(border, /\b(?:solid|double)\b/, 'Cards and frames retain visible blue/white borders.');
    assert.doesNotMatch(border, /(?:^|\s)(?:none|0(?:px|rem|em)?)(?:\s|$)/);
    assert.ok(style['box-shadow'] && style['box-shadow'] !== 'none', 'Cards and frames have a subtle shadow.');
  }
  for (const card of root.querySelectorAll('.about-person')) {
    const resting = styleFor(card, allRules), hovered = styleFor(card, allRules, { interactive: true });
    assert.match(resting.transition || '', /(?:^|[,\s])transform(?:[,\s]|$)/);
    assert.match(resting.transition || '', /(?:^|[,\s])box-shadow(?:[,\s]|$)/);
    assert.ok(hovered.transform && hovered.transform !== 'none', 'Cards, not photographs, have a restrained hover transform.');
    assert.notEqual(hovered['box-shadow'], resting['box-shadow'], 'Hover subtly changes the card shadow.');
  }
});

test('portrait styling cannot add URL imagery, generated text or CSS silhouettes', () => {
  const { text, css, rules } = stylesheet();
  assert.doesNotMatch(text.replace(/\/\*[\s\S]*?\*\//g, ''), /url\s*\(|image-set\s*\(|(?:cross-fade|image)\s*\(/i, 'The About-only sheet must not load substitute images.');
  css.walkDecls(declaration => {
    if (declaration.prop.toLowerCase() === 'background-image') assert.equal(cleanValue(declaration.value), 'none', 'Use accessible img markup, not background imagery.');
    if (declaration.prop.toLowerCase() === 'content') assert.match(cleanValue(declaration.value), /^(?:none|normal|""|'')$/, 'Do not generate initials, silhouettes or text using CSS.');
    assert.doesNotMatch(declaration.prop, /^(?:mask(?:-image)?|-webkit-mask(?:-image)?)$/i, 'No CSS portrait masks.');
  });
  for (const rule of rules) for (const selector of selectors(rule)) {
    assert.doesNotMatch(selector, /\.about-photo-space(?:::{0,1}(?:before|after)|[^,]*::?(?:before|after)\b)/, 'Portrait frames and descendants must not gain drawable substitute pseudo-elements.');
  }
});

test('reduced motion disables card transitions and hover transforms while leaving portraits and names visible', () => {
  const { rules } = stylesheet(), allRules = layoutRules(rules), root = aboutMarkup();
  assert.ok(rules.some(rule => reduced(rule) && cleanValue(property(rule, 'transition')) === 'none'), 'Explicitly disable transitions for reduced motion.');
  const nodes = root.querySelectorAll('.about-story, .about-people, .about-person, .about-photo-space, .about-person-role, .about-person-profile, figcaption, img, picture');
  for (const width of [1200, 900, 560, 360]) for (const node of nodes) {
    const normal = styleFor(node, allRules, { width, interactive: true });
    const quiet = styleFor(node, allRules, { width, reducedMotion: true, interactive: true });
    if (normal.transition && normal.transition !== 'none') assert.equal(quiet.transition, 'none', `Disable ${node.tag}.${node.attrs.class || ''} transitions.`);
    if (normal.animation && normal.animation !== 'none') assert.equal(quiet.animation, 'none', 'No persistent animation in reduced motion.');
    if (node.hasClass('about-person') && normal.transform && normal.transform !== 'none') assert.equal(quiet.transform, 'none', 'Reduced motion disables the card hover transform.');
    assert.notEqual(quiet.display, 'none'); assert.notEqual(quiet.visibility, 'hidden'); assert.notEqual(quiet.visibility, 'collapse');
    assert.notEqual(quiet['content-visibility'], 'hidden'); assert.ok(quiet.opacity === undefined || Number(quiet.opacity) > 0, 'Reduced-motion content must not stay transparent.');
    assert.doesNotMatch(quiet.transform || '', /scale(?:X|Y)?\(\s*0\s*\)|translate(?:X|Y)?\([^)]*-?\d{3,}(?:vw|vh|%)/i, 'Do not hide reduced-motion content offscreen.');
    if (node.tag === 'figcaption') assert.notEqual(quiet.position, 'absolute', 'Captions must stay outside the portrait, not overlays.');
  }
  for (const rule of baseRules(rules)) assert.notEqual(cleanValue(property(rule, 'opacity')), '0', 'Static content starts visible; no JS reveal dependency.');
});
