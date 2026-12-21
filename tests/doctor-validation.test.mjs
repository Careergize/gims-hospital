import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePatientEnquiry, validateDiagnosticEnquiry } from '../server/validation.mjs';
import { departments } from '../shared/departments.mjs';

const base = {
  submissionId: '550e8400-e29b-41d4-a716-446655440000', type: 'doctor', name: 'Synthetic Example', email: 'test@example.invalid',
  mobile: '+231 770 000 000', whatsapp: '+231 770 000 000', dob: '1990-01-01', service: 'Pediatrics',
  preferredDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10), timeSlot: 'Morning', details: 'Synthetic only'
};

test('Doctor validation accepts every catalogue department without diagnostic referral fields', () => {
  for (const [service] of departments) {
    const result = validatePatientEnquiry({ ...base, service });
    assert.equal(result.type, 'doctor');
    assert.equal(result.service, service);
    assert.equal(result.referralSource, 'Not applicable');
    assert.equal(result.referrerName, '');
    assert.equal(result.referrerOrganization, '');
  }
  const result = validatePatientEnquiry({ ...base, referralSource: 'Doctor', referrerName: 'ignored', referrerOrganization: 'ignored' });
  assert.equal(result.referralSource, 'Not applicable');
  assert.equal(result.referrerName, '');
});

test('Doctor validation rejects unsupported departments, types, dates, time slots and unsafe notes', () => {
  for (const patch of [
    { service: 'Unknown department' }, { type: 'contact' }, { submissionId: 'invalid' },
    { dob: '2030-02-30' }, { dob: '2999-01-01' }, { preferredDate: '1990-01-01' }, { preferredDate: '2099-02-30' },
    { timeSlot: 'Midnight' }, { email: 'bad\r\nBcc: victim@example.invalid' }, { mobile: 'invalid' },
    { details: 'x'.repeat(4001) }, { details: 'bad\u0000notes' }, { details: {} }, { website: 'bot' }
  ]) assert.throws(() => validatePatientEnquiry({ ...base, ...patch }));
  for (const field of ['name', 'email', 'mobile', 'whatsapp', 'dob', 'service', 'preferredDate', 'timeSlot']) {
    assert.throws(() => validatePatientEnquiry({ ...base, [field]: '' }));
  }
});

test('legacy diagnostics validation remains Labs/Scan-only and retains referral rules', () => {
  assert.throws(() => validateDiagnosticEnquiry(base), /diagnostic enquiry type/i);
  assert.throws(() => validatePatientEnquiry({ ...base, type: 'labs', service: 'Hematology' }), /referral source/i);
  assert.throws(() => validatePatientEnquiry({ ...base, type: 'scan', service: 'Ultrasound', referralSource: 'Doctor' }), /referring/i);
  assert.equal(validateDiagnosticEnquiry({ ...base, type: 'labs', service: 'Hematology', referralSource: 'Self-referred' }).type, 'labs');
});
