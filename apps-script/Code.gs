/* GIMS Google backend. Only the server-side bridge possesses GIMS_BRIDGE_TOKEN.
 * Deploy as owner, with web-app access Anyone. Every POST is authenticated below.
 * Never share the spreadsheet/folders publicly. Never log requests or credentials.
 */
const GIMS_TABLES = ['Users', 'Enquiries', 'Careers', 'Applications', 'Sessions', 'RateLimits', 'Uploads', 'Audit'];
const GIMS_CHUNK_BYTES = 524288;
let GIMS_SPREADSHEET;
const GIMS_COLUMNS = {
  Users: ['email','role','disabled','createdAt','lastLoginAt'],
  Enquiries: ['reference','type','fullName','mobile','email','service','preferredDate','timeSlot','status','emailStatus','createdAt','documentFilename','details'],
  Careers: ['jobRole','department','qualification','yearsOfExperience','jobLocation','createdAt','deletedAt'],
  Applications: ['reference','jobRole','fullName','email','contactNumber','currentLocation','cvFilename','emailStatus','createdAt'],
  Sessions: ['email','expiresAt'], RateLimits: ['count','expiresAt'], Uploads: ['filename','kind','size','expiresAt'], Audit: ['action','recordId','at']
};

function setupGims() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('GIMS_BRIDGE_TOKEN')) props.setProperty('GIMS_BRIDGE_TOKEN', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''));
  if (!/^[a-f0-9]{64}$/i.test(props.getProperty('GIMS_BRIDGE_TOKEN') || '')) throw new Error('Invalid GIMS_BRIDGE_TOKEN script property.');
  let spreadsheet;
  if (props.getProperty('GIMS_SPREADSHEET_ID')) spreadsheet = SpreadsheetApp.openById(props.getProperty('GIMS_SPREADSHEET_ID'));
  else {
    spreadsheet = SpreadsheetApp.create('GIMS Hospital - Private Records');
    props.setProperty('GIMS_SPREADSHEET_ID', spreadsheet.getId());
  }
  GIMS_TABLES.forEach(function(name) {
    let sheet = spreadsheet.getSheetByName(name);
    if (!sheet) sheet = spreadsheet.insertSheet(name);
    if (!sheet.getLastRow()) { sheet.appendRow(['id', 'record_json'].concat(GIMS_COLUMNS[name])); sheet.setFrozenRows(1); }
    sheet.hideColumns(2);
    if (sheet.getRange(1, 1, 1, 2).getValues()[0].join(',') !== 'id,record_json') throw new Error('Unexpected sheet schema.');
  });
  ['GIMS_FILES_FOLDER_ID', 'GIMS_STAGING_FOLDER_ID'].forEach(function(key) {
    if (!props.getProperty(key)) props.setProperty(key, DriveApp.createFolder(key === 'GIMS_FILES_FOLDER_ID' ? 'GIMS Hospital - Private Uploads' : 'GIMS Hospital - Temporary Uploads').getId());
  });
  assertPrivate_(DriveApp.getFileById(spreadsheet.getId()));
  assertPrivate_(DriveApp.getFolderById(props.getProperty('GIMS_FILES_FOLDER_ID')));
  assertPrivate_(DriveApp.getFolderById(props.getProperty('GIMS_STAGING_FOLDER_ID')));
  SpreadsheetApp.flush();
  if (!ScriptApp.getProjectTriggers().some(function(t) { return t.getHandlerFunction() === 'cleanupGims'; })) ScriptApp.newTrigger('cleanupGims').timeBased().everyHours(1).create();
  // Mail authorization is requested during setup without sending a message.
  return { ready: true, spreadsheetId: spreadsheet.getId(), remainingEmailRecipients: MailApp.getRemainingDailyQuota() };
}

