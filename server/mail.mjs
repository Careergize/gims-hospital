import nodemailer from 'nodemailer';
import { getDb } from './db.mjs';
import { CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL } from '../shared/contact.mjs';

export function mailReady() {
  const host = String(process.env.GIMS_SMTP_HOST || '').trim();
  const port = Number(process.env.GIMS_SMTP_PORT);
  const from = String(process.env.GIMS_SMTP_FROM || '').trim();
  return /^[a-z0-9.-]+$/i.test(host) && [465,587].includes(port) && Boolean(process.env.GIMS_SMTP_USER && process.env.GIMS_SMTP_PASSWORD) && /^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/.test(from);
}
let transport;
export function createMailTransport() {
  if (!mailReady()) throw new Error('Hospital mail settings are incomplete or invalid.');
  return nodemailer.createTransport({
    host: process.env.GIMS_SMTP_HOST.trim(), port: Number(process.env.GIMS_SMTP_PORT),
    secure: Number(process.env.GIMS_SMTP_PORT) === 465, requireTLS: true,
    auth: { user: process.env.GIMS_SMTP_USER, pass: process.env.GIMS_SMTP_PASSWORD },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
    logger: false, debug: false
  });
}
export function getTransport() {
  if (!transport) transport = createMailTransport();
  return transport;
}
export async function sendApplicationEmail(id) {
  const db = getDb();
  if (!mailReady()) return 'pending';
  const [claimed] = await db.execute(`UPDATE gims_career_applications SET email_status = 'sending', email_locked_at = UTC_TIMESTAMP(), email_attempts = email_attempts + 1
    WHERE id = ? AND email_status IN ('pending','failed') AND email_attempts < 5`, [id]);
  if (!claimed.affectedRows) {
    const [rows] = await db.execute('SELECT email_status FROM gims_career_applications WHERE id = ?', [id]);
    return rows[0]?.email_status || 'pending';
  }
  const [rows] = await db.execute('SELECT * FROM gims_career_applications WHERE id = ?', [id]);
  const application = rows[0];
  const job = typeof application.job_snapshot === 'string' ? JSON.parse(application.job_snapshot) : application.job_snapshot;
  try {
    const result = await getTransport().sendMail({
      from: { name: 'GIMS Hospital Careers', address: process.env.GIMS_SMTP_FROM.trim() },
      to: 'hr@gimshealth.org', replyTo: application.email,
      subject: `GIMS application ${application.reference}: ${job.jobRole}`.replace(/[\r\n]/g, ' ').slice(0,200),
      messageId: `<careers-${application.id}@gimshealth.org>`,
      text: [
        'New online Careers application for GIMS Hospital', '',
        `Reference: ${application.reference}`, `Job Role: ${job.jobRole}`, `Department: ${job.department}`,
        `Years of Experience: ${job.yearsOfExperience}`, `Qualification: ${job.qualification}`, `Job Location: ${job.jobLocation}`,
        '', `Full Name: ${application.full_name}`, `Email ID: ${application.email}`, `Contact Number: ${application.contact_number}`,
        `Current Location: ${application.current_location}`, '', 'The applicant resume is attached.',
        'Review applicants only in the authorized GIMS staff workspace. File-type validation does not replace your organization’s malware scanning.'
      ].join('\n'),
      attachments: [{ filename: application.cv_filename, content: application.cv_data, contentType: application.cv_mime, contentDisposition: 'attachment' }],
      disableFileAccess: true, disableUrlAccess: true
    });
    if (!result.accepted?.length || result.rejected?.length) throw Object.assign(new Error('Recipient rejected'), { code: 'EENVELOPE' });
    await db.execute("UPDATE gims_career_applications SET email_status = 'sent', email_sent_at = UTC_TIMESTAMP(), email_locked_at = NULL WHERE id = ?", [id]);
    return 'sent';
  } catch (error) {
    // A timeout/disconnect after DATA can leave acceptance uncertain. Never resend
    // such a message automatically and risk duplicate HR notifications.
    const definiteFailure = ['EAUTH','EDNS','ECONNREFUSED','EENVELOPE'].includes(error.code) || (Number(error.responseCode) >= 400);
    const status = definiteFailure ? 'failed' : 'uncertain';
    await db.execute('UPDATE gims_career_applications SET email_status = ?, email_locked_at = NULL WHERE id = ?', [status, id]);
    console.warn('Careers email was not confirmed by the mail provider. Staff can review its status.');
    return status;
  }
}

