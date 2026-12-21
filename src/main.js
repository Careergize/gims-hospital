import './styles.css';
import './home.css';
import './home-photo.css';
import './about-people.css';
import './insurance.css';
import './navigation.css';
import { insuranceDeskPage } from './insurance.js';
import { pageMetadata, renderHead } from '../shared/seo.mjs';
import { approvedInsuranceProviders } from '../shared/insurance.mjs';
import { careersPage, adminCareersPage, adminLoginPage, bindCareersPage, bindAdminCareersPage, bindAdminLoginPage } from './careers.js';
import { departments } from '../shared/departments.mjs';
import { CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL, contactServices } from '../shared/contact.mjs';

const BRAND = {
  phone: '+231 880 148 888',
  whatsapp: '+231 770 333 111',
  email: 'info@gimshealth.org',
  address: 'Sophie Community, Beachside, Congo Town, Monrovia, Liberia'
};
const emergencyNumbers = `${BRAND.phone} · ${BRAND.whatsapp}`;

const SOCIALS = {
  facebook: 'https://www.facebook.com/p/GIMS-Hospital-100082754211650/',
  instagram: 'https://www.instagram.com/gimshospitalliberia/',
  whatsapp: 'https://wa.me/231770333111'
};

const facilities = [
  ['Operation Theatre', 'Modern sterile surgical suites, anesthesia workstations, and continuous vital monitoring.', 'OT'],
  ['ICU Beds', '24/7 critical care monitoring and a team prepared for complex patient needs.', 'ICU'],
  ['Private Rooms', 'Comfortable, calm en-suite rooms for focused recovery and family reassurance.', 'PR'],
  ['General Wards', 'Clean, spacious, well-ventilated wards designed around patient dignity.', 'GW'],
  ['Emergency & Trauma', 'Immediate stabilization and urgent care, day or night.', 'ER'],
  ['In-house Pharmacy', 'Reliable access to essential medicines, open 24/7.', 'RX'],
  ['Ambulance & Triage Bay', 'A clear handoff from first response to the right care team.', 'AM'],
  ['Wellness Suite', 'Preventive screening that makes staying well more actionable.', 'WS'],
  ['Insurance Lounge', 'Direct-billing support and medical coordination for partners.', 'IN']
];

const careCoordinates = [
  ...facilities.slice(0, 6),
  ['Medical Insurance Desk', 'Support with insurance enquiries, direct billing, and care coordination.', 'IN']
];

const labServices = ['Biochemistry', 'Hematology', 'Immunology', 'Microbiology', 'Virology', 'Blood Banking', 'Pathology', 'Rapid tests', 'Preventive health panels'];
const scanServices = ['Ultrasound', 'Echocardiogram', 'Doppler Test'];

const getPath = () => {
  const raw = window.location.hash?.startsWith('#/') ? window.location.hash.slice(1) : (window.location.pathname || '/');
  return raw.split('?')[0].replace(/\/+$/, '') || '/';
};

const navigate = (path) => { window.history.pushState({}, '', path); render(); window.scrollTo(0, 0); };
const icon = (name) => ({ arrow: '↗', phone: '⌕', whatsapp: '◌', clock: '◷', shield: '✦', pulse: '∿', menu: '☰', close: '×', check: '✓' }[name] || '•');
const logo = () => `<a class="brand" href="#/" aria-label="GIMS Hospital home"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="GIMS Hospital" /></a>`;
const phoneLink = (label = BRAND.phone) => `<a href="tel:+231880148888">${label}</a>`;
const whatsappLink = (label = 'WhatsApp') => `<a href="https://wa.me/231770333111" target="_blank" rel="noreferrer">${label}</a>`;
const pill = (text, tone = '') => `<span class="pill ${tone}">${text}</span>`;

const departmentIcons = {
  'General Medicine': '<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6M18.1 16.8v4.2M16 18.9h4.2"/>',
  Cardiology: '<path class="icon-fill" d="M12 20.8S4.1 16 4.1 9.7A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.9 1.9c0 6.3-7.9 11.1-7.9 11.1Z"/><path class="icon-line ecg-path" d="M3 12h3.2l1.5-3.1 2.1 6.2 2.1-4.2 1.3 2.1H21"/>',
  'OB-GYN': '<path class="icon-fill" d="M12 4.1a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4ZM8.2 14.5a3.8 3.8 0 0 1 7.6 0v5.4H8.2v-5.4Z"/><path class="icon-line" d="M12 10.5v4.4M9.4 17.5h5.2M17.2 13.8h2.3M18.4 12.7v2.2"/>',
  Pediatrics: '<path class="icon-fill" d="M12 4.1a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6.2 20.4a5.8 5.8 0 0 1 11.6 0H6.2Z"/><path class="icon-line" d="M9.5 8.7h.1M14.4 8.7h.1M9.4 10.2c1.6 1.1 3.6 1.1 5.2 0M5 6.2l1.7 1.2M19 6.2l-1.7 1.2"/>',
  Physiotherapy: '<path class="icon-fill" d="M15.1 4.6a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0ZM8.2 10.2l4.3 1.8 3.8-2.3 1.2 2-4.1 3.1-2.2-.8-1.4 6.2H7.3l2-7.3-3.2-1.4 1-2.1 1.1.5Z"/><path class="icon-line" d="M15.3 15.4 20 19.8M13.1 14l-3.8 4.4M17.4 7.1l2.7-2.2"/>',
  Surgery: '<path class="icon-fill" d="m5.1 18.2 8.5-8.5 2.1 2.1-8.5 8.5H5.1v-2.1ZM14.8 8.5l1.7-1.7 2.8 2.8-1.7 1.7-2.8-2.8Z"/><path class="icon-line" d="M16.8 4.4v4.1M14.8 6.4h4M4 12.7h4M6 10.7v4"/>',
  Oncology: '<path class="icon-line" d="M8.1 4.2c4.2 1.5 3.6 4.3 0 5.8s-4.2 4.3 0 5.8 4.2 4.3 0 5.8M15.9 4.2c-4.2 1.5-3.6 4.3 0 5.8s4.2 4.3 0 5.8-4.2 4.3 0 5.8M8.3 6.2h7.4M7.1 9.1h9.8M7.1 14.9h9.8M8.3 17.8h7.4"/><path class="icon-fill ribbon-fill" d="m5.1 5.1 3.4 2.7-1.2 4.1-2.2-1.7-2.2 1.7-1.2-4.1 3.4-2.7Z"/> ',
  Radiology: '<path class="icon-fill" d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3.2a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Z"/><path class="icon-line" d="M12 6.7v10.6M6.7 12h10.6"/>',
  Internist: '<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6"/>',
  Orthopedic: '<path class="icon-fill" d="M8.2 5.2a2.7 2.7 0 1 0-3.8 3.8l7.6 7.6a2.7 2.7 0 1 0 3.8-3.8L8.2 5.2Z"/><path class="icon-line" d="m14.1 5.1 2.2-2.2M17.4 7.3l2.2-2.2M5.9 16.7l-2.2 2.2M9.2 18.9 7 21.1"/>'
};
const departmentIcon = (name) => `<svg class="department-icon-svg" viewBox="0 0 24 24" role="img" aria-label="${name} icon" focusable="false">${departmentIcons[name] || departmentIcons['General Medicine']}</svg>`;
const departmentCard = ([name, copy, number]) => `<article class="department-detail department-card"><a href="#/enquiry/doctor?department=${encodeURIComponent(name)}"><div class="department-accent"></div><div class="department-card-top"><span class="department-number">${number}</span><span class="department-watermark" aria-hidden="true"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="" /></span></div><div class="department-icon-badge">${departmentIcon(name)}</div><div class="department-card-content"><h2>${name}</h2><p>${copy}</p><span class="department-card-link">Learn more <span class="department-arrow" aria-hidden="true">→</span></span></div></a></article>`;