function doGet() { return output_({ ok: false, status: 403 }); }
function doPost(event) {
  let lock;
  try {
    if (!event || !event.postData || event.postData.contents.length > 12582912) fail_(413);
    const request = JSON.parse(event.postData.contents);
    const expected = PropertiesService.getScriptProperties().getProperty('GIMS_BRIDGE_TOKEN') || '';
    if (!/^[a-f0-9]{64}$/i.test(expected) || !equal_(String(request.token || ''), expected)) fail_(403);
    if (request.version !== 1 || typeof request.action !== 'string' || !request.data || typeof request.data !== 'object') fail_(400);
    lock = LockService.getScriptLock();
    if (!lock.tryLock(20000)) fail_(503);
    const data = dispatch_(request.action, request.data);
    SpreadsheetApp.flush();
    return output_({ ok: true, data: data });
  } catch (error) { return output_({ ok: false, status: error.gimsStatus || 503 }); }
  finally { if (lock) lock.releaseLock(); }
}

function output_(value) { return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON); }
function fail_(status) { const error = new Error('GIMS request failed.'); error.gimsStatus = status; throw error; }
function equal_(a, b) { let difference = a.length ^ b.length; for (let i = 0; i < b.length; i++) difference |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i); return difference === 0; }
function props_() { return PropertiesService.getScriptProperties(); }
function now_() { return new Date().toISOString(); }
function id_(value) { if (typeof value !== 'string' || !/^[a-f0-9-]{36}$/i.test(value)) fail_(400); return value; }
function hash_(value) { if (typeof value !== 'string' || !/^[a-f0-9]{64}$/i.test(value)) fail_(400); return value; }
function assertPrivate_(item) {
  if (item.getSharingAccess() !== DriveApp.Access.PRIVATE || item.getEditors().length || item.getViewers().length) fail_(503);
}
function sheet_(name) {
  if (GIMS_TABLES.indexOf(name) < 0) fail_(400);
  const id = props_().getProperty('GIMS_SPREADSHEET_ID');
  if (!id) fail_(503);
  GIMS_SPREADSHEET = GIMS_SPREADSHEET || SpreadsheetApp.openById(id);
  const sheet = GIMS_SPREADSHEET.getSheetByName(name);
  if (!sheet) fail_(503);
  return sheet;
}
function records_(name) {
  const sheet = sheet_(name), count = sheet.getLastRow() - 1;
  if (!count) return [];
  return sheet.getRange(2, 1, count, 2).getValues().map(function(row, index) {
    return { row: index + 2, id: String(row[0]), value: JSON.parse(row[1]) };
  });
}
function find_(name, id) { return records_(name).filter(function(row) { return row.id === id; })[0] || null; }
function save_(name, id, value) {
  const sheet = sheet_(name), existing = find_(name, id), encoded = JSON.stringify(value);
  // JSON starts with { and cannot become a spreadsheet formula. Raw form fields
  // never appear as user-controlled formulas, sheet names or column selectors.
  if (encoded.length > 45000) fail_(413);
  const cells = [id, encoded].concat(GIMS_COLUMNS[name].map(function(key) {
    return valueForCell_(value[key]);
  }));
  if (existing) sheet.getRange(existing.row, 1, 1, cells.length).setValues([cells]);
  else sheet.appendRow(cells);
  return value;
}
function valueForCell_(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'boolean' || typeof value === 'number') return value;
  const text = String(value);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}