export async function sendDiagnosticEnquiryEmail(id) {
  const db = getDb();
  if (!mailReady()) return 'pending';
  const [claimed] = await db.execute(`UPDATE gims_diagnostic_enquiries SET email_status = 'sending', email_locked_at = UTC_TIMESTAMP(), email_attempts = email_attempts + 1
    WHERE id = ? AND email_status IN ('pending','failed') AND email_attempts < 5`, [id]);
  if (!claimed.affectedRows) {
    const [rows] = await db.execute('SELECT email_status FROM gims_diagnostic_enquiries WHERE id = ?', [id]);
    return rows[0]?.email_status || 'pending';
  }
  const [rows] = await db.execute('SELECT * FROM gims_diagnostic_enquiries WHERE id = ?', [id]);
  const enquiry = rows[0];
  try {
    const contact = enquiry.enquiry_type === 'contact';
    const doctor = enquiry.enquiry_type === 'doctor';
    const label = { contact: 'Contact', doctor: 'Doctor', labs: 'Laboratory', scan: 'Scans' }[enquiry.enquiry_type];
    const attachments = !contact && enquiry.prescription_data ? [{ filename: enquiry.prescription_filename, content: enquiry.prescription_data, contentType: enquiry.prescription_mime, contentDisposition: 'attachment' }] : [];
    const result = await getTransport().sendMail({
      from: { name: 'GIMS Hospital Patient Desk', address: process.env.GIMS_SMTP_FROM.trim() },
      to: contact ? CONTACT_PRIMARY_EMAIL : 'admin@gimshealth.org',
      ...(contact ? { cc: CONTACT_COPY_EMAIL } : { replyTo: enquiry.email }),
      subject: `GIMS ${label} enquiry ${enquiry.reference}`.replace(/[\r\n]/g, ' ').slice(0, 200),
      messageId: `<${contact ? 'contact' : 'diagnostic'}-${enquiry.id}@gimshealth.org>`,
      text: (contact ? [
        'New GIMS Hospital Contact enquiry', '', `Reference: ${enquiry.reference}`,
        `Inquiry type: ${enquiry.service}`, `Full Name: ${enquiry.full_name}`,
        `Phone / WhatsApp Number: ${enquiry.mobile}`, '', `Message: ${enquiry.details || 'None provided'}`,
        '', 'This is an enquiry, not a confirmed appointment. Handle these contact details privately.'
      ] : [
        `New GIMS Hospital ${doctor ? 'Doctor appointment' : 'Laboratory / Scans'} enquiry`, '', `Reference: ${enquiry.reference}`, `Type: ${enquiry.enquiry_type}`,
        `${doctor ? 'Department' : 'Service'}: ${enquiry.service}`, `Preferred date: ${enquiry.preferred_date}`, `Time slot: ${enquiry.time_slot}`,
        '', `Full Name: ${enquiry.full_name}`, `Email ID: ${enquiry.email}`, `Mobile: ${enquiry.mobile}`, `WhatsApp: ${enquiry.whatsapp}`, `Date of birth: ${enquiry.dob}`,
        ...(doctor ? [] : ['', `Referral source: ${enquiry.referral_source}`, `Referring doctor / hospital / clinic: ${enquiry.referrer_name || 'Not provided'}`, `Referring organization: ${enquiry.referrer_organization || 'Not provided'}`]),
        '', `Additional details: ${enquiry.details || 'None provided'}`,
        ...(doctor ? ['This is an enquiry, not a confirmed appointment.'] : [enquiry.prescription_filename ? `Prescription / referral document attached: ${enquiry.prescription_filename}` : 'No prescription / referral document attached.']),
        '', 'Review this medical information only through an authorized GIMS staff account. File validation does not replace organizational malware scanning.'
      ]).join('\n'), attachments, disableFileAccess: true, disableUrlAccess: true
    });
    if (contact) {
      const accepted = new Set((result.accepted || []).map(address => String(address).trim().toLowerCase()));
      const recipients = [CONTACT_PRIMARY_EMAIL, CONTACT_COPY_EMAIL];
      const count = recipients.filter(address => accepted.has(address)).length;
      const status = count === 2 && !result.rejected?.length ? 'sent'
        : count > 0 ? 'partial' : result.rejected?.length ? 'failed' : 'uncertain';
      if (status !== 'sent') {
        await db.execute('UPDATE gims_diagnostic_enquiries SET email_status = ?, email_locked_at = NULL WHERE id = ?', [status, id]);
        return status;
      }
    } else if (!result.accepted?.length || result.rejected?.length) {
      throw Object.assign(new Error('Recipient rejected'), { code: 'EENVELOPE' });
    }
    await db.execute("UPDATE gims_diagnostic_enquiries SET email_status = 'sent', email_sent_at = UTC_TIMESTAMP(), email_locked_at = NULL WHERE id = ?", [id]);
    return 'sent';
  } catch (error) {
    const definiteFailure = ['EAUTH','EDNS','ECONNREFUSED','EENVELOPE'].includes(error.code) || (Number(error.responseCode) >= 400);
    const status = definiteFailure ? 'failed' : 'uncertain';
    await db.execute('UPDATE gims_diagnostic_enquiries SET email_status = ?, email_locked_at = NULL WHERE id = ?', [status, id]);
    console.warn('Diagnostic enquiry email was not confirmed by the mail provider. Staff should review its status.');
    return status;
  }
}