function header(path = getPath()) {
  return `<div class="topline"><div class="container topline-inner"><span><span class="live-dot"></span> Open 24/7, 365 days</span><span class="topline-note">Trusted care in Monrovia, Liberia</span><span class="topline-contact">Emergency: ${emergencyNumbers}</span></div></div>
  <header class="site-header"><div class="container nav-wrap">${logo()}<nav class="main-nav" aria-label="Primary navigation">${[['/', 'Home'], ['/about', 'About Us'], ['/departments', 'Departments'], ['/diagnostics', 'Diagnostics'], ['/insurance', 'Insurance Desk'], ['/facility', 'Facility'], ['/news', 'News'], ['/careers', 'Careers'], ['/contact', 'Contact']].map(([href, label]) => `<a class="${path === href ? 'active' : ''}" href="#${href}">${label}</a>`).join('')}</nav><div class="nav-actions"><a class="icon-link" href="tel:+231880148888" title="Call GIMS">${icon('phone')}</a><a class="icon-link" href="https://wa.me/231770333111" target="_blank" rel="noreferrer" title="WhatsApp GIMS">${icon('whatsapp')}</a><a class="button button-small" href="#/enquiry/doctor">Send an enquiry ${icon('arrow')}</a></div><button class="mobile-menu" aria-label="Open menu">${icon('menu')}</button></div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container footer-grid"><div><div class="footer-brand">${logo()}<p>Compassionate care. Close to home.</p></div><p class="muted">Gomez Institute of Medical Sciences is building a more accessible standard of care for Monrovia and Liberia.</p></div><div><div class="footer-label">Explore</div><a href="#/about">About GIMS</a><a href="#/departments">Our departments</a><a href="#/diagnostics">Advanced diagnostics</a><a href="#/insurance">Insurance Desk</a><a href="#/facility">Our facility</a></div><div><div class="footer-label">Patient desk</div><a href="#/enquiry/doctor">Doctor enquiry</a><a href="#/enquiry/labs">Labs enquiry</a><a href="#/enquiry/scan">Scan enquiry</a><a href="#/contact">Contact us</a></div><div><div class="footer-label">Reach us</div><p>${BRAND.address}</p><p>${phoneLink()}<br/>${whatsappLink(BRAND.whatsapp)}<br/><a href="mailto:${BRAND.email}">${BRAND.email}</a></p><p class="muted">Open 24/7, 365 days</p><div class="footer-social-block"><div class="footer-label">Follow GIMS</div><div class="footer-social-links"><a href="${SOCIALS.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${SOCIALS.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${SOCIALS.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a></div></div></div></div><div class="container footer-bottom"><span>© 2026 GIMS Hospital. Built for better access to care.</span><a href="#/admin">Staff workspace ↗</a></div></footer><div class="floating-actions"><a class="float-button whatsapp" href="${SOCIALS.whatsapp}" target="_blank" rel="noreferrer"><span>${icon('whatsapp')}</span><small>WhatsApp</small></a><a class="float-button call" href="tel:+231880148888"><span>${icon('phone')}</span><small>24/7 Call</small></a></div>`;
}

function pageIntro(kicker, title, copy, action = '') { return `<section class="page-intro"><div class="container intro-grid"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="lede">${copy}</p>${action}</div><div class="intro-aside">${pill('GIMS / MONROVIA', 'blue')}<div class="aside-line"></div><span>Modern healthcare, close to home.</span></div></div></section>`; }
function sectionHead(kicker, title, copy, action = '') { return `<div class="section-head"><div><div class="eyebrow">${kicker}</div><h2>${title}</h2></div><div class="section-head-copy"><p>${copy}</p>${action}</div></div>`; }
function ctaRow(primary = '#/enquiry/doctor', label = 'Send an enquiry') { return `<div class="cta-row"><a class="button" href="${primary}">${label} ${icon('arrow')}</a><a class="text-link" href="#/contact">Talk to the patient desk ${icon('arrow')}</a></div>`; }

const careChoices = {
  doctor: {
    kicker: '01 / Doctor enquiry',
    title: `Care across ${departments.length} departments.`,
    copy: 'From everyday medicine and heart health to women’s health, children’s care, rehabilitation, oncology, and surgery. Choose your department in the enquiry form, or ask our patient desk to guide you.',
    tags: departments.map(([name]) => name),
    catalogueLabel: 'Explore all departments',
    catalogueRoute: '#/departments',
    action: 'Send a doctor enquiry',
    route: '#/enquiry/doctor'
  },
  labs: {
    kicker: '02 / Laboratory enquiry',
    title: `${labServices.length} laboratory service categories.`,
    copy: 'From routine blood tests to specialist testing and preventive screening. Explore the categories below and tell us which test you need. All testing is at GIMS Hospital; home sample collection is not available.',
    tags: [...labServices],
    catalogueLabel: 'Explore laboratory services',
    catalogueRoute: '#/diagnostics',
    action: 'Send a labs enquiry',
    route: '#/enquiry/labs'
  },
  scan: { kicker: '03 / Scan enquiry', title: 'Plan your imaging visit.', copy: 'Choose your scan and preferred visit window. Our team will follow up with availability and preparation guidance.', tags: ['Ultrasound', 'Echocardiogram', 'Doppler'], action: 'Send a scan enquiry', route: '#/enquiry/scan' }
};

function careChoice(type) {
  const choice = careChoices[type] || careChoices.doctor;
  const catalogueLink = choice.catalogueRoute
    ? `<a class="choice-catalogue-link" href="${choice.catalogueRoute}">${choice.catalogueLabel} ${icon('arrow')}</a>`
    : '';
  return `<span class="choice-kicker">${choice.kicker}</span><h3>${choice.title}</h3><p>${choice.copy}</p><div class="choice-tags">${choice.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>${catalogueLink}<a class="button button-light choice-action" href="${choice.route}">${choice.action} ${icon('arrow')}</a>`;
}

const HOSPITAL_PHOTO = {
  small: '/manus-storage/public/gims-hospital-exterior-640_b8b72eb1.webp',
  medium: '/manus-storage/public/gims-hospital-exterior-1024_629d210b.webp',
  large: '/manus-storage/public/gims-hospital-exterior-1680_f582e3e0.webp'
};