function remove_(name, id) { const row = find_(name, id); if (row) sheet_(name).deleteRow(row.row); }
function audit_(action, id) { save_('Audit', Utilities.getUuid(), { action: action, recordId: id || '', at: now_() }); }
function required_(value, max) { if (typeof value !== 'string' || !value.trim() || value.length > max) fail_(400); return value; }
function ready_() {
  assertPrivate_(DriveApp.getFileById(props_().getProperty('GIMS_SPREADSHEET_ID')));
  assertPrivate_(DriveApp.getFolderById(props_().getProperty('GIMS_FILES_FOLDER_ID')));
  assertPrivate_(DriveApp.getFolderById(props_().getProperty('GIMS_STAGING_FOLDER_ID')));
  GIMS_TABLES.forEach(function(name) { sheet_(name); });
  return { ready: true, backend: 'apps-script', remainingEmailRecipients: MailApp.getRemainingDailyQuota() };
}
function safeJob_(job) {
  const clean = {};
  ['id','jobRole','department','yearsOfExperience','qualification','jobLocation','applicationNote','createdAt','updatedAt','deletedAt'].forEach(function(key) { clean[key] = job[key]; });
  return clean;
}
function page_(name, data, mapper) {
  const offset = Math.max(0, Math.min(100000, Math.floor(Number(data.offset) || 0)));
  let values = records_(name).map(function(row) { return row.value; }).reverse();
  if (name === 'Applications' && data.jobId) values = values.filter(function(item) { return item.jobId === data.jobId; });
  const total = values.length;
  return { items: values.slice(offset, offset + 50).map(mapper), offset: offset, total: total, nextOffset: offset + 50 < total ? offset + 50 : null };
}
function applicationView_(value) {
  const copy = Object.assign({}, value);
  delete copy.fileId; delete copy.payloadHash; delete copy.submissionId;
  return copy;
}
function enquiryView_(value) { return applicationView_(value); }

function rate_(data) {
  const rules = { login: [10,900,100], upload: [20,3600,100], enquiry: [20,3600,200], application: [20,3600,100] };
  const rule = rules[data.category];
  if (!rule) fail_(400);
  hash_(data.key);
  const window = Math.floor(Date.now() / (rule[1] * 1000));
  const ids = [data.category + ':' + data.key + ':' + window, data.category + ':global:' + window];
  ids.forEach(function(id, index) {
    const previous = find_('RateLimits', id);
    const value = previous ? previous.value : { count: 0, expiresAt: Date.now() + rule[1] * 2000 };
    value.count++;
    save_('RateLimits', id, value);
    if (value.count > (index ? rule[2] : rule[0])) fail_(429);
  });
  return { ok: true };
}

