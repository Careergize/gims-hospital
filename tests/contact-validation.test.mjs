import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL, contactServices } from '../shared/contact.mjs';
import { validateContactEnquiry, validatePatientEnquiry, validateDiagnosticEnquiry, PublicError } from '../server/validation.mjs';

const base = {
  submissionId: '550e8400-e29b-41d4-a716-446655440000', name: 'Synthetic Contact Example',
  phone: '+231 770 000 000', service: 'General Consultation', message: 'Synthetic contact validation only'
};
const blankFields = ['email', 'whatsapp', 'dob', 'preferredDate', 'timeSlot', 'referrerName', 'referrerOrganization'];
function rejects(patch) {
  assert.throws(() => validateContactEnquiry({ ...base, ...patch }), error => error instanceof PublicError && error.status === 400);
}

test('contact constants preserve the approved fixed recipients and exact six current select labels', () => {
  assert.equal(CONTACT_PRIMARY_EMAIL, 'admin@gimshealth.org');
  assert.equal(CONTACT_COPY_EMAIL, 'info@gimshealth.org');
  assert.deepEqual(contactServices, [
    '24/7 Walk-In & Emergency Inquiry', 'General Consultation', 'Diagnostics & Lab',
    'International Insurance / Billing', 'Corporate Health Services', 'Other'
  ]);
});

test('contact validation maps the minimal form into the common enquiry object without medical requirements', () => {
  assert.deepEqual(validateContactEnquiry(base), {
    submissionId: base.submissionId, type: 'contact', fullName: base.name, mobile: base.phone,
    service: base.service, details: base.message, email: '', whatsapp: '', dob: '', preferredDate: '',
    timeSlot: '', referralSource: 'Not applicable', referrerName: '', referrerOrganization: ''
  });
  for (const service of contactServices) assert.equal(validateContactEnquiry({ ...base, service, type: 'contact' }).service, service);
});

test('contact validation trims text and normalizes the UUID while allowing an omitted or blank message', () => {
  const result = validateContactEnquiry({ ...base, submissionId: base.submissionId.toUpperCase(), name: `  ${base.name}  `,
    phone: `  ${base.phone}  `, message: '  First line\nSecond line\twith context  ' });
  assert.equal(result.submissionId, base.submissionId);
  assert.equal(result.fullName, base.name);
  assert.equal(result.mobile, base.phone);
  assert.equal(result.details, 'First line\nSecond line\twith context');
  for (const message of [undefined, '', '   ']) assert.equal(validateContactEnquiry({ ...base, message }).details, '');
});

test('contact validation accepts inclusive name, phone, and optional-message length boundaries', () => {
  const result = validateContactEnquiry({ ...base, name: 'N'.repeat(160), phone: '7'.repeat(60), message: 'M'.repeat(4000) });
  assert.equal(result.fullName.length, 160);
  assert.equal(result.mobile.length, 60);
  assert.equal(result.details.length, 4000);
  assert.equal(validateContactEnquiry({ ...base, phone: '1234567' }).mobile, '1234567');
  assert.equal(validateContactEnquiry({ ...base, phone: '+231 (770) 000-000' }).mobile, '+231 (770) 000-000');
});

test('contact validation rejects missing, non-string, oversized, or invalid required form values', () => {
  for (const field of ['submissionId', 'name', 'phone', 'service']) {
    for (const value of [undefined, null, '', '   ', 1234567, {}, []]) rejects({ [field]: value });
  }
  for (const patch of [
    { submissionId: 'not-a-uuid' }, { submissionId: '550e8400-e29b-01d4-a716-446655440000' },
    { submissionId: '550e8400-e29b-41d4-1716-446655440000' }, { name: 'N'.repeat(161) },
    { phone: '7'.repeat(61) }, { phone: '123456' }, { phone: '+ ( ) - 12345' },
    { phone: 'call 1234567' }, { phone: '1234567@example.invalid' },
    { service: 'Unknown department' }, { service: 'general consultation' }, { service: 'Hematology' }
  ]) rejects(patch);
});

test('contact message is optional plain text, never silently coerced or truncated', () => {
  for (const message of [null, 0, false, {}, [], ['message'], 'M'.repeat(4001)]) rejects({ message });
  for (const control of ['\u0000', '\u0001', '\u0008', '\u000b', '\u000c', '\u000e', '\u001f', '\u007f']) {
    rejects({ message: `Synthetic${control}message` });
    rejects({ name: `Synthetic${control}name` });
    rejects({ phone: `123${control}4567` });
  }
});

test('contact rejects a filled honeypot and any supplied non-contact type', () => {
  assert.equal(validateContactEnquiry({ ...base, website: '' }).type, 'contact');
  rejects({ website: 'https://bot.example.invalid' });
  for (const type of ['doctor', 'labs', 'scan', 'Contact', '', null, 1, {}, []]) rejects({ type });
});

test('untrusted recipient and medical fields cannot populate the contact enquiry', () => {
  const result = validateContactEnquiry({ ...base, type: 'contact', email: 'attacker@example.invalid',
    mobile: '9999999', whatsapp: '9999999', dob: '1990-01-01', preferredDate: '2027-01-01', timeSlot: 'Morning',
    referralSource: 'Doctor', referrerName: 'Ignored referrer', referrerOrganization: 'Ignored organization',
    details: 'Ignored medical details', to: 'attacker@example.invalid', cc: 'attacker@example.invalid', bcc: 'attacker@example.invalid' });
  for (const field of blankFields) assert.equal(result[field], '', `${field} must be blank`);
  assert.equal(result.mobile, base.phone);
  assert.equal(result.details, base.message);
  assert.equal(result.referralSource, 'Not applicable');
  for (const field of ['to', 'cc', 'bcc', 'phone', 'message']) assert.equal(Object.hasOwn(result, field), false);
});

test('patient and legacy diagnostics validators still reject contact rather than widening their contracts', () => {
  const patient = { ...base, type: 'contact', email: 'test@example.invalid', mobile: base.phone, whatsapp: base.phone,
    dob: '1990-01-01', preferredDate: '2027-01-01', timeSlot: 'Morning', referralSource: 'Self-referred' };
  assert.throws(() => validatePatientEnquiry(patient), /enquiry type/i);
  assert.throws(() => validateDiagnosticEnquiry(patient), /diagnostic enquiry type/i);
});