function home() {
  return `<main class="home-page">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="pulse-mini">${icon('pulse')}</span> Modern healthcare in Monrovia</div>
          <h1 class="hero-tagline">Compassionate care. <em>Close to home.</em></h1>
          <p class="hero-lede">GIMS Hospital brings trusted doctors, advanced diagnostics, and 24/7 support together in Congo Town.</p>
          <div class="cta-row hero-actions">
            <a class="button" href="#/enquiry/doctor">Appointment enquiry ${icon('arrow')}</a>
            <a class="button button-outline" href="tel:+231880148888">Call the patient desk ${icon('phone')}</a>
          </div>
          <a class="hero-whatsapp text-link" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">Prefer to message? WhatsApp GIMS ${icon('arrow')}</a>
        </div>
        <figure class="hospital-photo" aria-labelledby="hospital-photo-caption">
          <div class="hospital-photo-topline"><span class="eyebrow">GIMS Hospital / Monrovia</span><span class="photo-open"><span class="photo-live-dot" aria-hidden="true"></span>Open 24/7</span></div>
          <div class="hospital-photo-frame">
            <picture><img src="${HOSPITAL_PHOTO.large}" srcset="${HOSPITAL_PHOTO.small} 640w, ${HOSPITAL_PHOTO.medium} 1024w, ${HOSPITAL_PHOTO.large} 1680w" sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1280px) 52vw, 640px" alt="GIMS Hospital's blue exterior in Monrovia, showing the hospital sign and main entrance" width="1680" height="944" loading="eager" decoding="async" fetchpriority="high" /></picture>
          </div>
          <figcaption id="hospital-photo-caption"><div><strong>Your hospital. Close to home.</strong><span>Sophie Community · Beachside · Congo Town</span></div><a href="#/contact">Find GIMS ${icon('arrow')}</a></figcaption>
        </figure>
      </div>
      <div class="container hero-lower-row">
        <div class="hero-quick-links" aria-label="Quick patient actions">
          <a class="hero-quick-link" href="#/enquiry/doctor"><span>01</span><strong>Plan a visit</strong><small>Doctor appointment enquiry</small></a>
          <a class="hero-quick-link" href="#/diagnostics"><span>02</span><strong>Find a service</strong><small>Explore diagnostics</small></a>
          <a class="hero-quick-link" href="#/contact"><span>03</span><strong>Find GIMS</strong><small>Congo Town, Monrovia</small></a>
        </div>
        <div class="hero-footnote"><span>${icon('shield')}</span><span>Patient-first care, every hour of every day.</span></div>
      </div>
    </section>
    <section class="section home-care-section" aria-labelledby="home-care-title">
      <div class="container">
        <aside class="hero-panel care-selector" aria-label="Choose a care service">
          <div class="care-selector-heading">
            <div class="hero-panel-top"><span class="eyebrow">Your care, coordinated</span>${pill('24/7 EMERGENCY', 'coral')}</div>
            <div class="selector-brand"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="GIMS Hospital" width="1536" height="648" /></div>
            <h2 id="home-care-title">How can we help you today?</h2>
            <p class="selector-intro">Choose your service. We’ll help with the next step.</p>
          </div>
          <div class="care-selector-interaction">
            <div class="service-tabs" role="group" aria-label="Choose an enquiry type">
              <button class="service-tab" type="button" data-care-type="doctor" aria-pressed="true" aria-controls="care-choice">Doctor</button>
              <button class="service-tab" type="button" data-care-type="labs" aria-pressed="false" aria-controls="care-choice">Laboratory</button>
              <button class="service-tab" type="button" data-care-type="scan" aria-pressed="false" aria-controls="care-choice">Scans</button>
            </div>
            <div id="care-choice" class="care-choice" aria-live="polite" aria-atomic="true">${careChoice('doctor')}</div>
            <div class="hero-panel-bottom"><div><strong>${emergencyNumbers}</strong><span>24/7 emergency & patient desk</span></div><a href="tel:+231880148888" class="circle-arrow" aria-label="Call GIMS emergency contacts">${icon('arrow')}</a></div>
          </div>
        </aside>
      </div>
    </section>
    <section class="trust-strip"><div class="container trust-items">${[['24/7', 'Emergency access'], [String(facilities.length), 'Facility services'], [String(departments.length), 'Focused departments'], ['Monrovia', 'Congo Town, Liberia']].map(([num, label]) => `<div class="trust-item"><strong>${num}</strong><span>${label}</span></div>`).join('')}</div></section>
    <section class="section journey-section">
      <div class="container">
        <div class="journey-block">
          <div class="journey-intro"><div class="eyebrow">Your care journey</div><h2>Three clear steps to your next visit.</h2></div>
          <div class="journey-steps">
            <div class="journey-step"><span class="journey-step-number">01</span><div><strong>Choose a service</strong><span>Tell us whether you need a doctor, lab, or scan enquiry.</span></div></div>
            <div class="journey-step"><span class="journey-step-number">02</span><div><strong>Share the basics</strong><span>Give our team the details needed to understand your request.</span></div></div>
            <div class="journey-step"><span class="journey-step-number">03</span><div><strong>Hear from GIMS</strong><span>Our patient desk follows up by phone, email, or WhatsApp.</span></div></div>
          </div>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="container">
        ${sectionHead('Why GIMS', 'Care that feels easier to navigate.', 'A connected hospital experience, shaped around clarity, access, and the person in front of us.')}
        <div class="value-grid home-value-grid">
          ${[['01', 'Patient-first care', 'Clear information and a welcoming team before, during, and after your visit.'], ['02', '24/7 accessibility', 'A responsive hospital team when care cannot wait.'], ['03', 'Advanced diagnostics', 'Laboratory and imaging services that help care move forward.'], ['04', 'Compassionate team', 'Thoughtful clinical practice with dignity at every step.']].map(([n, title, copy]) => `<div class="value-card"><span>${n}</span><h3>${title}</h3><p>${copy}</p></div>`).join('')}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        ${sectionHead('Our departments', 'Specialist care, with a human rhythm.', 'Explore focused departments and take the next step with the right team.', '<a class="text-link" href="#/departments">See all departments '+icon('arrow')+'</a>')}
        <div class="department-grid home-departments">${departments.map(([name, copy, n]) => `<a class="department-card" href="#/enquiry/doctor?department=${encodeURIComponent(name)}"><span>${n}</span><strong>${name}</strong><p>${copy}</p><span class="card-link">Doctor enquiry ${icon('arrow')}</span></a>`).join('')}<a class="department-card" href="#/diagnostics"><span>LAB / SCAN</span><strong>Diagnostics</strong><p>Hospital-based laboratory testing and imaging for your next step in care.</p><span class="card-link">Explore diagnostics ${icon('arrow')}</span></a></div>
      </div>
    </section>
    <section class="section soft"><div class="container split-section"><div>${sectionHead('Care coordinates', 'More capability. Less distance.', 'From emergency stabilization to preventive screening, GIMS is designed to make the care journey feel more connected.')}${ctaRow('#/facility', 'Explore our facility')}</div><div class="coordinates-card"><div class="coordinate-header"><span class="eyebrow">At a glance</span><span class="status-chip"><span class="live-dot"></span> Ready</span></div><div class="coordinate-list">${careCoordinates.map(([title, copy, code]) => `<div class="coordinate-row"><span class="code">${code}</span><div><strong>${title}</strong><span>${copy}</span></div>${icon('arrow')}</div>`).join('')}</div></div></div></section>
    <section class="section diagnostics-band"><div class="container diagnostics-grid"><div><div class="eyebrow">Advanced diagnostics</div><h2>Answers that help care move forward.</h2><p>On-site laboratory and imaging services designed to support a clearer clinical picture.</p>${ctaRow('#/diagnostics', 'Explore diagnostics')}</div><div class="diag-list"><div><span>01 / Laboratory</span><strong>Biochemistry · Hematology · Pathology</strong></div><div><span>02 / Imaging</span><strong>Ultrasound · Echo · Doppler</strong></div></div></div></section>
    <section class="section"><div class="container split-section insurance-section"><div><div class="eyebrow">Insurance & corporate desk</div><h2>Care coordination that respects your cover.</h2><p>Our team supports direct billing and medical coordination for local and international partners.</p><a class="text-link" href="#/insurance">Talk to our insurance desk ${icon('arrow')}</a></div><div class="insurance-list">${approvedInsuranceProviders.map((name) => `<span>${name}</span>`).join('')}</div></div></section>
    <section class="section soft faq-section">
      <div class="container faq-layout">
        <div class="faq-intro"><div class="eyebrow">Before you visit</div><h2>A little clarity goes a long way.</h2><p>Helpful answers for planning your first visit.</p><a class="text-link" href="#/contact">Ask the patient desk ${icon('arrow')}</a></div>
        <div class="faq-list">
          <details class="faq-item"><summary>Is an enquiry a confirmed appointment?<span class="faq-plus" aria-hidden="true">+</span></summary><p>No. An enquiry shares your preferred service, date, and time with GIMS. Our team follows up to coordinate your visit; your appointment is not confirmed by submitting the form.</p></details>
          <details class="faq-item"><summary>Where are lab tests conducted?<span class="faq-plus" aria-hidden="true">+</span></summary><p>All laboratory tests are conducted at GIMS Hospital in Sophie Community, Beachside, Congo Town. Home sample collection is not available.</p></details>
          <details class="faq-item"><summary>How do I contact GIMS for urgent care?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Use either emergency contact number: <a href="tel:+231880148888">+231 880 148 888</a> or <a href="tel:+231770333111">+231 770 333 111</a>. Do not wait for an online enquiry response for urgent care.</p></details>
          <details class="faq-item"><summary>Can you help with insurance?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Contact our insurance and corporate desk before your visit to discuss your cover and direct-billing coordination. Benefits and eligibility should be confirmed with your insurer.</p></details>
        </div>
      </div>
    </section>
    <section class="location-banner"><div class="container location-inner"><div><div class="eyebrow">Find your way to care</div><h2>Sophie Community, Beachside, Congo Town.</h2><p>${BRAND.address}</p></div><div class="location-actions"><a class="button button-light" href="tel:+231880148888">Call ${icon('arrow')}</a><a class="button button-ghost-light" href="https://wa.me/231770333111" target="_blank" rel="noreferrer">WhatsApp ${icon('arrow')}</a><a class="button button-ghost-light" href="https://maps.google.com/?q=Sophie+Community+Beachside+Congo+Town+Monrovia+Liberia" target="_blank" rel="noreferrer">Directions ${icon('arrow')}</a></div></div></section>
    <nav class="mobile-care-bar" aria-label="Quick patient contact"><a class="mobile-enquiry" href="#/enquiry/doctor"><span aria-hidden="true">${icon('arrow')}</span>Enquire</a><a class="mobile-call" href="tel:+231880148888"><span aria-hidden="true">${icon('phone')}</span>Call</a><a class="mobile-whatsapp" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${icon('whatsapp')}</span>WhatsApp</a></nav>
  </main>`;
}
function about() {
  return `<main class="about-page">
    ${pageIntro('About GIMS Hospital', '<span class="about-title-welcome">Welcome to </span><span class="about-title-hospital">GIMS Hospital</span><span class="about-title-promise"><span class="about-title-separator" aria-hidden="true"> - </span>Your Health, <em>Our Priority</em></span>', 'At GIMS Hospital, we believe that exceptional healthcare is a fundamental right for everyone.', ctaRow('#/contact', 'Contact GIMS Hospital'))}
    <section class="section">
      <div class="container about-intro">
        <div>
          <div class="eyebrow">Established in 2022</div>
          <p class="large-copy">Established in 2022, our private hospital is dedicated to providing world-class medical services tailored to meet the diverse needs of our community.</p>
          <p>Managed by a team of highly skilled expatriate doctors, we pride ourselves on delivering compassionate care backed by advanced medical technology and state-of-the-art facilities.</p>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="container about-intro">
        <div>
          <div class="eyebrow">What guides us</div>
          <h2>Our Vision and Mission</h2>
          <p>Our vision is to be a beacon of hope and healing in the healthcare landscape. We strive to create an environment where patients feel valued, respected, and cared for. Our mission is simple: to provide comprehensive healthcare solutions that enhance the quality of life for our patients while ensuring their comfort and safety at every step of their journey with us.</p>
        </div>
      </div>
    </section>
    <section class="section about-leadership-section" aria-labelledby="about-leadership-title">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">The people behind GIMS</div><h2 id="about-leadership-title">Our leadership</h2></div></div>
        <div class="about-people">
          <figure class="about-person" aria-labelledby="about-anuroop-name">
            <div class="about-photo-space" data-portrait-for="anuroop"><img src="/manus-storage/public/gims-anuroop-portrait-480_ceb5c85d.webp" srcset="/manus-storage/public/gims-anuroop-portrait-240_b324a4e3.webp 240w, /manus-storage/public/gims-anuroop-portrait-480_ceb5c85d.webp 480w" sizes="(max-width: 560px) 180px, 220px" width="480" height="648" alt="Anuroop Hector Gomez, Founder and President of GIMS Hospital" loading="lazy" decoding="async" /></div>
            <figcaption>
              <h3 id="about-anuroop-name">Anuroop Hector Gomez</h3>
              <span class="about-person-role">Founder / President</span>
              <p class="about-person-profile">Anuroop Hector Gomez is the Founder and President of GIMS Hospital. He has spent more than 16 years in Liberia and is committed to helping shape the country’s healthcare sector.</p>
              <p class="about-person-profile">His vision for GIMS is to improve access to quality medical treatment and put patient wellbeing at the centre of care. His focus is on supporting experienced medical professionals and modern facilities that help deliver compassionate, patient-centred treatment.</p>
            </figcaption>
          </figure>
          <figure class="about-person" aria-labelledby="about-brenda-name">
            <div class="about-photo-space" data-portrait-for="brenda"><img src="/manus-storage/public/gims-brenda-portrait-480_bf8e51b5.webp" srcset="/manus-storage/public/gims-brenda-portrait-240_0532e4d6.webp 240w, /manus-storage/public/gims-brenda-portrait-480_bf8e51b5.webp 480w" sizes="(max-width: 560px) 180px, 220px" width="480" height="600" alt="Brenda Anuroop Gomez, Chief Executive Officer of GIMS Hospital" loading="lazy" decoding="async" /></div>
            <figcaption>
              <h3 id="about-brenda-name">Brenda Anuroop Gomez</h3>
              <span class="about-person-role">Chief Executive Officer (CEO)</span>
              <p class="about-person-profile">Brenda Anuroop Gomez serves as Chief Executive Officer of GIMS Hospital, providing executive leadership for the organisation.</p>
              <p class="about-person-profile">Her role supports the hospital’s commitment to quality medical services and a positive patient experience. She focuses on supporting the GIMS team and keeping patient needs central to how the hospital’s services are organised and delivered.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container about-intro">
        <div>
          <div class="eyebrow">Designed around you</div>
          <h2>State-of-the-Art Facilities</h2>
          <p>From the moment you step into GIMS Hospital, you will notice our commitment to excellence reflected in our state-of-the-art facilities. Designed with patient comfort in mind, our hospital features modern examination rooms, advanced diagnostic equipment, and comfortable waiting areas that create a welcoming atmosphere for all visitors.</p>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="container team-band">
        <div>
          <div class="eyebrow">Compassion meets excellence</div>
          <h2>Why Choose GIMS Hospital?</h2>
          <p>Choosing GIMS Hospital means choosing quality care delivered by professionals who genuinely care about your health. Our expatriate doctors bring diverse expertise from around the globe, ensuring that you receive the best possible treatment based on international standards.</p>
          <p>We invite you to experience the difference at GIMS Hospital—where your health is not just our job; it’s our passion. Whether you’re seeking routine care or specialized treatment, we are here for you every step of the way. Contact us today to learn more about our services or schedule an appointment with one of our dedicated healthcare professionals.</p>
          <p class="large-copy">Your journey towards better health begins here at GIMS Hospital—where compassion meets excellence in healthcare!</p>
          <a class="button" href="#/contact">Contact GIMS Hospital ${icon('arrow')}</a>
        </div>
      </div>
    </section>
  </main>`;
}