function stage_(data) {
  const row = find_('Uploads', hash_(data.tokenHash));
  if (!row || row.value.expiresAt < Date.now()) fail_(404);
  return row.value;
}
function uploadStart_(data) {
  hash_(data.tokenHash);
  if (['cv','prescription'].indexOf(data.kind) < 0 || data.chunkBytes !== GIMS_CHUNK_BYTES) fail_(400);
  const maximum = data.kind === 'cv' ? 5242880 : 8388608;
  if (!Number.isInteger(data.size) || data.size < 1 || data.size > maximum) fail_(413);
  required_(data.filename, 240);
  if (find_('Uploads', data.tokenHash)) fail_(409);
  save_('Uploads', data.tokenHash, { filename: data.filename, kind: data.kind, size: data.size, chunks: [], expiresAt: Date.now() + 3600000 });
  return { ok: true };
}
function uploadChunk_(data) {
  const stage = stage_(data), count = Math.ceil(stage.size / GIMS_CHUNK_BYTES);
  if (stage.finalFileId || !Number.isInteger(data.index) || data.index < 0 || data.index >= count || typeof data.base64 !== 'string' || data.base64.length > 699052) fail_(400);
  hash_(data.hash);
  const bytes = Utilities.base64Decode(data.base64), expected = Math.min(GIMS_CHUNK_BYTES, stage.size - data.index * GIMS_CHUNK_BYTES);
  if (bytes.length !== expected) fail_(400);
  if (stage.chunks[data.index]) { if (stage.chunks[data.index].hash !== data.hash) fail_(409); return { ok: true }; }
  const folder = DriveApp.getFolderById(props_().getProperty('GIMS_STAGING_FOLDER_ID'));
  assertPrivate_(folder);
  const file = folder.createFile(Utilities.newBlob(bytes, 'application/octet-stream', data.tokenHash + '-' + data.index));
  stage.chunks[data.index] = { id: file.getId(), hash: data.hash };
  save_('Uploads', data.tokenHash, stage);
  return { ok: true };
}
function uploadRead_(data) {
  const stage = stage_(data);
  if (stage.kind !== data.kind) fail_(400);
  if (stage.finalFileId) return fileData_(stage.finalFileId, stage.filename, stage.mime);
  const count = Math.ceil(stage.size / GIMS_CHUNK_BYTES);
  let bytes = [];
  for (let index = 0; index < count; index++) {
    if (!stage.chunks[index]) fail_(400);
    const blob = DriveApp.getFileById(stage.chunks[index].id).getBlob();
    bytes = bytes.concat(blob.getBytes());
  }
  if (bytes.length !== stage.size) fail_(400);
  return { filename: stage.filename, base64: Utilities.base64Encode(bytes) };
}
function privateFile_(file, uploadHash) {
  if (!file) return '';
  const allowed = ['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','image/png','image/jpeg'];
  if (allowed.indexOf(file.mime) < 0 || typeof file.base64 !== 'string' || file.base64.length > 11184812) fail_(400);
  const bytes = Utilities.base64Decode(file.base64);
  if (bytes.length !== file.size || bytes.length > 8388608 || bytes.length < 1) fail_(413);
  const folder = DriveApp.getFolderById(props_().getProperty('GIMS_FILES_FOLDER_ID'));
  assertPrivate_(folder);
  const created = folder.createFile(Utilities.newBlob(bytes, file.mime, required_(file.filename, 240)));
  assertPrivate_(created);
  if (uploadHash) {
    const stage = stage_({ tokenHash: uploadHash });
    stage.finalFileId = created.getId(); stage.mime = file.mime;
    save_('Uploads', uploadHash, stage);
  }
  return created.getId();
}
function fileData_(id, filename, mime) {
  const file = DriveApp.getFileById(id);
  assertPrivate_(file);
  const blob = file.getBlob();
  return { filename: filename, mime: mime || blob.getContentType(), base64: Utilities.base64Encode(blob.getBytes()) };
}

