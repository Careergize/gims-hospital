import { openJobPoster } from './job-poster.js';
import './careers.css';
import { prepareSubmission } from './uploads.js';

const HR_EMAIL = 'hr@gimshealth.org';
const FIXED_APPLICATION_NOTE = 'CVs can also be sent to hr@gimshealth.org';
const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/p/GIMS-Hospital-100082754211650/',
  instagram: 'https://www.instagram.com/gimshospitalliberia/',
  whatsapp: 'https://wa.me/231770333111'
};
const MAX_CV_SIZE = 5 * 1024 * 1024;
const CV_ACCEPT = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const PUBLIC_RETURN_PATH = '#/admin/careers';

let publicMountToken = 0;
let adminMountToken = 0;

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const text = (value, fallback = '—') => {
  const clean = String(value ?? '').trim();
  return escapeHtml(clean || fallback);
};

const api = async (path, options = {}) => {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(path, { credentials: 'same-origin', ...options, headers });
  let payload = null;
  try { payload = await response.json(); } catch { payload = null; }
  if (!response.ok) {
    const message = payload?.message || payload?.error || `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    error.payload = payload;
    throw error;
  }
  return payload;
};

const authMe = () => api('/api/auth/me');
const jsonBody = (value) => JSON.stringify(value);
const csrfHeaders = (csrfToken) => ({ 'X-CSRF-Token': csrfToken || '' });

const currentHash = () => window.location.hash?.startsWith('#/') ? window.location.hash.slice(1) : `${window.location.pathname || '/'}${window.location.search || ''}`;
const hashQuery = () => {
  const raw = currentHash().split('?')[1] || '';
  return new URLSearchParams(raw);
};
const isCurrent = (root, token, namespace = 'public') => {
  const expectedToken = namespace === 'admin' ? adminMountToken : publicMountToken;
  return token === expectedToken && Boolean(root && (root.isConnected || root === document || root === document.body));
};
const rootElement = (root, selector) => {
  if (root instanceof Element && root.matches(selector)) return root;
  return root?.querySelector?.(selector) || null;
};
const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return text(value);
  return escapeHtml(new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date));
};
const normalizeMailStatus = (status) => status === 'accepted' ? 'sent' : String(status || '').toLowerCase();
const mailStatusLabel = (status) => {
  const normalized = normalizeMailStatus(status);
  return normalized === 'sent' ? 'Sent' : normalized === 'pending' ? 'Pending' : normalized === 'failed' ? 'Failed' : normalized === 'sending' ? 'Sending' : normalized === 'uncertain' ? 'Check HR mailbox' : 'Not confirmed';
};
const mailStatusClass = (status) => `careers-mail-status careers-mail-status--${normalizeMailStatus(status) || 'unknown'}`;
const isActiveJob = (job) => Boolean(job && !job.deletedAt);

function logoMarkup() {
  return '<img class="careers-logo" src="/gims-logo.png" alt="GIMS Hospital" />';
}

function jobCard(job, context = 'public') {
  const id = escapeHtml(job.id);
  const active = isActiveJob(job);
  const adminActions = context === 'admin' ? `<div class="careers-job-actions">
    ${active ? `<button class="button button-small careers-button-outline" type="button" data-admin-edit="${id}">Edit</button><button class="button button-small careers-button-danger" type="button" data-admin-delete="${id}">Delete</button><button class="button button-small careers-button-outline" type="button" data-share-job="${id}">Share as Poster</button>` : '<span class="careers-archived-label">Archived</span>'}
  </div>` : '';
  const publicActions = context === 'public' && active ? `<div class="careers-job-actions">
    <button class="button button-small" type="button" data-apply-job="${id}">Apply Now</button>
    <button class="button button-small careers-button-outline" type="button" data-share-job="${id}">Share as Poster</button>
  </div>` : '';
  return `<article class="careers-job-card${active ? '' : ' careers-job-card--archived'}" data-job-id="${id}">
    <div class="careers-job-card-top"><span class="careers-job-index">${text(job.department || 'GIMS')}</span>${active ? '<span class="careers-active-badge">Open</span>' : '<span class="careers-archived-badge">Archived</span>'}</div>
    <h3>${text(job.jobRole, 'Role')}</h3>
    <dl class="careers-job-meta">
      <div><dt>Department</dt><dd>${text(job.department)}</dd></div>
      <div><dt>Years of Experience</dt><dd>${text(job.yearsOfExperience)}</dd></div>
      <div><dt>Qualification</dt><dd>${text(job.qualification)}</dd></div>
      <div><dt>Job Location</dt><dd>${text(job.jobLocation)}</dd></div>
    </dl>
    <p class="careers-job-note">${text(FIXED_APPLICATION_NOTE)}</p>
    ${adminActions}${publicActions}
  </article>`;
}

function publicJobOptions(jobs, selectedId = '') {
  const activeJobs = (jobs || []).filter(isActiveJob);
  return `<option value="">Select a role</option>${activeJobs.map((job) => `<option value="${escapeHtml(job.id)}" ${String(job.id) === String(selectedId) ? 'selected' : ''}>${text(job.jobRole)}${job.department ? ` · ${text(job.department)}` : ''}</option>`).join('')}`;
}

function publicApplyForm(jobs = [], selectedId = '', mailReady = true) {
  const activeJobs = jobs.filter(isActiveJob);
  const disabled = !mailReady || !activeJobs.length;
  const availability = !mailReady
    ? `<div class="careers-unavailable" role="status"><strong>Applications are temporarily unavailable online.</strong><span>Please email <a href="mailto:${HR_EMAIL}">${HR_EMAIL}</a> with your CV while HR email service is being restored.</span></div>`
    : '';
  return `<section class="careers-apply-section" id="careers-apply" aria-labelledby="careers-apply-heading">
    <div class="careers-apply-intro"><span class="careers-eyebrow">Apply securely</span><h2 id="careers-apply-heading" tabindex="-1">Take the next step with GIMS.</h2><p>Complete the required fields and attach one PDF, DOC, or DOCX resume up to 5 MiB. Your application is sent securely to the GIMS HR team.</p>${availability}<p class="careers-apply-note">${FIXED_APPLICATION_NOTE}</p></div>
    <form class="careers-application-form" data-careers-application-form method="post" action="/api/careers/applications" enctype="multipart/form-data" novalidate>
      <div class="careers-form-grid">
        <label>Job Role<select name="jobId" required ${disabled ? 'disabled' : ''} data-careers-job-select>${publicJobOptions(jobs, selectedId)}</select></label>
        <label>Full Name<input name="fullName" type="text" required autocomplete="name" ${disabled ? 'disabled' : ''} /></label>
        <label>Email ID<input name="email" type="email" required autocomplete="email" ${disabled ? 'disabled' : ''} /></label>
        <label>Contact Number<input name="contactNumber" type="tel" required autocomplete="tel" ${disabled ? 'disabled' : ''} /></label>
        <label>Current Location<input name="currentLocation" type="text" required autocomplete="address-level2" ${disabled ? 'disabled' : ''} /></label>
        <label class="careers-field-full">Upload Resume / CV<input name="cv" type="file" accept="${CV_ACCEPT}" required ${disabled ? 'disabled' : ''} /><span class="careers-field-help">PDF, DOC, or DOCX · max 5 MiB</span></label>
        <label class="careers-honeypot" aria-hidden="true">Website<input name="website" type="text" tabindex="-1" autocomplete="off" /></label>
      </div>
      <input type="hidden" name="submissionId" value="" data-careers-submission-id />
      <div class="careers-form-footer"><p class="careers-form-status" data-careers-form-status tabindex="-1" aria-live="polite" aria-atomic="true"></p><button class="button" type="submit" ${disabled ? 'disabled' : ''} data-careers-submit>${mailReady ? 'Submit application' : 'Online applications unavailable'}</button></div>
    </form>
  </section>`;
}

export function careersPage(initialData) {
  const loaded = Array.isArray(initialData?.jobs);
  const jobs = loaded ? initialData.jobs.filter(isActiveJob) : [];
  const selected = initialData?.job?.id || '';
  const listing = loaded ? jobs.length ? jobs.map(job => jobCard(job)).join('') : '<div class="careers-empty-state"><strong>No current opportunities are listed.</strong><p>Please check back later or email hr@gimshealth.org.</p></div>' : '<div class="careers-loading" role="status">Loading current opportunities…</div>';
  return `<main class="careers-page" data-careers-root${loaded ? ` data-initial-jobs="${escapeHtml(JSON.stringify(jobs))}" data-mail-ready="${initialData.mailReady !== false}"` : ''}>
    <section class="careers-public-hero"><div class="container careers-public-hero-inner"><div><span class="careers-eyebrow">Careers at GIMS Hospital</span><h1>${initialData?.job ? `${text(initialData.job.jobRole)} at GIMS Hospital` : 'Current Opportunities at GIMS Hospital'}</h1><p>Join a thoughtful healthcare team helping make trusted care more accessible in Liberia.</p></div><div class="careers-hero-mark">${logoMarkup()}<span>People who care, working together.</span></div></div></section>
    <section class="careers-list-section"><div class="container"><div class="careers-section-heading"><div><span class="careers-eyebrow">Open roles</span><h2>Find your place on the team.</h2></div><p>Published roles show the Department, Job Role, Qualification, Years of Experience, and Job Location. If no role is shown, please check back later or email HR.</p></div><div class="careers-job-list" data-careers-job-list aria-live="polite" aria-busy="${!loaded}">${listing}</div></div></section>
    <div class="container careers-apply-mount" data-careers-apply-mount>${publicApplyForm(jobs, selected, loaded ? initialData.mailReady !== false : true)}</div>
    <section class="careers-contact-band"><div class="container careers-contact-grid"><div><span class="careers-eyebrow">Stay connected</span><h2>Questions about working at GIMS?</h2><p>Reach HR directly at <a href="mailto:${HR_EMAIL}">${HR_EMAIL}</a>.</p></div><div class="careers-social-links"><a href="${SOCIAL_LINKS.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${SOCIAL_LINKS.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a><a href="mailto:${HR_EMAIL}">Email HR ↗</a></div></div></section>
  </main>`;
}

function setPublicStatus(root, message, tone = '') {
  const status = root.querySelector('[data-careers-form-status]');
  if (!status) return;
  status.className = `careers-form-status${tone ? ` careers-form-status--${tone}` : ''}`;
  status.textContent = message;
  if (message) status.focus?.();
}

function setSelectedPublicJob(root, jobId, shouldFocus = true) {
  const select = root.querySelector('[data-careers-job-select]');
  if (!select) return;
  const option = [...select.options].find((item) => item.value === String(jobId));
  if (!option) return;
  select.value = option.value;
  root.querySelector('#careers-apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (shouldFocus) window.setTimeout(() => select.focus(), 0);
}

function renderPublicJobs(root, jobs, mailReady) {
  const list = root.querySelector('[data-careers-job-list]');
  if (list) {
    list.setAttribute('aria-busy', 'false');
    const activeJobs = jobs.filter(isActiveJob);
    list.innerHTML = activeJobs.length
      ? activeJobs.map((job) => jobCard(job)).join('')
      : '<div class="careers-empty-state"><strong>No current opportunities are published.</strong><span>Please check back later or email HR for general career enquiries.</span></div>';
  }
  const selected = hashQuery().get('job') || '';
  const applyMount = root.querySelector('[data-careers-apply-mount]');
  if (applyMount) applyMount.innerHTML = publicApplyForm(jobs, selected, mailReady);
}

async function submitApplication(root, form, mailReady) {
  if (!mailReady) return;
  if (!form.reportValidity()) return;
  const status = form.querySelector('[data-careers-form-status]');
  const submit = form.querySelector('[data-careers-submit]');
  const data = new FormData(form);
  const file = data.get('cv');
  const jobId = String(data.get('jobId') || '');
  if (!jobId) return setPublicStatus(root, 'Choose a Job Role before submitting.', 'error');
  if (!(file instanceof File) || !file.name) return setPublicStatus(root, 'Upload your resume or CV before submitting.', 'error');
  if (!/\.(pdf|doc|docx)$/i.test(file.name)) return setPublicStatus(root, 'Upload a PDF, DOC, or DOCX file.', 'error');
  if (file.size > MAX_CV_SIZE) return setPublicStatus(root, 'Your resume or CV must be 5 MiB or smaller.', 'error');
  if (String(data.get('website') || '').trim()) return setPublicStatus(root, 'We could not submit this application. Please try again.', 'error');
  const submissionId = String(data.get('submissionId') || crypto.randomUUID());
  form.querySelector('[data-careers-submission-id]').value = submissionId;
  data.set('submissionId', submissionId);
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  setPublicStatus(root, 'Submitting your application…');
  try {
    const prepared = await prepareSubmission(data, 'cv', message => setPublicStatus(root, message));
    const response = await api('/api/careers/applications', { method: 'POST', headers: { 'X-GIMS-Request': '1', ...prepared.headers }, body: prepared.body });
    setPublicStatus(root, `Application received. Reference: ${response.reference || 'received'}. Email status: ${mailStatusLabel(response.emailStatus)}.`, 'success');
    form.reset();
    form.querySelector('[data-careers-submission-id]').value = '';
    form.querySelector('[data-careers-job-select]').value = jobId;
    root.querySelector('#careers-apply-heading')?.focus?.();
  } catch (error) {
    setPublicStatus(root, `We could not submit your application: ${error.message}. Check the form and try again.`, 'error');
  } finally {
    submit.disabled = false;
    form.removeAttribute('aria-busy');
  }
}

export function bindCareersPage(root = document) {
  const mount = rootElement(root, '[data-careers-root]');
  if (!mount) return;
  const token = ++publicMountToken;
  const controller = new AbortController();
  mount._careersAbortController?.abort();
  mount._careersAbortController = controller;
  const initialQueryJob = hashQuery().get('job') || '';
  const load = async () => {
    try {
      const initialJobs = mount.dataset.initialJobs;
      const payload = initialJobs ? { jobs: JSON.parse(initialJobs), mailReady: mount.dataset.mailReady === 'true' } : await api('/api/careers/jobs', { signal: controller.signal });
      delete mount.dataset.initialJobs;
      delete mount.dataset.mailReady;
      if (!isCurrent(mount, token, 'public')) return;
      const jobs = Array.isArray(payload?.jobs) ? payload.jobs : [];
      mount._careersJobs = jobs;
      renderPublicJobs(mount, jobs, payload?.mailReady !== false);
      if (initialQueryJob) setSelectedPublicJob(mount, initialQueryJob, false);
    } catch (error) {
      if (error.name === 'AbortError' || !isCurrent(mount, token, 'public')) return;
      const list = mount.querySelector('[data-careers-job-list]');
      if (list) {
        list.setAttribute('aria-busy', 'false');
        list.innerHTML = `<div class="careers-error-state" role="alert"><strong>We couldn’t load current opportunities.</strong><span>${text(error.message, 'Please refresh and try again, or email HR directly.')}</span><button class="button button-small" type="button" data-careers-retry>Try again</button></div>`;
      }
    }
  };
  mount.addEventListener('click', (event) => {
    const apply = event.target.closest('[data-apply-job]');
    if (apply && mount.contains(apply)) { setSelectedPublicJob(mount, apply.dataset.applyJob); return; }
    const share = event.target.closest('[data-share-job]');
    if (share && mount.contains(share)) {
      const card = share.closest('[data-job-id]');
      const job = mount._careersJobs?.find((item) => String(item.id) === String(card?.dataset.jobId));
      if (job) { try { openJobPoster(job); } catch (error) { setPublicStatus(mount, `Poster sharing is unavailable: ${error.message}`, 'error'); } }
      return;
    }
    if (event.target.closest('[data-careers-retry]')) load();
  });
  mount.addEventListener('submit', (event) => {
    const form = event.target.closest('[data-careers-application-form]');
    if (!form) return;
    event.preventDefault();
    submitApplication(mount, form, form.querySelector('[data-careers-submit]')?.disabled === false);
  });
  mount._careersJobs = [];
  load().then(() => {
    // The guarded loader stores the current records for poster sharing.
  });
  const originalInner = mount.querySelector('[data-careers-job-list]');
  if (originalInner) originalInner.dataset.careersLoadStarted = 'true';
}

function authMessageCard() {
  return `<section class="careers-auth-card"><span class="careers-eyebrow">GIMS staff workspace</span>
    <h1>Sign in to GIMS Admin.</h1>
    <p>Use your dedicated hospital Admin email and password. This is separate from Manus and GoDaddy.</p>
    <form data-gims-login-form method="post" action="/api/auth/login">
      <label>Admin Email<input name="email" type="email" required autocomplete="username" placeholder="Admin email address" /></label>
      <label>Password<span class="careers-password-field"><input name="password" type="password" required autocomplete="current-password" maxlength="128" /><button type="button" data-toggle-password aria-label="Show password">Show</button></span></label>
      <p class="careers-form-status" data-admin-login-status tabindex="-1" role="status" aria-live="polite"></p>
      <button class="button" type="submit">Sign in</button>
    </form>
    <a class="careers-back-link" href="#/careers">Return to public Careers</a>
    <a class="careers-back-link" href="/admin/careers.php" target="_blank" rel="noopener">Open sign-in in a new tab</a>
  </section>`;
}

export function adminLoginPage() {
  return `<main class="careers-admin-login-page" data-admin-login-root><div class="careers-admin-login-shell"><a class="careers-admin-brand" href="#/careers">${logoMarkup()}<span>GIMS Careers</span></a><div data-admin-login-message>${authMessageCard()}</div></div></main>`;
}

export function adminCareersPage() {
  return `<main class="careers-admin-page" data-admin-careers-root><section class="careers-admin-shell"><div class="container"><div class="careers-admin-loading" data-admin-loading role="status" aria-live="polite">Checking secure staff access…</div><div data-admin-careers-content hidden></div></div></section></main>`;
}

export function bindAdminLoginPage(root = document) {
  const mount = rootElement(root, '[data-admin-login-root]') || (root?.querySelector?.('[data-gims-login-form]') ? root : null);
  if (!mount) return;
  mount.addEventListener('click', event => {
    const toggle = event.target.closest('[data-toggle-password]');
    if (!toggle) return;
    const input = toggle.parentElement.querySelector('input');
    const showing = input.type === 'password';
    input.type = showing ? 'text' : 'password'; toggle.textContent = showing ? 'Hide' : 'Show';
    toggle.setAttribute('aria-label',showing ? 'Hide password' : 'Show password');
  });
  mount.addEventListener('submit', async event => {
    const form = event.target.closest('[data-gims-login-form]');
    if (!form) return;
    event.preventDefault();
    if (form.dataset.busy || !form.reportValidity()) return;
    const values = new FormData(form), button = form.querySelector('button[type="submit"]'), status = form.querySelector('[data-admin-login-status]');
    form.dataset.busy = '1'; button.disabled = true; status.textContent = 'Signing in securely…';
    try {
      await api('/api/auth/login',{method:'POST',headers:{'X-GIMS-Request':'1'},body:jsonBody({email:String(values.get('email')||'').trim(),password:String(values.get('password')||'')})});
      const me = await authMe();
      if (!me.authorized) throw new Error('Your browser did not keep the Admin session cookie. Open sign-in in a new tab and try again.');
      form.querySelector('input[name="password"]').value = '';
      if (window.location.hash === PUBLIC_RETURN_PATH) window.dispatchEvent(new HashChangeEvent('hashchange'));
      else window.location.hash = PUBLIC_RETURN_PATH;
    } catch (error) { status.textContent = error.message; status.focus(); }
    finally { delete form.dataset.busy; button.disabled = false; }
  });
  authMe().then(me => {
    if (!mount.isConnected) return;
    if (me.authorized) {
      if (window.location.hash !== PUBLIC_RETURN_PATH) window.location.hash = PUBLIC_RETURN_PATH;
    } else if (me.loginReady === false) {
      const status = mount.querySelector('[data-admin-login-status]');
      if (status) status.textContent = 'Admin password setup is pending in the project’s secure configuration form.';
    }
  }).catch(() => {});
}

function adminJobForm(job = null) {
  const editing = Boolean(job);
  return `<form class="careers-admin-job-form" data-admin-job-form data-editing-id="${editing ? escapeHtml(job.id) : ''}">
    <div class="careers-admin-form-heading"><div><span class="careers-eyebrow">${editing ? 'Edit opportunity' : 'New opportunity'}</span><h2>${editing ? 'Update this role.' : 'Add a current opening.'}</h2></div>${editing ? '<button class="careers-text-button" type="button" data-admin-cancel-edit>Cancel</button>' : ''}</div>
    <div class="careers-form-grid">
      <label>Job Role<input name="jobRole" required value="${escapeHtml(job?.jobRole || '')}" /></label>
      <label>Department<input name="department" required value="${escapeHtml(job?.department || '')}" /></label>
      <label>Years of Experience<input name="yearsOfExperience" required value="${escapeHtml(job?.yearsOfExperience || '')}" /></label>
      <label>Qualification<input name="qualification" required value="${escapeHtml(job?.qualification || '')}" /></label>
      <label class="careers-field-full">Job Location<input name="jobLocation" required value="${escapeHtml(job?.jobLocation || '')}" /></label>
      <label class="careers-field-full">Application Note<input value="${FIXED_APPLICATION_NOTE}" readonly aria-readonly="true" /></label>
    </div>
    <div class="careers-form-footer"><p class="careers-form-status" data-admin-job-status tabindex="-1" aria-live="polite"></p><button class="button" type="submit">${editing ? 'Save changes' : 'Create job'}</button></div>
  </form>`;
}

function applicationsMarkup(applications = []) {
  if (!applications.length) return '<div class="careers-empty-state careers-empty-state--compact"><strong>No applications found.</strong><span>Applications for the selected role will appear here.</span></div>';
  return `<div class="careers-application-list">${applications.map((application) => {
    const status = normalizeMailStatus(application.emailStatus);
    const stale = status === 'sending' && application.emailLockedAt && Date.now() - new Date(application.emailLockedAt).getTime() > 10 * 60 * 1000;
    const retry = status === 'failed' || status === 'pending' || status === 'uncertain' || stale ? `<button class="careers-text-button" type="button" data-admin-retry-email="${escapeHtml(application.id)}">${status === 'uncertain' || stale ? 'Review / retry email' : 'Retry email'}</button>` : '';
    return `<article class="careers-application-row"><div><span class="careers-application-ref">${text(application.reference)} · ${text(application.jobRole)}</span><h3>${text(application.fullName)}</h3><p>${text(application.email)} · ${text(application.contactNumber)} · ${text(application.currentLocation)}</p><small>Submitted ${formatDate(application.createdAt)} · ${text(application.cvFilename)}${application.cvSize ? ` · ${text(application.cvSize)} bytes` : ''}</small></div><div class="careers-application-actions"><span class="${mailStatusClass(status)}">${mailStatusLabel(status)}</span><a class="careers-text-button" href="/api/admin/applications/${encodeURIComponent(application.id)}/cv" target="_blank" rel="noreferrer">Download CV</a>${retry}<small>${application.emailSentAt ? `Email update ${formatDate(application.emailSentAt)}` : 'No email timestamp'}</small></div></article>`;
  }).join('')}</div>`;
}

function adminContentMarkup(jobs, applications, mailReady, user) {
  const activeJobs = jobs.filter(isActiveJob);
  return `<div class="careers-admin-top"><div><span class="careers-eyebrow">GIMS / Staff Careers</span><h1>Careers management</h1><p>Signed in as ${text(user?.name || user?.email || 'authorized staff')}.</p></div><div class="careers-admin-top-actions"><a class="button careers-button-outline" href="#/admin">Patient enquiry dashboard</a><a class="button careers-button-outline" href="#/careers">Public Careers</a><button class="button careers-button-danger" type="button" data-admin-logout>Log out</button></div></div>
  ${mailReady ? '' : `<div class="careers-unavailable careers-unavailable--admin" role="alert"><strong>HR email service is not ready.</strong><span>New applications are disabled until the mail provider is available. Existing records remain visible.</span></div>`}
  <div class="careers-admin-stats"><div><span>Active roles</span><strong>${activeJobs.length}</strong></div><div><span>Total roles</span><strong>${jobs.length}</strong></div><div><span>Applications shown</span><strong>${applications.length}</strong></div><div><span>HR mail</span><strong>${mailReady ? 'Ready' : 'Unavailable'}</strong></div></div>
  <div class="careers-admin-grid"><section class="careers-admin-panel">${adminJobForm()}<div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Published and archived</span><h2>Job opportunities</h2></div><span class="careers-count-badge">${jobs.length}</span></div><div class="careers-admin-job-list" data-admin-job-list>${jobs.length ? jobs.map((job) => jobCard(job, 'admin')).join('') : '<div class="careers-empty-state"><strong>No jobs have been created.</strong><span>Add the first role above when HR is ready.</span></div>'}</div></section>
  <section class="careers-admin-panel careers-admin-applications-panel"><div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Inbox</span><h2>Applications</h2></div><select class="careers-filter" data-admin-application-filter aria-label="Filter applications by job"><option value="">All roles</option>${jobs.map((job) => `<option value="${escapeHtml(job.id)}">${text(job.jobRole)}${job.deletedAt ? ' (Archived)' : ''}</option>`).join('')}</select></div><div data-admin-applications>${applicationsMarkup(applications)}</div></section></div>`;
}

async function loadAdminRecords(mount, token, csrfToken, user, jobId = '') {
  const query = jobId ? `?jobId=${encodeURIComponent(jobId)}` : '';
  const [jobsPayload, applicationsPayload] = await Promise.all([
    api('/api/admin/jobs'),
    api(`/api/admin/applications${query}`)
  ]);
  if (!isCurrent(mount, token, 'admin')) return;
  const jobs = Array.isArray(jobsPayload?.jobs) ? jobsPayload.jobs : [];
  const applications = Array.isArray(applicationsPayload?.applications) ? applicationsPayload.applications : [];
  mount._adminState = { jobs, applications, csrfToken, user, mailReady: applicationsPayload?.mailReady !== false };
  const content = mount.querySelector('[data-admin-careers-content]');
  if (!content) return;
  content.hidden = false;
  content.innerHTML = adminContentMarkup(jobs, applications, applicationsPayload?.mailReady !== false, user);
}

function replaceAdminForm(mount, job = null) {
  const form = mount.querySelector('[data-admin-job-form]');
  if (form) form.outerHTML = adminJobForm(job);
}

async function saveAdminJob(mount, form) {
  const state = mount._adminState;
  if (!state?.csrfToken) return;
  const values = Object.fromEntries(new FormData(form).entries());
  const payload = {
    jobRole: String(values.jobRole || '').trim(),
    department: String(values.department || '').trim(),
    yearsOfExperience: String(values.yearsOfExperience || '').trim(),
    qualification: String(values.qualification || '').trim(),
    jobLocation: String(values.jobLocation || '').trim()
  };
  const status = form.querySelector('[data-admin-job-status]');
  const button = form.querySelector('button[type="submit"]');
  if (Object.values(payload).some((value) => !value)) {
    if (status) status.textContent = 'Complete every job field before saving.';
    return;
  }
  button.disabled = true;
  if (status) status.textContent = 'Saving job…';
  const id = form.dataset.editingId;
  try {
    await api(id ? `/api/admin/jobs/${encodeURIComponent(id)}` : '/api/admin/jobs', { method: id ? 'PUT' : 'POST', headers: csrfHeaders(state.csrfToken), body: jsonBody(payload) });
    await loadAdminRecords(mount, adminMountToken, state.csrfToken, state.user);
  } catch (error) {
    if (status) status.textContent = `Could not save job: ${error.message}`;
    button.disabled = false;
  }
}

async function archiveAdminJob(mount, id) {
  const state = mount._adminState;
  const job = state?.jobs?.find((item) => String(item.id) === String(id));
  if (!job || !window.confirm(`Delete “${job.jobRole || 'this job'}” from current openings? Application history will be preserved.`)) return;
  try {
    await api(`/api/admin/jobs/${encodeURIComponent(id)}`, { method: 'DELETE', headers: csrfHeaders(state.csrfToken) });
    await loadAdminRecords(mount, adminMountToken, state.csrfToken, state.user);
  } catch (error) {
    const list = mount.querySelector('[data-admin-job-list]');
    if (list) list.insertAdjacentHTML('afterbegin', `<div class="careers-inline-error" role="alert">Could not delete this job: ${text(error.message)}</div>`);
  }
}

async function retryEmail(mount, id, button) {
  const state = mount._adminState;
  const previous = state.applications.find(item => String(item.id) === String(id));
  const uncertain = previous?.emailStatus === 'uncertain' || previous?.emailStatus === 'sending';
  if (uncertain && !window.confirm('The earlier email may have reached HR. Confirm you have checked hr@gimshealth.org and it was NOT received before retrying. This prevents duplicate notifications.')) return;
  button.disabled = true;
  button.textContent = 'Retrying…';
  try {
    const payload = await api(`/api/admin/applications/${encodeURIComponent(id)}/retry-email`, { method: 'POST', headers: csrfHeaders(state.csrfToken), body: jsonBody({ confirmUncertain: uncertain }) });
    const application = state.applications.find((item) => String(item.id) === String(id));
    if (application) application.emailStatus = payload?.emailStatus;
    const row = button.closest('.careers-application-row');
    const status = row?.querySelector('.careers-mail-status');
    if (status) { status.className = mailStatusClass(payload?.emailStatus); status.textContent = mailStatusLabel(payload?.emailStatus); }
    button.textContent = payload?.emailStatus === 'sent' ? 'Email sent' : 'Retry email';
    button.disabled = payload?.emailStatus === 'sent';
  } catch (error) {
    button.textContent = `Retry failed: ${error.message}`;
    button.disabled = false;
  }
}

async function logoutAdmin(mount) {
  const state = mount._adminState;
  const button = mount.querySelector('[data-admin-logout]');
  if (button) button.disabled = true;
  try {
    await api('/api/auth/logout', { method: 'POST', headers: csrfHeaders(state?.csrfToken) });
    window.location.assign('/#/admin/careers');
  } catch (error) {
    if (button) { button.disabled = false; button.textContent = `Log out failed: ${error.message}`; }
  }
}

export function bindAdminCareersPage(root = document) {
  const mount = rootElement(root, '[data-admin-careers-root]');
  if (!mount) return;
  const token = ++adminMountToken;
  mount._adminAbortController?.abort();
  const controller = new AbortController();
  mount._adminAbortController = controller;
  const loading = mount.querySelector('[data-admin-loading]');
  const check = async () => {
    try {
      const me = await authMe();
      if (!isCurrent(mount, token, 'admin')) return;
      if (!me?.authenticated) {
        mount.innerHTML = `<section class="careers-admin-shell"><div class="container">${''}${authMessageCard('logged-out')}</div></section>`;
        bindAdminLoginPage(mount);
        return;
      }
      if (!me.authorized) {
        mount.innerHTML = `<section class="careers-admin-shell"><div class="container">${authMessageCard('unauthorized', me.user)}</div></section>`;
        bindAdminLoginPage(mount);
        return;
      }
      const content = mount.querySelector('[data-admin-careers-content]');
      if (loading) loading.remove();
      if (content) content.hidden = false;
      await loadAdminRecords(mount, token, me.csrfToken, me.user);
    } catch (error) {
      if (error.name === 'AbortError' || !isCurrent(mount, token, 'admin')) return;
      mount.innerHTML = `<section class="careers-admin-shell"><div class="container careers-inline-error" role="alert"><strong>Secure Careers access could not be checked.</strong><span>${text(error.message)}</span><button class="button button-small" data-admin-reload>Reload page</button></div></section>`;
    }
  };
  mount.addEventListener('click', async (event) => {
    if (event.target.closest('[data-admin-reload]')) return window.location.reload();
    const edit = event.target.closest('[data-admin-edit]');
    if (edit) { const job = mount._adminState?.jobs?.find((item) => String(item.id) === String(edit.dataset.adminEdit)); if (job) { replaceAdminForm(mount, job); mount.querySelector('[data-admin-job-form]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; }
    const cancel = event.target.closest('[data-admin-cancel-edit]');
    if (cancel) { replaceAdminForm(mount); return; }
    const archive = event.target.closest('[data-admin-delete]');
    if (archive) { await archiveAdminJob(mount, archive.dataset.adminDelete); return; }
    const retry = event.target.closest('[data-admin-retry-email]');
    if (retry) { await retryEmail(mount, retry.dataset.adminRetryEmail, retry); return; }
    if (event.target.closest('[data-admin-logout]')) await logoutAdmin(mount);
    const share = event.target.closest('[data-share-job]');
    if (share) { const job = mount._adminState?.jobs?.find((item) => String(item.id) === String(share.closest('[data-job-id]')?.dataset.jobId)); if (job) { try { openJobPoster(job); } catch (error) { const list = mount.querySelector('[data-admin-job-list]'); if (list) list.insertAdjacentHTML('afterbegin', `<div class="careers-inline-error" role="alert">Poster sharing is unavailable: ${text(error.message)}</div>`); } } }
  });
  mount.addEventListener('submit', async (event) => {
    const form = event.target.closest('[data-admin-job-form]');
    if (!form) return;
    event.preventDefault();
    await saveAdminJob(mount, form);
  });
  mount.addEventListener('change', async (event) => {
    const filter = event.target.closest('[data-admin-application-filter]');
    if (!filter || !mount._adminState) return;
    try { await loadAdminRecords(mount, token, mount._adminState.csrfToken, mount._adminState.user, filter.value); } catch (error) { const target = mount.querySelector('[data-admin-applications]'); if (target) target.innerHTML = `<div class="careers-inline-error" role="alert">Could not load applications: ${text(error.message)}</div>`; }
  });
  check();
}