function departmentsPage() {
  return `<main>${pageIntro('Our departments', 'Focused expertise. One connected team.', `Explore the ${departments.length} departments at GIMS Hospital and find the right care team for your next visit.`, ctaRow('#/enquiry/doctor', 'Doctor appointment enquiry'))}<section class="section departments-section"><div class="container"><div class="departments-section-intro"><div><div class="eyebrow">Our departments</div><h2>Care designed around the whole patient.</h2></div><p>From everyday care to specialist treatment, each GIMS department brings clinical focus and a human welcome.</p></div><div class="department-page-grid">${departments.map(departmentCard).join('')}</div></div></section></main>`;
}

function diagnostics() {
  return `<main>${pageIntro('Advanced diagnostics', 'Clearer answers, closer to home.', 'Our diagnostic services help doctors and patients make informed next steps, with testing conducted at GIMS Hospital.', ctaRow('#/enquiry/labs', 'Labs appointment enquiry'))}<section class="section"><div class="container diagnostics-detail"><div class="diagnostic-panel blue-panel"><div class="eyebrow">Part A / Laboratory services</div><h2>Laboratory Services</h2><p>From routine screening to specialist support, our laboratory team is here for hospital-based testing and dependable turnaround.</p><div class="tag-cloud">${labServices.map((service) => `<span>${service}</span>`).join('')}</div><a class="button button-light" href="#/enquiry/labs">Labs appointment enquiry ${icon('arrow')}</a></div><div class="diagnostic-panel slate-panel"><div class="eyebrow">Part B / Medical imaging</div><h2>Imaging & scans</h2><p>Plan your visit for ultrasound, echocardiogram, or Doppler testing. Our team will share preparation guidance after your enquiry.</p><div class="scan-list">${scanServices.map((service, i) => `<div><span>0${i+1}</span><strong>${service}</strong><small>Hospital visit · preparation shared by team</small></div>`).join('')}</div><a class="button" href="#/enquiry/scan">Scan appointment enquiry ${icon('arrow')}</a></div></div></section><section class="section soft"><div class="container callout"><div><div class="eyebrow">Before your visit</div><h2>No home sample collection.</h2><p>All laboratory tests are conducted at GIMS Hospital, Sophie Community, Beachside, Congo Town, Monrovia. Send an enquiry and our team will help you prepare.</p></div><a class="text-link" href="#/contact">Ask the patient desk ${icon('arrow')}</a></div></section></main>`;
}

