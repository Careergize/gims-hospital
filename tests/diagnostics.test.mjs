import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDiagnosticEnquiry, validatePrescription } from '../server/validation.mjs';

const base = {
  submissionId: '550e8400-e29b-41d4-a716-446655440000', type: 'labs', name: 'Validation Example', email: 'validation@example.invalid',
  mobile: '+231 770 000 000', whatsapp: '+231 770 000 000', dob: '1990-01-01', service: 'Hematology', preferredDate: '2027-01-01',
  timeSlot: 'Morning', referralSource: 'Self-referred', details: 'Validation only'
};

test('diagnostic enquiry accepts supported referral sources and requires referrer context when referred', () => {
  assert.equal(validateDiagnosticEnquiry(base).referralSource, 'Self-referred');
  assert.throws(() => validateDiagnosticEnquiry({ ...base, referralSource: 'Doctor' }), /referring doctor/i);
  assert.equal(validateDiagnosticEnquiry({ ...base, referralSource: 'Clinic', referrerOrganization: 'Example Clinic' }).referrerOrganization, 'Example Clinic');
});

test('diagnostic prescription validation accepts standard signatures and rejects disguised files', async () => {
  const pdf = await validatePrescription({ filename: 'request.pdf', data: Buffer.from('%PDF-1.7\nrequest\n%%EOF') });
  assert.equal(pdf.mime, 'application/pdf');
  const png = await validatePrescription({ filename: 'request.png', data: Buffer.from('89504e470d0a1a0a', 'hex') });
  assert.equal(png.mime, 'image/png');
  await assert.rejects(() => validatePrescription({ filename: 'request.pdf', data: Buffer.from('not a PDF') }), /could not be validated/i);
  assert.equal(await validatePrescription(null), null);
});
