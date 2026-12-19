import { extname, basename } from 'node:path';
import { createHash } from 'node:crypto';
import Busboy from 'busboy';
import yauzl from 'yauzl';
import CFB from 'cfb';
import { PDFDocument, PDFDict, PDFName } from 'pdf-lib';
import { departments } from '../shared/departments.mjs';
import { contactServices } from '../shared/contact.mjs';

export const MAX_CV_BYTES = 5 * 1024 * 1024;
export const MAX_DIAGNOSTIC_UPLOAD_BYTES = 8 * 1024 * 1024;
export const APPLICATION_NOTE = 'CVs can also be sent to hr@gimshealth.org';
export class PublicError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export function uuid(value) {
  if (typeof value !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) throw new PublicError(400, 'Invalid reference. Please reload the page.');
  return value.toLowerCase();
}
function text(value, label, max) {
  if (typeof value !== 'string') throw new PublicError(400, `${label} is required.`);
  const result = value.trim();
  if (!result || result.length > max || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(result)) throw new PublicError(400, `${label} is required and must be no more than ${max} characters.`);
  return result;
}
export function validateJob(body) {
  return {
    jobRole: text(body.jobRole, 'Job Role', 160),
    department: text(body.department, 'Department', 160),
    yearsOfExperience: text(body.yearsOfExperience, 'Years of Experience', 120),
    qualification: text(body.qualification, 'Qualification', 2000),
    jobLocation: text(body.jobLocation, 'Job Location', 240),
    applicationNote: APPLICATION_NOTE
  };
}
export function validateApplicant(fields) {
  if (fields.website) throw new PublicError(400, 'Unable to accept this submission.');
  const applicant = {
    jobId: uuid(fields.jobId), submissionId: uuid(fields.submissionId),
    fullName: text(fields.fullName, 'Full Name', 160),
    email: text(fields.email, 'Email ID', 254).toLowerCase(),
    contactNumber: text(fields.contactNumber, 'Contact Number', 60),
    currentLocation: text(fields.currentLocation, 'Current Location', 240)
  };
  if (!/^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/.test(applicant.email)) throw new PublicError(400, 'Enter a valid Email ID.');
  if (!/^[+\d\s().-]{7,60}$/.test(applicant.contactNumber) || applicant.contactNumber.replace(/\D/g, '').length < 7) throw new PublicError(400, 'Enter a valid Contact Number with country code where needed.');
  return applicant;
}
export function parseUpload(request) {
  return new Promise((resolve, reject) => {
    let parser;
    try { parser = Busboy({ headers: request.headers, limits: { fileSize: MAX_CV_BYTES, files: 1, fields: 7, parts: 8, fieldSize: 2048 } }); }
    catch { return reject(new PublicError(400, 'Submit the form with a PDF, DOC, or DOCX resume attachment.')); }
    const fields = {}; let upload; let failure;
    parser.on('field', (name, value, info) => {
      if (info.valueTruncated || Object.hasOwn(fields, name)) failure = new PublicError(400, 'Invalid or oversized form field.');
      fields[name] = value;
    });
    parser.on('file', (name, stream, info) => {
      if (name !== 'cv' || upload) { failure = new PublicError(400, 'Attach exactly one resume file.'); stream.resume(); return; }
      upload = { filename: info.filename, chunks: [] };
      stream.on('limit', () => { failure = new PublicError(413, 'Your resume must be 5 MB or smaller.'); });
      stream.on('data', chunk => upload.chunks.push(chunk));
      stream.on('error', () => reject(new PublicError(400, 'The resume upload was interrupted.')));
    });
    for (const event of ['partsLimit','filesLimit','fieldsLimit']) parser.on(event, () => { failure = new PublicError(400, 'Too many form fields or files.'); });
    parser.on('error', () => reject(new PublicError(400, 'The resume upload could not be read.')));
    request.on('aborted', () => reject(new PublicError(400, 'The upload was interrupted.')));
    parser.on('close', () => {
      if (failure) return reject(failure);
      if (!upload) return reject(new PublicError(400, 'Upload Resume / CV is required.'));
      resolve({ fields, file: { filename: upload.filename, data: Buffer.concat(upload.chunks) } });
    });
    request.pipe(parser);
  });
}
async function validateDocx(data) {
  return new Promise((resolve, reject) => {
    yauzl.fromBuffer(data, { lazyEntries: true, validateEntrySizes: true }, (error, zip) => {
      if (error) return reject(new PublicError(400, 'This DOCX file is not a valid Word document.'));
      let files = 0, bytes = 0, documentFound = false, typesFound = false, settled = false;
      const fail = () => { if (!settled) { settled = true; zip.close(); reject(new PublicError(400, 'Use an unencrypted, macro-free DOCX resume.')); } };
      zip.on('error', fail);
      zip.on('entry', entry => {
        files++; bytes += entry.uncompressedSize;
        if (files > 1000 || bytes > 30 * 1024 * 1024 || /(?:vbaProject\.bin$|(?:^|\/)(?:embeddings|activeX|customUI)\/)/i.test(entry.fileName) || (entry.generalPurposeBitFlag & 1)) return fail();
        if (entry.fileName === '[Content_Types].xml') typesFound = true;
        if (entry.fileName === 'word/document.xml' || entry.fileName.endsWith('.rels') || entry.fileName === '[Content_Types].xml') {
          if (entry.uncompressedSize > 10 * 1024 * 1024) return fail();
          zip.openReadStream(entry, (err, stream) => {
            if (err) return fail();
            const chunks = [];
            stream.on('data', chunk => chunks.push(chunk)); stream.on('error', fail);
            stream.on('end', () => {
              const xml = Buffer.concat(chunks).toString('utf8');
              if (entry.fileName === 'word/document.xml') documentFound = /<(?:\w+:)?document[\s>]/.test(xml);
              if (/macroEnabled|vbaProject|activeX|oleObject/i.test(xml)) return fail();
              if (entry.fileName.endsWith('.rels')) {
                const externalActive = [...xml.matchAll(/<Relationship\b[^>]*>/gi)].some(([tag]) => /TargetMode=["']External["']/i.test(tag) && !/Type=["'][^"']*\/hyperlink["']/i.test(tag));
                if (externalActive) return fail();
              }
              zip.readEntry();
            });
          });
        } else zip.readEntry();
      });
      zip.on('end', () => { if (!settled) { settled = true; if (documentFound && typesFound) resolve(); else reject(new PublicError(400, 'This DOCX file is not a valid Word document.')); } });
      zip.readEntry();
    });
  });
}
export async function validateCv(file) {
  const filename = basename(String(file.filename || '').replace(/\\/g, '/')).replace(/[\r\n\x00-\x1f\x7f]/g, '').slice(0, 240);
  const extension = extname(filename).toLowerCase();
  const data = file.data;
  if (!Buffer.isBuffer(data) || !data.length || data.length > MAX_CV_BYTES) throw new PublicError(413, 'Upload a non-empty resume of 5 MB or smaller.');
  const types = { '.pdf': 'application/pdf', '.doc': 'application/msword', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
  if (!types[extension]) throw new PublicError(400, 'Accepted resume formats are PDF, DOC, and DOCX only.');
  if (extension === '.pdf') {
    if (!data.subarray(0, 1024).toString('latin1').startsWith('%PDF-') || !data.subarray(Math.max(0, data.length - 2048)).toString('latin1').includes('%%EOF')) throw new PublicError(400, 'This PDF file could not be validated. Export your resume as a standard PDF.');
    try {
      const document = await PDFDocument.load(data, { ignoreEncryption: false, throwOnInvalidObject: true, updateMetadata: false });
      if (!document.getPageCount() || document.getPageCount() > 100) throw new Error('Invalid page count');
      const forbidden = ['JavaScript','JS','AA','OpenAction','Launch','EmbeddedFiles','RichMedia','XFA'];
      for (const [, object] of document.context.enumerateIndirectObjects()) {
        if (object instanceof PDFDict && forbidden.some(key => object.has(PDFName.of(key)))) throw new Error('Active PDF content');
      }
      if (forbidden.some(key => document.catalog.has(PDFName.of(key)))) throw new Error('Active PDF catalog');
    } catch { throw new PublicError(400, 'Use an unencrypted, standard PDF resume without scripts, embedded files, or active forms.'); }

  } else if (extension === '.doc') {
    try {
      const document = CFB.read(data, { type: 'buffer' });
      const word = CFB.find(document, 'WordDocument');
      if (!data.subarray(0, 8).equals(Buffer.from('d0cf11e0a1b11ae1','hex')) || !word || word.content.length < 32 || word.content.readUInt16LE(0) !== 0xa5ec || (word.content.readUInt16LE(10) & 0x8100)) throw new Error('Invalid DOC');
      if (document.FullPaths.some(path => /(?:VBA|Macros|ObjectPool|embeddings|activeX)\//i.test(path))) throw new Error('Macro DOC');
    } catch { throw new PublicError(400, 'Use a valid, macro-free DOC resume, or export it as PDF.'); }
  } else await validateDocx(data);
  return { filename, data, mime: types[extension], size: data.length };
}
export function payloadHash(applicant, cv) {
  return createHash('sha256').update(JSON.stringify(applicant)).update(cv?.data || Buffer.alloc(0)).digest('hex');
}

export function parseDiagnosticUpload(request) {
  return new Promise((resolve, reject) => {
    let parser;
    try { parser = Busboy({ headers: request.headers, limits: { fileSize: MAX_DIAGNOSTIC_UPLOAD_BYTES, files: 1, fields: 16, parts: 17, fieldSize: 4096 } }); }
    catch { return reject(new PublicError(400, 'Submit the enquiry using the GIMS form.')); }
    const fields = {}; let upload; let failure;
    parser.on('field', (name, value, info) => {
      if (info.valueTruncated || Object.hasOwn(fields, name)) failure = new PublicError(400, 'Invalid or oversized form field.');
      fields[name] = value;
    });
    parser.on('file', (name, stream, info) => {
      if (name !== 'prescription' || upload) { failure = new PublicError(400, 'Attach one prescription or referral document only.'); stream.resume(); return; }
      if (!info.filename) { stream.resume(); return; }
      upload = { filename: info.filename, chunks: [] };
      stream.on('limit', () => { failure = new PublicError(413, 'The prescription or referral document must be 8 MB or smaller.'); });
      stream.on('data', chunk => upload.chunks.push(chunk));
      stream.on('error', () => reject(new PublicError(400, 'The document upload was interrupted.')));
    });
    for (const event of ['partsLimit','filesLimit','fieldsLimit']) parser.on(event, () => { failure = new PublicError(400, 'Too many form fields or files.'); });
    parser.on('error', () => reject(new PublicError(400, 'The document upload could not be read.')));
    request.on('aborted', () => reject(new PublicError(400, 'The upload was interrupted.')));
    parser.on('close', () => {
      if (failure) return reject(failure);
      resolve({ fields, file: upload ? { filename: upload.filename, data: Buffer.concat(upload.chunks) } : null });
    });
    request.pipe(parser);
  });
}

const DIAGNOSTIC_REFERRAL_SOURCES = new Set(['Doctor', 'Hospital', 'Clinic', 'Self-referred', 'Other']);
const DOCTOR_DEPARTMENTS = new Set(departments.map(([name]) => name));
function validCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
export function validatePatientEnquiry(fields) {
  if (fields.website) throw new PublicError(400, 'Unable to accept this submission.');
  const type = text(fields.type, 'Enquiry type', 20);
  if (!['doctor', 'labs', 'scan'].includes(type)) throw new PublicError(400, 'Choose a valid enquiry type.');
  const doctor = type === 'doctor';
  const enquiry = {
    submissionId: uuid(fields.submissionId), type, fullName: text(fields.name, 'Full Name', 160),
    email: text(fields.email, 'Email ID', 254).toLowerCase(), mobile: text(fields.mobile, 'Mobile number', 60), whatsapp: text(fields.whatsapp, 'WhatsApp number', 60),
    dob: text(fields.dob, 'Date of birth', 20), service: text(fields.service, 'Service', 160), preferredDate: text(fields.preferredDate, 'Preferred hospital visit date', 20),
    timeSlot: text(fields.timeSlot, 'Preferred time slot', 40), referralSource: doctor ? 'Not applicable' : text(fields.referralSource, 'Referral source', 40),
    referrerName: doctor ? '' : String(fields.referrerName || '').trim().slice(0, 160), referrerOrganization: doctor ? '' : String(fields.referrerOrganization || '').trim().slice(0, 240),
    details: String(fields.details || '').trim().slice(0, 4000)
  };
  if (!/^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/.test(enquiry.email)) throw new PublicError(400, 'Enter a valid Email ID.');
  for (const value of [enquiry.mobile, enquiry.whatsapp]) if (!/^[+\d\s().-]{7,60}$/.test(value) || value.replace(/\D/g, '').length < 7) throw new PublicError(400, 'Enter valid phone numbers.');
  if (doctor) {
    if (!DOCTOR_DEPARTMENTS.has(enquiry.service)) throw new PublicError(400, 'Choose a department from the Doctor enquiry form.');
    const today = new Date().toISOString().slice(0, 10);
    if (!validCalendarDate(enquiry.dob) || enquiry.dob > today) throw new PublicError(400, 'Enter a valid date of birth that is not in the future.');
    if (!validCalendarDate(enquiry.preferredDate) || enquiry.preferredDate < today) throw new PublicError(400, 'Choose a valid hospital visit date today or later.');
    if (!['Morning', 'Afternoon', 'Evening'].includes(enquiry.timeSlot)) throw new PublicError(400, 'Choose a valid time slot.');
    if (fields.details !== undefined && (typeof fields.details !== 'string' || fields.details.trim().length > 4000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(fields.details))) throw new PublicError(400, 'Enquiry details must be plain text of no more than 4000 characters.');
    return enquiry;
  }
  if (!DIAGNOSTIC_REFERRAL_SOURCES.has(enquiry.referralSource)) throw new PublicError(400, 'Choose how you were referred.');
  if (['Doctor', 'Hospital', 'Clinic'].includes(enquiry.referralSource) && !enquiry.referrerOrganization && !enquiry.referrerName) throw new PublicError(400, 'Add the referring doctor, hospital, or clinic name.');
  return enquiry;
}
export function validateDiagnosticEnquiry(fields) {
  if (!['labs', 'scan'].includes(fields.type)) throw new PublicError(400, 'Choose a valid diagnostic enquiry type.');
  return validatePatientEnquiry(fields);
}

export function validateContactEnquiry(fields) {
  if (fields.website) throw new PublicError(400, 'Unable to accept this submission.');
  if (fields.type !== undefined && fields.type !== 'contact') throw new PublicError(400, 'Use the Contact enquiry form.');
  const fullName = text(fields.name, 'Full Name', 160);
  const mobile = text(fields.phone, 'Phone / WhatsApp Number', 60);
  const service = text(fields.service, 'Inquiry type', 160);
  if (!/^[+\d\s().-]{7,60}$/.test(mobile) || mobile.replace(/\D/g, '').length < 7) throw new PublicError(400, 'Enter a valid Phone / WhatsApp Number.');
  if (!contactServices.includes(service)) throw new PublicError(400, 'Choose an inquiry type from the Contact form.');
  if (fields.message !== undefined && (typeof fields.message !== 'string' || fields.message.trim().length > 4000 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(fields.message))) throw new PublicError(400, 'Message must be plain text of no more than 4000 characters.');
  // The shared private table uses strings for appointment-only fields. Contact
  // records leave them empty rather than inventing a date or collecting more data.
  return {
    submissionId: uuid(fields.submissionId), type: 'contact', fullName, mobile, service,
    details: (fields.message || '').trim(), email: '', whatsapp: '', dob: '',
    preferredDate: '', timeSlot: '', referralSource: 'Not applicable',
    referrerName: '', referrerOrganization: ''
  };
}

export async function validatePrescription(file) {
  if (!file) return null;
  const filename = basename(String(file.filename || '').replace(/\\/g, '/')).replace(/[\r\n\x00-\x1f\x7f]/g, '').slice(0, 240);
  const extension = extname(filename).toLowerCase();
  const data = file.data;
  if (!Buffer.isBuffer(data) || !data.length || data.length > MAX_DIAGNOSTIC_UPLOAD_BYTES) throw new PublicError(413, 'Upload a non-empty document of 8 MB or smaller.');
  const types = { '.pdf': 'application/pdf', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png' };
  if (!types[extension]) throw new PublicError(400, 'Accepted document formats are PDF, JPG, JPEG, and PNG only.');
  const validSignature = extension === '.pdf' ? data.subarray(0, 1024).toString('latin1').startsWith('%PDF-') && data.subarray(Math.max(0, data.length - 2048)).toString('latin1').includes('%%EOF')
    : extension === '.png' ? data.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))
      : data.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'));
  if (!validSignature) throw new PublicError(400, 'The uploaded document could not be validated. Use a standard PDF, JPG, or PNG.');
  return { filename, data, mime: types[extension], size: data.length };
}