function facility() {
  return `<main>${pageIntro('Our facility', 'Space designed for steady care.', 'A modern hospital environment for urgent moments, planned visits, recovery, and the everyday work of getting well.', ctaRow('#/contact', 'Ask about a facility service'))}<section class="section"><div class="container facility-grid">${facilities.map(([title, copy, code], i) => `<article class="facility-card ${i < 2 ? 'featured' : ''}"><div class="facility-meta"><span>${code}</span><span>0${i+1}</span></div><h2>${title}</h2><p>${copy}</p></article>`).join('')}</div></section></main>`;
}

function news() { const posts = [['Community health outreach', 'A closer look at how GIMS is working with communities around Monrovia to make preventive care more practical.', 'Community'], ['Know your numbers', 'Small, consistent checks can make a meaningful difference. Explore our preventive wellness approach.', 'Awareness'], ['Inside GIMS', 'A behind-the-scenes look at the people and systems preparing our hospital for the next patient.', 'Hospital life']]; return `<main>${pageIntro('News & updates', 'Useful news for healthier days.', 'Hospital updates, community outreach, and practical health awareness from the GIMS team.', ctaRow('#/contact', 'Talk to GIMS'))}<section class="section"><div class="container news-grid">${posts.map(([title, copy, tag], i) => `<article class="news-card"><div class="news-tag">${tag} · 0${i+1}</div><h2>${title}</h2><p>${copy}</p><a class="text-link" href="#/contact">Ask us about this ${icon('arrow')}</a></article>`).join('')}</div></section></main>`; }

function careers() { return careersPage(); }

function contact() {
  const directions = 'https://www.google.com/maps/dir/?api=1&destination=GIMS+Hospital+Sophie+Community+Beachside+Monrovia';
  const shareLocation = 'https://wa.me/?text=Here%20is%20the%20Google%20Maps%20location%20for%20GIMS%20Hospital%20in%20Sophie%20Community%2C%20Beachside%2C%20Monrovia%3A%20https%3A%2F%2Fwww.google.com%2Fmaps%2Fsearch%2F%3Fapi%3D1%26query%3DGIMS%2BHospital%2BSophie%2BCommunity%2BBeachside%2BMonrovia';
  const mapEmbed = 'https://www.google.com/maps?q=GIMS+Hospital+Sophie+Community+Beachside+Congo+Town+Monrovia&output=embed';
  return `<main>
    ${pageIntro('Contact GIMS Hospital', 'We’re Here When You Need Us', 'Reach out to GIMS Hospital for appointments, international insurance inquiries, corporate health services, or 24/7 Walk-In & Emergency Reception in Monrovia.', ctaRow('#/contact', 'Send a message'))}
    <section class="section contact-main-section">
      <div class="container contact-layout contact-layout-new">
        <div class="contact-details">
          <div class="contact-card contact-reception-card">
            <span class="contact-status"><span class="live-dot"></span> Open 24/7</span>
            <div class="eyebrow">Walk-in care</div>
            <h2>24/7 Walk-In & Emergency Reception</h2>
            <p>Our reception team is ready around the clock for walk-in care, outpatient support, diagnostics, and inpatient coordination.</p>
            <div class="contact-detail-list">
              <a class="contact-detail-row" href="tel:+231880148888"><span class="contact-detail-icon">⌕</span><span><small>Emergency contact numbers</small><strong>${emergencyNumbers}</strong></span></a>
              <a class="contact-detail-row" href="https://wa.me/231770333111" target="_blank" rel="noreferrer"><span class="contact-detail-icon">◌</span><span><small>Emergency contact numbers</small><strong>${emergencyNumbers}</strong></span></a>
              <a class="contact-detail-row" href="mailto:info@gimshealth.org"><span class="contact-detail-icon">@</span><span><small>Email</small><strong>info@gimshealth.org</strong></span></a>
            </div>
          </div>
          <div class="contact-card contact-info-card">
            <div class="contact-info-item"><span class="eyebrow">Operating hours</span><strong>Open 24 Hours, 7 Days a Week</strong><p>Walk-in & Emergency Reception, Outpatient, Diagnostics & Inpatient Care</p></div>
            <div class="contact-info-item"><span class="eyebrow">Find GIMS</span><strong>Sophie Community, Beachside, Congo Town</strong><p>Monrovia 1000, Liberia</p></div>
          </div>
        </div>
        <div class="contact-map-card">
          <div class="contact-map-frame"><iframe title="GIMS Hospital location map" src="${mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
          <div class="contact-map-actions"><a class="button" href="${directions}" target="_blank" rel="noreferrer">Get Directions in Google Maps ${icon('arrow')}</a><a class="button button-outline" href="${shareLocation}" target="_blank" rel="noreferrer">Share Location via WhatsApp ${icon('arrow')}</a></div>
          <div class="landmark-note"><span class="map-pin">+</span><div><strong>Landmark & Access Note</strong><p>Located in Sophie Community along the Beachside road in Congo Town. From Tubman Boulevard, turn toward the beachside at the Sophie junction and follow the signs to GIMS Hospital.</p></div></div>
        </div>
      </div>
    </section>
    <section class="section soft contact-inquiry-section"><div class="container contact-inquiry-wrap">
      <div class="contact-inquiry-intro"><div class="eyebrow">Quick inquiry</div><h2>Tell us how we can help.</h2>
        <p>Your enquiry will be recorded securely and its notification sent to ${CONTACT_PRIMARY_EMAIL}, with ${CONTACT_COPY_EMAIL} copied.</p>
        <p>For urgent care, call the hospital. Do not wait for an online enquiry response.</p>
      </div>
      <form class="contact-inquiry-form" id="contact-form" method="post" action="/api/contact/enquiries" enctype="multipart/form-data">
        <label>Full Name<input name="name" required maxlength="160" placeholder="Your full name" /></label>
        <label>Phone / WhatsApp Number<input name="phone" type="tel" required maxlength="60" placeholder="+231 77 033 3111" /></label>
        <label>Department / Inquiry Type<select name="service" required><option value="">Choose an inquiry type</option>${contactServices.map(service => `<option>${service}</option>`).join('')}</select></label>
        <label>Message<textarea name="message" maxlength="4000" placeholder="Tell us what you need"></textarea></label>
        <button class="button" type="submit">Send Message ${icon('arrow')}</button><div class="form-status" aria-live="polite"></div>
      </form>
    </div></section>
    <nav class="contact-mobile-bar" aria-label="Quick contact actions"><a href="tel:+231770333111"><span>⌕</span>Call 24/7 Desk</a><a href="${directions}" target="_blank" rel="noreferrer"><span>↗</span>Google Maps Directions</a></nav>
  </main>`;
}

