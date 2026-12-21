const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
export function enquiriesDashboard() {
  return `<main><section class="admin-shell"><div class="container"><div class="admin-top"><div><div class="eyebrow">GIMS / Staff workspace</div><h1>Patient enquiries</h1><p>Review saved Contact, Doctor, Laboratory and Scan enquiries.</p></div><div class="staff-actions"><a class="button button-outline" href="/admin/careers">Careers management</a><button class="button button-outline" id="admin-logout">Log out</button></div></div><section class="admin-panel"><div class="panel-heading"><h2>Enquiry inbox</h2><button type="button" class="button button-outline" data-enquiries-refresh>Refresh</button></div><p data-enquiries-status role="status" aria-live="polite">Loading saved enquiries…</p><div data-enquiries-list></div><div class="staff-actions"><button type="button" class="button button-outline" data-enquiries-previous disabled>Previous</button><button type="button" class="button button-outline" data-enquiries-next disabled>Next</button></div></section></div></section></main>`;
}
export function bindEnquiriesDashboard() {
  const root = document.querySelector('[data-enquiries-list]');
  if (!root) return;
  const status = document.querySelector('[data-enquiries-status]');
  const previous = document.querySelector('[data-enquiries-previous]'), next = document.querySelector('[data-enquiries-next]');
  let offset = 0, nextOffset = null, csrfToken = '', sequence = 0;
  const request = async (path, options = {}) => {
    const response = await fetch(path, { credentials: 'same-origin', ...options, headers: { 'Content-Type':'application/json', 'X-CSRF-Token': csrfToken, ...options.headers } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'The request could not be completed.');
    return data;
  };
  async function load() {
    const current = ++sequence;
    status.textContent = 'Loading saved enquiries…';
    try {
      const auth = await request('/api/auth/me');
      if (!auth.authorized) throw new Error('Your session expired. Please sign in again.');
      csrfToken = auth.csrfToken;
      const data = await request(`/api/admin/enquiries?offset=${offset}`);
      if (!root.isConnected || current !== sequence) return;
      nextOffset = data.nextOffset;
      previous.disabled = offset === 0; next.disabled = nextOffset === null;
      root.innerHTML = data.enquiries.length ? data.enquiries.map(item => `<article class="staff-enquiry" data-enquiry-id="${escape(item.id)}"><div class="staff-enquiry-heading"><div><span class="eyebrow">${escape(item.type)} · ${escape(item.reference)}</span><h3>${escape(item.fullName)}</h3><p>${escape(item.mobile)}${item.email ? ` · ${escape(item.email)}` : ''}</p></div><label>Status<select data-enquiry-status aria-label="Enquiry status for ${escape(item.reference)}">${['New','Contacted','Scheduled','Closed'].map(value => `<option${value === item.status ? ' selected' : ''}>${value}</option>`).join('')}</select></label></div><p>${escape(item.service)}${item.preferredDate ? ` · ${escape(item.preferredDate)} · ${escape(item.timeSlot)}` : ''}</p><details><summary>View private enquiry details</summary><dl>${[['Date of birth',item.dob],['WhatsApp',item.whatsapp],['Referral source',item.referralSource],['Referrer',item.referrerName],['Organisation',item.referrerOrganization],['Message',item.details],['Recorded',item.createdAt]].filter(([,value])=>value).map(([label,value])=>`<dt>${escape(label)}</dt><dd>${escape(value)}</dd>`).join('')}</dl></details><div class="staff-actions"><span>Email status: ${escape(item.emailStatus)}</span>${item.documentFilename ? `<a class="button button-outline" href="/api/admin/enquiries/${encodeURIComponent(item.id)}/document" target="_blank" rel="noreferrer">Download ${escape(item.documentFilename)}</a>` : ''}${item.emailStatus !== 'sent' ? `<button type="button" class="button button-outline" data-retry-enquiry data-uncertain="${['sending','uncertain'].includes(item.emailStatus)}">Review / retry notification</button>` : ''}</div></article>`).join('') : '<p>No saved enquiries found.</p>';
      status.textContent = `${data.total} saved enquiries. Showing ${data.enquiries.length ? offset + 1 : 0}–${offset + data.enquiries.length}.`;
    } catch (error) { if (root.isConnected && current === sequence) status.textContent = error.message; }
  }
  root.addEventListener('change', async event => {
    if (!event.target.matches('[data-enquiry-status]')) return;
    const control = event.target, id = control.closest('[data-enquiry-id]').dataset.enquiryId;
    control.disabled = true;
    try { await request(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ status: control.value }) }); status.textContent = 'Enquiry status saved.'; }
    catch (error) { status.textContent = error.message; }
    finally { control.disabled = false; }
  });
  root.addEventListener('click', async event => {
    const button = event.target.closest('[data-retry-enquiry]');
    if (!button) return;
    const uncertain = button.dataset.uncertain === 'true';
    if (uncertain && !window.confirm('Check the intended mailboxes first. Confirm the earlier notification was NOT received before retrying; it may already have been delivered.')) return;
    button.disabled = true;
    try { await request(`/api/admin/enquiries/${encodeURIComponent(button.closest('[data-enquiry-id]').dataset.enquiryId)}/retry-email`, { method:'POST', body:JSON.stringify({ confirmUncertain:uncertain }) }); await load(); }
    catch (error) { status.textContent = error.message; button.disabled = false; }
  });
  previous.addEventListener('click', () => { offset = Math.max(0, offset - 50); load(); });
  next.addEventListener('click', () => { if (nextOffset !== null) { offset = nextOffset; load(); } });
  document.querySelector('[data-enquiries-refresh]').addEventListener('click', load);
  load();
}