function submit_(name, data) {
  const input = name === 'Applications' ? data.applicant : data.enquiry;
  if (!input || typeof input !== 'object') fail_(400);
  id_(input.submissionId); id_(data.id); hash_(data.payloadHash);
  const existing = records_(name).filter(function(row) { return row.value.submissionId === input.submissionId; })[0];
  if (existing) {
    if (existing.value.payloadHash !== data.payloadHash) fail_(409);
    return { reference: existing.value.reference, emailStatus: existing.value.emailStatus, message: 'Already recorded. Do not submit again.' };
  }
  let record;
  if (name === 'Applications') {
    const job = find_('Careers', id_(input.jobId));
    if (!job || job.value.deletedAt) fail_(409);
    if (!data.file || data.file.size > 5242880) fail_(400);
    record = { jobId: input.jobId, jobRole: job.value.jobRole, jobSnapshot: safeJob_(job.value), fullName: required_(input.fullName,160),
      email: required_(input.email,254), contactNumber: required_(input.contactNumber,60), currentLocation: required_(input.currentLocation,240),
      cvFilename: data.file.filename, cvMime: data.file.mime, cvSize: data.file.size };
  } else {
    if (['doctor','contact','labs','scan'].indexOf(input.type) < 0) fail_(400);
    required_(input.fullName,160); required_(input.mobile,60); required_(input.service,160);
    if (['doctor','contact'].indexOf(input.type) >= 0 && data.file) fail_(400);
    record = Object.assign({}, input, { status: 'New', documentFilename: data.file ? data.file.filename : '', documentMime: data.file ? data.file.mime : '' });
  }
  Object.assign(record, { id: data.id, reference: required_(data.reference,80), submissionId: input.submissionId, payloadHash: data.payloadHash,
    fileId: privateFile_(data.file, data.uploadHash), createdAt: now_(), emailStatus: 'pending', emailAttempts: 0 });
  save_(name, data.id, record);
  SpreadsheetApp.flush(); // Durable record first. Mail failure never erases the saved record.
  let emailStatus = 'uncertain';
  try { emailStatus = notify_(name, record, false); } catch (error) { /* saved record remains authoritative */ }
  audit_(name + '.submit', data.id);
  return { reference: record.reference, emailStatus: emailStatus, message: 'Recorded. Email notification status is shown separately.' };
}
function notify_(name, record, confirmUncertain) {
  if (record.emailStatus === 'sent') return 'sent';
  if (['sending','uncertain'].indexOf(record.emailStatus) >= 0 && !confirmUncertain) fail_(409);
  if (record.emailAttempts >= 5) fail_(429);
  const contact = name === 'Enquiries' && record.type === 'contact', recipients = contact ? 2 : 1;
  if (MailApp.getRemainingDailyQuota() < recipients) {
    record.emailStatus = 'pending'; save_(name, record.id, record); return 'pending';
  }
  record.emailStatus = 'sending'; record.emailAttempts++; record.emailLockedAt = now_();
  save_(name, record.id, record); SpreadsheetApp.flush();
  const message = {
    to: name === 'Applications' ? 'hr@gimshealth.org' : 'admin@gimshealth.org',
    name: 'GIMS Hospital', subject: ('GIMS ' + (name === 'Applications' ? 'Careers application' : record.type + ' enquiry') + ' ' + record.reference).replace(/[\r\n]/g,''),
    body: 'A new ' + (name === 'Applications' ? 'Careers application' : 'enquiry') + ' has been recorded.\n\nReference: ' + record.reference + '\n\nSign in to the GIMS staff dashboard to review the private details and download any document.\nhttps://www.gimshealth.org/admin\n\nAn enquiry is not a confirmed appointment.'
  };
  if (contact) message.cc = 'info@gimshealth.org';
  if (record.email) message.replyTo = record.email;
  // Minimise private data in mail; documents stay in private Drive and dashboard.
  try {
    MailApp.sendEmail(message);
    record.emailStatus = 'sent'; record.emailSentAt = now_(); record.emailLockedAt = null;
  } catch (error) { record.emailStatus = 'uncertain'; }
  save_(name, record.id, record); SpreadsheetApp.flush();
  return record.emailStatus;
}