function enquiry(type) {
  const config = {
    doctor: { title: 'Doctor appointment enquiry', kicker: 'Patient desk / Doctor', copy: 'Tell us about the care you are looking for. This is an enquiry, not an instant confirmed booking.', field: `<label>Department<select name="service" required><option value="">Choose a department</option>${departments.map(([name]) => `<option>${name}</option>`).join('')}</select></label>`, notes: 'Enquiry details / symptoms (optional)', cta: 'Send doctor enquiry' },
    labs: { title: 'Labs appointment enquiry', kicker: 'Patient desk / Laboratory', copy: 'Plan your hospital laboratory visit. Attach a prescription or referral document if you have one, and our team will respond accordingly.', field: `<label>Lab service / category<select name="service" required><option value="">Choose a service</option>${labServices.map((name) => `<option>${name}</option>`).join('')}</select></label>`, notes: 'Additional notes (optional)', cta: 'Send labs enquiry' },
    scan: { title: 'Scan appointment enquiry', kicker: 'Patient desk / Imaging', copy: 'Choose your scan type and a preferred visit window. Attach a prescription or referral document if available, and our team will share preparation guidance.', field: `<label>Scan type<select name="service" required><option value="">Choose a scan</option>${scanServices.map((name) => `<option>${name}</option>`).join('')}</select></label>`, notes: 'Referring doctor / clinical notes (optional)', cta: 'Send scan enquiry' }
  }[type];
  const diagnostic = type !== 'doctor';
  const referral = diagnostic ? `<label>How were you referred?<select name="referralSource" required><option value="">Choose one</option><option>Doctor</option><option>Hospital</option><option>Clinic</option><option>Self-referred</option><option>Other</option></select></label><div class="referral-details full" hidden><label>Referring doctor / contact person<input name="referrerName" placeholder="Name, if applicable" /></label><label>Hospital / clinic name<input name="referrerOrganization" placeholder="Organization, if applicable" /></label></div>` : '';
  const upload = diagnostic ? `<label class="full">Upload prescription / referral document <input name="prescription" type="file" accept=".pdf,.jpg,.jpeg,.png" /><span class="field-help">Optional · PDF, JPG, JPEG, or PNG · max 8 MB</span></label>` : '';
  return `<main><section class="form-page"><div class="container form-layout"><div class="form-aside"><div class="eyebrow">${config.kicker}</div><h1>${config.title}</h1><p>${config.copy}</p><div class="form-aside-note"><span>${icon('shield')}</span><span>Your details stay with the GIMS patient desk. ${diagnostic ? 'Laboratory and Scans enquiries, including optional documents, are sent to admin@gimshealth.org.' : 'New Doctor enquiries are recorded securely on the server and notified to admin@gimshealth.org.'}</span></div><a class="text-link" href="#/contact">Need help first? Talk to us ${icon('arrow')}</a></div><form class="enquiry-form" id="enquiry-form" data-type="${type}" method="post" action="${diagnostic ? '/api/diagnostics/enquiries' : '/api/enquiries'}" enctype="multipart/form-data"><div class="form-header"><span>Step 1 / Your details</span><strong>Required fields are marked by the form.</strong></div><div class="form-grid"><label>Full name<input name="name" required placeholder="Your full name" /></label><label>Email ID<input name="email" type="email" required placeholder="you@example.com" /></label><label>Mobile number<div class="phone-input"><span>+231</span><input name="mobile" type="tel" required placeholder="880 148 888" /></div></label><label>WhatsApp number<div class="phone-input"><span>+231</span><input name="whatsapp" type="tel" required placeholder="770 333 111" /></div><span class="checkbox-row"><input id="same-whatsapp" type="checkbox" /> <span>Same as mobile number</span></span></label><label>Date of birth<input name="dob" type="date" required /></label>${config.field}<label>Preferred hospital visit date<input name="preferredDate" type="date" required /></label><label>Preferred time slot<select name="timeSlot" required><option value="">Choose a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>${referral}${upload}<label class="full">${config.notes}<textarea name="details" placeholder="Share any helpful context"></textarea></label></div><div class="form-footer"><span>This enquiry will be recorded securely and its notification sent to admin@gimshealth.org.</span><button class="button" type="submit">${config.cta} ${icon('arrow')}</button></div><div class="form-status" aria-live="polite"></div></form></div></section></main>`;
}
function confirmation(ref, data, notification = {}) {
  const escapeText = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const accepted = notification?.emailStatus === 'sent';
  const contactEnquiry = data.type === 'contact';
  const primaryEmail = contactEnquiry ? CONTACT_PRIMARY_EMAIL : 'admin@gimshealth.org';
  const recipientDescription = contactEnquiry ? `${primaryEmail}, with ${CONTACT_COPY_EMAIL} copied` : primaryEmail;
  const emailStatuses = {
    sent: 'Email notification accepted by the mail provider. Inbox delivery is not confirmed here.',
    partial: 'The mail provider accepted only part of the notification; delivery to both email addresses is not confirmed.',
    failed: 'Email notification failed. Please contact the patient desk with your reference ID.',
    pending: 'Email notification pending. Please contact the patient desk with your reference ID.',
    sending: 'Email notification is in progress; delivery is not yet confirmed.',
    uncertain: 'Email notification is unconfirmed. Please contact the patient desk with your reference ID.'
  };
  const emailStatus = emailStatuses[notification?.emailStatus] || emailStatuses.uncertain;
  const description = accepted
    ? `Your enquiry has been recorded. The mail provider accepted its notification for ${recipientDescription}. Keep this reference ID for follow-up.`
    : contactEnquiry && notification?.emailStatus === 'partial'
      ? `Your enquiry has been recorded, but the mail provider accepted only part of its notification. Notification to ${recipientDescription} is not confirmed for both recipients. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.`
      : `Your enquiry has been recorded, but its email notification to ${recipientDescription} is not confirmed. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.`;
  const message = encodeURIComponent(`Hello GIMS Hospital, please help me follow up on my recorded enquiry. Reference: ${ref}.`);
  const emailLink = `mailto:${primaryEmail}?${contactEnquiry ? `cc=${encodeURIComponent(CONTACT_COPY_EMAIL)}&` : ''}subject=${encodeURIComponent(`GIMS enquiry ${ref}`)}&body=${encodeURIComponent(`Please help me follow up on my recorded enquiry. Reference: ${ref}.`)}`;
  const firstName = String(data.name || 'there').trim().split(/\s+/)[0] || 'there';
  return `<main><section class="confirmation-page"><div class="container confirmation-card"><div class="success-mark">${icon('check')}</div><div class="eyebrow">Enquiry recorded</div><h1>Thank you, ${escapeText(firstName)}.</h1><p>${description}</p><div class="reference"><span>Reference ID</span><strong>${escapeText(ref)}</strong></div><div class="confirmation-actions"><a class="button" href="https://wa.me/231770333111?text=${message}" target="_blank" rel="noreferrer">Send via WhatsApp now ${icon('arrow')}</a><a class="text-link" href="${escapeText(emailLink)}">Email the patient desk ${icon('arrow')}</a><a class="text-link" href="#/">Back to GIMS home ${icon('arrow')}</a></div><div class="small-note" role="status">${emailStatus} Opening Email or WhatsApp does not send a message; press Send in that app.</div></div></section></main>`;
}

