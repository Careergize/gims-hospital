# GIMS Careers module

## Staff access

Open the site's Staff workspace, then Careers Management & Applications. The direct routes are `/#/admin/careers` and `/admin/careers.php` (the latter is a Node compatibility entry route, not a PHP implementation). Sign in with the dedicated GIMS Admin email and password. This does not use Manus or GoDaddy login credentials. The authorized email is configured securely, and the password is stored as a salted scrypt hash in MySQL. Dedicated Admin sign-in was verified on 18 December 2026. Opaque server sessions expire after eight hours; changing a browser-local flag cannot grant access.

The existing patient enquiry list remains a legacy browser-local preview and does not display new server-stored enquiries. New Doctor, Laboratory and Scan enquiries use the managed database and notification sender described below. Older browser-local entries are not imported or emailed. Visitor reporting and a shared patient-enquiry dashboard remain separate pending work.

## Jobs and applications

Add a job using Job Role, Department, Years of Experience, Qualification, and Job Location. Application Note is fixed to “CVs can also be sent to hr@gimshealth.org”. Delete removes the role from public openings and archives it without deleting prior application logs or CVs. No sample openings are seeded.

Applicants choose an active role and supply Full Name, Email ID, Contact Number, Current Location, and a single PDF/DOC/DOCX CV up to 5 MiB. CVs are validated on the server and retained privately in MySQL, not a public upload directory. Authorized staff can download them as attachments. Structural/type and active-content checks do not replace an organization's antivirus procedures; do not treat uploaded documents as trusted executable content.

Each accepted application is logged before sending the details and attached CV to hr@gimshealth.org. “Sent” means the SMTP provider accepted the recipient/message, not proof of delivery or reading in the mailbox. Pending and failed notifications can be retried by authorized staff. A sending record older than ten minutes or an uncertain connection outcome requires staff to check that HR has NOT received it before explicitly confirming a retry. Successful sends are not sent again. Repeated applicant submissions with the same submission ID and payload return the existing reference rather than creating duplicate logs or emails.

## Posters

Share as Poster creates a branded PNG with the saved role details, GIMS logo, HR address, and job link. Download is supported; native file sharing depends on device/browser permissions and installed apps. WhatsApp and Facebook buttons share the job details/link. Instagram uses the device share sheet where available, or a download/manual-upload fallback. This module does not directly publish through Meta APIs and never claims that opening a share option posted the job.

## Deployment

`npm ci`, `npm run migrate`, `npm run build`, and `npm start` run the module. `npm run dev` serves both the actual API and Vite at the configured port. `npm test` checks validation and unauthorized/private API boundaries without retained test applicants or sent test mail. Migrations are additive and do not seed jobs. Both development and publication use the same managed database.

SMTP settings, the Admin email, and any bootstrap password are protected runtime inputs. Never place their values in Git or browser code. `/health` returns success only after the Careers and diagnostic enquiry tables exist. Mutation/login request origins are restricted to `server/origins.json`; update that list when the actual site/Preview origin changes. Browser URLs are not derived from the internal request Host. The production Dockerfile installs locked runtime dependencies and does not expose server source or configuration through static serving.

## Laboratory and Scans enquiries

Patients can optionally attach one prescription or test-request document (PDF, JPG, JPEG, or PNG up to 8 MiB), select Laboratory or Scan service, and identify whether they were referred by a Doctor, Hospital, Clinic, self-referred, or another source. The server validates and retains the document privately in `gims_diagnostic_enquiries`, then sends the enquiry details and attachment to `admin@gimshealth.org`. “Sent” means the configured SMTP provider accepted the message, not proof of delivery or reading. The public form reports unconfirmed delivery honestly and never exposes the attachment through a public URL.

## New Doctor enquiries

New Doctor forms use `/api/enquiries`, the same private enquiry table and SMTP notification mechanism, with a `GIMS-DR` reference and Doctor-labelled subject/body. The department catalogue is shared between browser and server. Doctor requests validate dates, time slots, contacts and notes, accept no documents and require no diagnostic referral fields. Neither recording nor provider acceptance confirms an appointment or inbox receipt. Repeating an identical submission ID returns the existing reference without sending again; existing browser-local entries are never migrated or forwarded. Integration tests require `manus-webdev-test` isolation and mock SMTP, so no tests create production enquiries or send real email.

## New Contact enquiries

Contact-page forms use `/api/contact/enquiries`, private recording in the existing enquiry table and `GIMS-CT` references. They retain the existing visitor name, Phone / WhatsApp Number, inquiry type and optional message, with bounded server validation and no uploads. No visitor email is required and no appointment dates are invented. A new Contact message has fixed **To: info@gimshealth.org** and **Cc: admin@gimshealth.org**, using the configured authenticated sender. These recipients cannot be changed by form input; Doctor, Labs/Scan and Careers recipients are unaffected.

For Contact, sent requires the provider to accept both fixed addresses with no recipient rejection. Partial acceptance is saved as partial, not reported as delivery to both inboxes. Pending, sending, failed, uncertain and missing status also remain unconfirmed. The form preserves its submission ID for safe retries and exact replays return the existing reference without another email. Historical enquiries are not forwarded or resent. The legacy staff list does not display new Contact records. Contact integration tests must run in the isolated environment with mocked SMTP; the owner must verify live notification receipt at both addresses after publication.

## Current activation status

Dedicated Admin access and the live SMTP connection were verified on 18 December 2026, and the owner confirmed receipt of the approved plain email test. The corrected Labs/Scan enquiry path subsequently reported provider acceptance in the owner's own test. The owner also confirmed a new GIMS-DR reference and its Doctor notification receipt at admin@gimshealth.org. Contact receipt at both addresses, Careers HR delivery, shared enquiry-dashboard work and reporting remain separately unverified or deferred. No test applicant records or jobs were retained in production.