function dispatch_(action, data) {
  if (action === 'health') return ready_();
  if (action === 'rate.consume') return rate_(data);
  if (action === 'mail.status') return { ok: true, configured: true, messageSent: false, remainingRecipients: MailApp.getRemainingDailyQuota() };
  if (action === 'upload.start') return uploadStart_(data);
  if (action === 'upload.chunk') return uploadChunk_(data);
  if (action === 'upload.read') return uploadRead_(data);
  if (action === 'session.create') {
    hash_(data.tokenHash); hash_(data.csrfToken); hash_(data.revision);
    const email = required_(data.email,254);
    const users = records_('Users');
    let user = users.filter(function(row) { return row.value.email === email; })[0];
    if (user && user.value.disabled) fail_(403);
    if (!user) { const id = Utilities.getUuid(); user = { value: { id: id, email: email, role: 'admin', createdAt: now_(), disabled: false } }; }
    user.value.lastLoginAt = now_(); save_('Users', user.value.id, user.value);
    save_('Sessions', data.tokenHash, { email: email, csrfToken: data.csrfToken, revision: data.revision, expiresAt: Date.now() + 28800000 });
    audit_('staff.login', user.value.id); return { ok: true };
  }
  if (action === 'session.get') {
    const row = find_('Sessions', hash_(data.tokenHash));
    if (!row || row.value.expiresAt < Date.now() || row.value.revision !== data.revision) return { session: null };
    const user = records_('Users').filter(function(item) { return item.value.email === row.value.email; })[0];
    return { session: user && !user.value.disabled ? row.value : null };
  }
  if (action === 'session.delete') { remove_('Sessions', hash_(data.tokenHash)); return { ok: true }; }
  if (action === 'jobs.public' || action === 'jobs.list') {
    if (action === 'jobs.public') ready_();
    let jobs = records_('Careers').map(function(row) { return safeJob_(row.value); }).reverse();
    if (action === 'jobs.public') jobs = jobs.filter(function(job) { return !job.deletedAt; });
    return { jobs: jobs, mailReady: true };
  }
  if (['jobs.create','jobs.update','jobs.archive'].indexOf(action) >= 0) {
    id_(data.id);
    const previous = find_('Careers', data.id);
    if (action === 'jobs.create' && previous) fail_(409);
    if (action !== 'jobs.create' && (!previous || previous.value.deletedAt)) fail_(404);
    const job = previous ? previous.value : { id: data.id, createdAt: now_(), deletedAt: null };
    if (action === 'jobs.archive') job.deletedAt = now_();
    else {
      if (!data.job) fail_(400);
      ['jobRole','department','yearsOfExperience','qualification','jobLocation'].forEach(function(key) { job[key] = required_(data.job[key], key === 'qualification' ? 2000 : 240); });
      job.applicationNote = 'CVs can also be sent to hr@gimshealth.org';
    }
    job.updatedAt = now_(); save_('Careers', data.id, job); audit_(action, data.id);
    return { job: safeJob_(job), ok: true };
  }
  if (action === 'enquiries.submit') return submit_('Enquiries', data);
  if (action === 'applications.submit') return submit_('Applications', data);
  if (action === 'applications.list') {
    const result = page_('Applications', data, applicationView_);
    return { applications: result.items, offset: result.offset, total: result.total, nextOffset: result.nextOffset, limit: 50, mailReady: true };
  }
  if (action === 'enquiries.list') {
    const result = page_('Enquiries', data, enquiryView_);
    return { enquiries: result.items, offset: result.offset, total: result.total, nextOffset: result.nextOffset, limit: 50 };
  }
  if (action === 'enquiries.status') {
    if (['New','Contacted','Scheduled','Closed'].indexOf(data.status) < 0) fail_(400);
    const row = find_('Enquiries', id_(data.id)); if (!row) fail_(404);
    row.value.status = data.status; row.value.updatedAt = now_(); save_('Enquiries', data.id, row.value); audit_(action, data.id);
    return { ok: true };
  }
  if (['applications.file','enquiries.file','applications.retry','enquiries.retry'].indexOf(action) >= 0) {
    const name = action.indexOf('applications.') === 0 ? 'Applications' : 'Enquiries';
    const row = find_(name, id_(data.id)); if (!row) fail_(404);
    if (action.endsWith('.file')) {
      if (!row.value.fileId) fail_(404);
      return fileData_(row.value.fileId, row.value.cvFilename || row.value.documentFilename, row.value.cvMime || row.value.documentMime);
    }
    const status = notify_(name, row.value, data.confirmUncertain === true); audit_(action, data.id); return { emailStatus: status };
  }
  fail_(404);
}

// Removes expired temporary chunks/sessions/rate buckets only. It never deletes
// final documents, jobs, enquiries or applications. No automatic uncertain resend.
function cleanupGims() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;
  try {
    ['Uploads','Sessions','RateLimits'].forEach(function(name) {
      records_(name).reverse().forEach(function(row) {
        if (row.value.expiresAt >= Date.now()) return;
        if (name === 'Uploads') (row.value.chunks || []).forEach(function(chunk) { if (chunk) try { DriveApp.getFileById(chunk.id).setTrashed(true); } catch (error) {} });
        sheet_(name).deleteRow(row.row);
      });
    });
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
}