let legacyAdminAuthorized = false;
let renderSequence = 0;

function admin() {
  const enquiries = JSON.parse(localStorage.getItem('gimsEnquiries') || '[]');
  if (!legacyAdminAuthorized) return adminLoginPage();
  return `<main><section class="admin-shell"><div class="container"><div class="admin-top"><div><div class="eyebrow">GIMS / Staff workspace</div><h1>Good morning, GIMS team.</h1><p>Follow up on patient enquiries and manage careers applications from one place.</p></div><button class="button button-outline" id="admin-logout">Log out</button></div><div class="admin-careers-entry"><a class="button" href="#/admin/careers">Careers Management & Applications ↗</a><p>The list below contains legacy browser-local records only. New Doctor, Labs and Scan enquiries are stored on the server and notified by email; they are not shown in this legacy list.</p></div><div class="admin-stats"><div><span>Doctor enquiries</span><strong>${enquiries.filter((x) => x.type === 'doctor').length}</strong><small>Awaiting follow-up</small></div><div><span>Labs enquiries</span><strong>${enquiries.filter((x) => x.type === 'labs').length}</strong><small>Hospital visit requests</small></div><div><span>Scan enquiries</span><strong>${enquiries.filter((x) => x.type === 'scan').length}</strong><small>Imaging requests</small></div></div><section class="admin-panel admin-enquiries-panel"><div class="panel-heading"><div><div class="eyebrow">Enquiries</div><h2>Keep patients moving.</h2></div><span class="count-badge">${enquiries.length} total</span></div><div class="enquiry-list">${enquiries.length ? enquiries.map((x, i) => `<div class="enquiry-row"><div><span class="enquiry-type">${x.type} · ${x.ref}</span><strong>${x.name}</strong><span>${x.service} · ${x.preferredDate}</span></div><select data-enquiry-index="${i}" class="status-select"><option ${x.status === 'New' ? 'selected' : ''}>New</option><option ${x.status === 'Contacted' ? 'selected' : ''}>Contacted</option><option ${x.status === 'Scheduled' ? 'selected' : ''}>Scheduled</option></select><a class="row-action" href="https://wa.me/${(x.whatsapp || '').replace(/\D/g, '')}" target="_blank" rel="noreferrer">Reply ↗</a></div>`).join('') : `<div class="empty-state"><span class="media-mark">${icon('check')}</span><strong>No enquiries yet</strong><p>Only older enquiries saved in this browser appear here. New enquiries are securely recorded on the server and notified to admin@gimshealth.org.</p></div>`}</div></section></div></section></main>`;
}

function cleanPageLinks(html) {
  return html.replace(/href="#(\/[^"]*)"/g, 'href="$1"');
}

function missingPage(unavailable = false) {
  return `<main>${pageIntro(unavailable ? 'Please try again' : 'Page not found', unavailable ? 'Current opportunities are temporarily unavailable.' : 'We couldn’t find that page.', unavailable ? 'Please try again later or email hr@gimshealth.org for careers enquiries.' : 'This address or job opening may have changed. Explore our services or contact the patient desk.', ctaRow('#/', 'Back to GIMS home'))}</main>`;
}

function renderPublicPage(path, data = {}) {
  let content;
  if (data.notFound || data.unavailable) content = missingPage(data.unavailable);
  else if (path === '/admin' || path === '/admin/careers') return adminLoginPage();
  else content = path === '/' ? home() : path === '/about' ? about() : path === '/departments' ? departmentsPage() : path === '/diagnostics' ? diagnostics() : path === '/insurance' ? insuranceDeskPage() : path === '/facility' ? facility() : path === '/news' ? news() : path === '/careers' ? careersPage(data) : path === '/contact' ? contact() : path === '/enquiry/doctor' ? enquiry('doctor') : path === '/enquiry/labs' ? enquiry('labs') : path === '/enquiry/scan' ? enquiry('scan') : missingPage();
  return cleanPageLinks(`${header(path)}${content}${footer()}`);
}

function updatePageMetadata(path, options = {}) {
  const metadata = pageMetadata(path, options);
  document.title = metadata.title;
  if (!document.head) return;
  document.head.querySelectorAll('meta[name="description"], meta[name="robots"], meta[name="keywords"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], title').forEach(node => node.remove());
  document.head.insertAdjacentHTML('beforeend', renderHead(metadata));
}

async function render() {
  const path = getPath();
  const sequence = ++renderSequence;
  legacyAdminAuthorized = false;
  if (path === '/admin') {
    document.querySelector('#app').innerHTML = '<main class="admin-login"><div class="admin-login-card"><p role="status">Checking staff access…</p></div></main>';
    try {
      const result = await fetch('/api/auth/me', { credentials: 'same-origin' });
      const auth = await result.json();
      legacyAdminAuthorized = Boolean(result.ok && auth.authorized);
    } catch { legacyAdminAuthorized = false; }
    if (sequence !== renderSequence || getPath() !== path) return;
  }
  let content = path === '/' ? home() : path === '/about' ? about() : path === '/departments' ? departmentsPage() : path === '/diagnostics' ? diagnostics() : path === '/insurance' ? insuranceDeskPage() : path === '/facility' ? facility() : path === '/news' ? news() : path === '/careers' ? careers() : path === '/contact' ? contact() : path === '/enquiry/doctor' ? enquiry('doctor') : path === '/enquiry/labs' ? enquiry('labs') : path === '/enquiry/scan' ? enquiry('scan') : path === '/admin/careers' ? adminCareersPage() : path === '/admin' ? admin() : missingPage();
  document.querySelector('#app').innerHTML = path.startsWith('/admin') ? content : cleanPageLinks(`${header()}${content}${footer()}`);
  updatePageMetadata(path);
  if (path === '/insurance') window.scrollTo(0, 0);
  bindEvents();
  if (path === '/careers') bindCareersPage();
  if (path === '/admin/careers') bindAdminCareersPage();
  if (path === '/admin' && !legacyAdminAuthorized) bindAdminLoginPage();
  if (path === '/admin' && legacyAdminAuthorized) {
    document.querySelector('#admin-logout')?.addEventListener('click', async () => {
      try {
        const auth = await (await fetch('/api/auth/me', { credentials: 'same-origin' })).json();
        const response = await fetch('/api/auth/logout', { method: 'POST', headers: { 'X-CSRF-Token': auth.csrfToken }, credentials: 'same-origin' });
        if (!response.ok) throw new Error('Logout failed');
        render();
      } catch { window.alert('Unable to sign out. Reload the page and try again.'); }
    });
  }
}

let revealObserver;

function enhanceHomepage() {
  const homepage = document.querySelector('.home-page');
  document.body.classList.toggle('home-view', Boolean(homepage));
  revealObserver?.disconnect();
  if (!homepage) return;

  homepage.querySelectorAll('[data-care-type]').forEach((button) => {
    button.addEventListener('click', () => {
      const type = button.dataset.careType;
      if (!Object.hasOwn(careChoices, type)) return;
      homepage.querySelectorAll('[data-care-type]').forEach((tab) => {
        tab.setAttribute('aria-pressed', String(tab === button));
      });
      homepage.querySelector('#care-choice').innerHTML = careChoice(type);
    });
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  homepage.querySelectorAll('.section > .container, .location-banner > .container').forEach((section) => {
    section.classList.add('reveal', 'reveal-pending');
    revealObserver.observe(section);
  });
}

function bindEvents() {
  enhanceHomepage();
  const requestedDepartment = new URLSearchParams(window.location.hash?.startsWith('#/') ? window.location.hash.split('?')[1] || '' : window.location.search || '').get('department');
  const departmentSelect = document.querySelector('#enquiry-form[data-type="doctor"] select[name="service"]');
  if (departmentSelect && departments.some(([name]) => name === requestedDepartment)) {
    departmentSelect.value = requestedDepartment;
  }
  document.querySelectorAll('.mobile-menu').forEach((button) => button.addEventListener('click', () => document.querySelector('.main-nav')?.classList.toggle('open')));
  document.querySelectorAll('.main-nav a').forEach((a) => a.addEventListener('click', () => document.querySelector('.main-nav')?.classList.remove('open')));
  const same = document.querySelector('#same-whatsapp'); const mobile = document.querySelector('input[name="mobile"]'); const whatsapp = document.querySelector('input[name="whatsapp"]');
  if (same && mobile && whatsapp) same.addEventListener('change', () => { whatsapp.value = same.checked ? mobile.value : ''; if (same.checked) mobile.addEventListener('input', () => { if (same.checked) whatsapp.value = mobile.value; }); });
  const form = document.querySelector('#enquiry-form');
  const referralSource = form?.querySelector('select[name="referralSource"]');
  const referralDetails = form?.querySelector('.referral-details');
  const updateReferralFields = () => {
    if (!referralSource || !referralDetails) return;
    const referred = ['Doctor', 'Hospital', 'Clinic'].includes(referralSource.value);
    referralDetails.hidden = !referred;
    referralDetails.querySelectorAll('input').forEach((input) => { input.required = referred && input.name === 'referrerOrganization'; });
  };
  referralSource?.addEventListener('change', updateReferralFields);
  updateReferralFields();
  if (form) form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const type = form.dataset.type;
    const status = form.querySelector('.form-status'); const submit = form.querySelector('button[type="submit"]'); const data = Object.fromEntries(new FormData(form).entries());
    form.dataset.submissionId ||= crypto.randomUUID();
    const payload = new FormData(form); payload.set('type', type); payload.set('submissionId', form.dataset.submissionId); payload.set('mobile', `+231 ${data.mobile || ''}`.trim()); payload.set('whatsapp', `+231 ${data.whatsapp || ''}`.trim());
    submit.disabled = true; status.className = 'form-status'; status.textContent = 'Sending securely to the GIMS patient desk…';
    try {
      const endpoint = type === 'doctor' ? '/api/enquiries' : '/api/diagnostics/enquiries';
      const response = await fetch(endpoint, { method: 'POST', headers: { 'X-GIMS-Request': '1' }, body: payload, credentials: 'same-origin' });
      const result = await response.json(); if (!response.ok) throw new Error(result.error || 'The enquiry could not be sent.');
      document.querySelector('#app').innerHTML = cleanPageLinks(`${header()}${confirmation(result.reference, { ...data, type }, { emailStatus: result.emailStatus })}${footer()}`); updatePageMetadata(getPath(), { confirmation: true }); window.scrollTo(0, 0);
    } catch (error) { status.className = 'form-status error'; status.textContent = error.message || 'The enquiry could not be sent. Please try again.'; submit.disabled = false; }
  });
  const general = document.querySelector('#general-form'); if (general) general.addEventListener('submit', (event) => { event.preventDefault(); const status = general.querySelector('.form-status'); status.className = 'form-status success'; status.textContent = 'Thanks — the patient desk will be in touch shortly.'; general.reset(); });
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = contactForm.querySelector('.form-status');
    const submit = contactForm.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(contactForm).entries());
    contactForm.dataset.submissionId ||= crypto.randomUUID();
    const payload = new FormData(contactForm);
    payload.set('type', 'contact'); payload.set('submissionId', contactForm.dataset.submissionId);
    submit.disabled = true; status.className = 'form-status'; status.textContent = 'Sending securely to the GIMS patient desk…';
    try {
      const response = await fetch('/api/contact/enquiries', { method: 'POST', headers: { 'X-GIMS-Request': '1' }, body: payload, credentials: 'same-origin' });
      const result = await response.json();
      if (!response.ok || typeof result?.reference !== 'string' || !result.reference.trim()) throw new Error(result?.error || 'The enquiry could not be confirmed. Try again with this form; its submission reference is retained.');
      document.querySelector('#app').innerHTML = cleanPageLinks(`${header()}${confirmation(result.reference, { ...data, type: 'contact' }, { emailStatus: result.emailStatus })}${footer()}`);
      updatePageMetadata(getPath(), { confirmation: true });
      window.scrollTo(0, 0);
    } catch (error) {
      status.className = 'form-status error'; status.textContent = error.message || 'The enquiry could not be confirmed. Try again with this form; its submission reference is retained.'; submit.disabled = false;
    }
  });
  document.querySelectorAll('.status-select').forEach((select) => select.addEventListener('change', () => { const enquiries = JSON.parse(localStorage.getItem('gimsEnquiries') || '[]'); enquiries[Number(select.dataset.enquiryIndex)].status = select.value; localStorage.setItem('gimsEnquiries', JSON.stringify(enquiries)); }));
}

export { renderPublicPage };

// Browser-only startup: server imports must remain side-effect free.
if (typeof window !== 'undefined') {
  const migrateLegacyLink = () => {
    if (!window.location.hash.startsWith('#/')) return false;
    window.history.replaceState({}, '', window.location.hash.slice(1));
    return true;
  };
  window.addEventListener('hashchange', () => { migrateLegacyLink(); render(); });
  window.addEventListener('popstate', () => { migrateLegacyLink(); render(); });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol)) return;
    const pathname = url.hash.startsWith('#/') ? url.hash.slice(1).split('?')[0] : url.pathname;
    if (pathname === '/careers') return; // Let the server resolve selected roles and their metadata.
    if (!['/', '/about', '/departments', '/diagnostics', '/insurance', '/facility', '/news', '/contact', '/enquiry/doctor', '/enquiry/labs', '/enquiry/scan', '/admin', '/admin/careers'].includes(pathname)) return;
    if (url.hash && !url.hash.startsWith('#/')) return;
    event.preventDefault();
    navigate(url.hash.startsWith('#/') ? url.hash.slice(1) : `${url.pathname}${url.search}`);
  });
  const migrated = migrateLegacyLink();
  if (migrated && getPath() === '/careers') { window.location.reload(); }
  else if (!migrated && !getPath().startsWith('/admin') && document.querySelector('#app main')) {
    bindEvents();
    if (getPath() === '/careers') bindCareersPage();
  } else render();
}
