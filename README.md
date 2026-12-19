# GIMS Hospital — hosting-provider handoff

Prepared 19 December 2026 from the latest saved GIMS Hospital website. This is the full Node.js website, not the old GoDaddy contact-only export or a WordPress theme. It includes the Insurance Desk page, its complete approved-provider list, the real hospital homepage photograph, and the President/CEO portraits.

## Start here

**The hosting plan must run Node.js 22 and MySQL 8, with HTTPS and authenticated outbound SMTP.** PHP-only or static-only hosting cannot run the enquiry forms, Careers applications or staff sign-in. Deploy the frontend and API on the same domain.

The ZIP includes application source, a built `dist/` directory, eight locally bundled public images, the database initialization script, an empty schema, a placeholder-only `.env.example`, a Dockerfile and an optional Docker Compose deployment. Read this file before uploading or changing DNS.

No live passwords, database credentials, historical enquiries, job records, CVs, prescriptions or admin sessions are included. The host must receive credentials securely from the owner and initialize a new database, or arrange a separately authorized secure migration of existing data.

## Hosting requirements

| Item | Requirement |
| --- | --- |
| Runtime | Current Node.js 22 release, at least 22.9.0; npm 10 |
| Database | Persistent MySQL 8 with InnoDB and utf8mb4; use UTC server/session time |
| Process | Run `npm start` under the host's process supervisor or in Docker; restart after reboots |
| Domain | HTTPS on `www.gimshealth.org`; redirect the other domain variant consistently |
| Proxy | Forward the same-origin website and API to Node; preserve `Origin` and cookies; allow multipart bodies of at least 12 MiB |
| Email | Authenticated SMTP on port 465 or 587, with working outbound access and a permitted sender |
| Resources | Start with at least 512 MiB available for the application; 1 GiB is preferable for concurrent uploads/sign-ins |
| Persistence | Back up the database, including private document BLOBs; do not expose MySQL publicly |

The app trusts one reverse-proxy hop. Review `app.set('trust proxy', 1)` in `server.mjs` for the actual proxy topology and prevent public access that bypasses the proxy. Staff cookies require HTTPS.

## Option A: Node hosting with an existing MySQL service

Extract the ZIP outside the public web root. Use `gims-hospital/` as the application root. Do not expose the source directory or `.env` through a web-server directory listing.

1. Create an empty MySQL database. Use a deployment account with permission to create its tables. A separate runtime account should have only the permissions required for normal application access.
2. Copy `.env.example` to `.env`, replace all placeholders, and restrict access to the service account. The provider may instead set these values in its protected environment-variable panel.
3. Set `DATABASE_URL` to the target MySQL database. URL-encode special characters in the username/password. For a remote database requiring TLS, set `DATABASE_SSL=true` and, where required, `DATABASE_SSL_CA_FILE` to the provider's trusted CA file outside the public directory. Certificate verification remains enabled.
4. Configure the dedicated GIMS admin email and a new, unique password of 12–128 characters. Keep the password configured at runtime: the application provisions/synchronizes its salted hash during login. Supply a new `GIMS_RATE_LIMIT_SECRET`; do not copy platform secrets.
5. Configure the actual SMTP host, port, username, password and allowed sender. Do not guess the mail settings. All form recipients remain fixed in the application.
6. Add the provider's exact HTTPS staging origin to `server/origins.json` before testing there. Include scheme, host and port if present, without a trailing slash or path. Production hospital-domain origins are already included. Remove unused local/staging entries after cutover. Restart after changing this file.
7. Install, initialize, test and build:

```bash
npm ci
npm run migrate
npm test
npm run build
npm start
```

`npm start` and `npm run migrate` load `.env` when it exists. They also work with host-injected environment variables. `npm test` in this export runs only the included offline regression suite; production-writing integration tests are not included.

Point the HTTPS reverse proxy to the Node listener, which defaults to port 3000. Keep the process supervised. Serve both `/*` and `/api/*` from this app on the same origin; do not use `npm run preview` as the production server. Only `dist/` is served publicly by Node.

The migration script creates six tables with `CREATE TABLE IF NOT EXISTS`. It does not seed jobs, import old records or alter an older schema. `database-schema.sql` is the equivalent fresh-database schema if the provider needs a manual import; use one initialization method. Review any older schema separately before reuse.

## Option B: Docker Compose on a Linux host

The included Compose file creates a private MySQL service, a persistent database volume and the Node application. The host still needs an HTTPS reverse proxy and database backups.

```bash
cp .env.example .env
# Replace every placeholder before continuing.
# Use a different random hexadecimal password for MySQL root and the app user.
# Example secret-generation command: openssl rand -hex 32
docker compose up --build -d
```

Compose constructs its private database URL from `MYSQL_*` settings. The app receives only its application database credentials, not the root password. It initializes the schema before starting. Port 3000 is bound to host loopback for the host's reverse proxy. The database has no published port. Do not use `docker compose down -v` unless intentionally deleting the database after a verified backup.

For a container service with its own managed database, build the Dockerfile, inject the protected runtime variables and run `npm run migrate` against the target database before starting the application. The Dockerfile by itself does not perform migration.

## Vercel deployment

Import this repository into Vercel using the Vite preset, Node.js 22, build command `npm run build`, and output directory `dist`. The included `vercel.json` serves the built website and routes APIs, health checks, and legacy redirects to `api/index.mjs`. Keep the root directory at the repository root. `.vercelignore` excludes local credentials and the development database.

The public website can deploy before backend configuration. A fully working deployment requires a hosted MySQL 8 database reachable from Vercel and authenticated SMTP. The project-local database on port 3307 cannot be used from Vercel. Configure `DATABASE_URL`, verified database TLS settings, `GIMS_ADMIN_EMAIL`, `GIMS_ADMIN_PASSWORD`, `GIMS_RATE_LIMIT_SECRET`, and all `GIMS_SMTP_*` settings in the project's protected environment variables. Use dedicated deployment credentials; do not upload the local `.env`. Initialize the hosted database with `npm run migrate` using that database's environment, then redeploy. Without these settings, `/health` returns 503 and enquiries/staff functions are unavailable.

The exact deployment and production hostnames from Vercel's system environment variables are trusted automatically. Additional custom domains must be added explicitly to `server/origins.json`. No wildcard Vercel origins are accepted.

Vercel's default function request/response limit is 4.5 MB, below this application's largest supported CVs and prescriptions. Before enabling real applications or diagnostic uploads, arrange a compatible larger-body configuration or host the backend on a Node.js service supporting the documented 12 MiB multipart bodies. Confirm both uploads and private document downloads. Do not treat a successful page deployment as full backend verification. See https://vercel.com/docs/functions/limitations for current plan requirements.

## Images and public pages

All eight `/manus-storage/...` image paths are real local files under `public/manus-storage/`, copied into `dist/manus-storage/` during build. The directory name is retained for compatibility; it does not call a Manus storage API. `PUBLIC-ASSETS.json` lists the packaged files and their SHA-256 checksums. Do not omit these directories when uploading the build.

The site uses hash navigation, including `/#/insurance`. Existing compatibility entries such as `/careers.php` are Node redirects, not PHP scripts. Keep the current route behavior. A static upload of `dist/` alone can display the pages and photos but will not provide working enquiry APIs, database storage or staff access.

## Email and patient/applicant data

| Form | Notification recipients |
| --- | --- |
| Contact / insurance enquiry via Contact | To `info@gimshealth.org`; Cc `admin@gimshealth.org` |
| Doctor, Laboratory and Scan | `admin@gimshealth.org` |
| Careers application | `hr@gimshealth.org` |

CVs and prescription documents remain private MySQL BLOBs; do not create public upload links. The legacy browser-local patient-enquiry list is not a shared dashboard for the newer server-stored records. No historic records are included in this ZIP.

Configure mailbox credentials separately through a secure channel. Changing website hosting does not require moving email. Keep the current MX and email-related TXT records unless the owner separately approves an email migration. Confirm sender permissions and SPF/DKIM/DMARC with the chosen mail provider if the sender changes.

SMTP-provider acceptance is not proof of inbox delivery. Never resend historical or uncertain notifications automatically. New-host submission tests create records and send mail, so obtain the owner's approval and use synthetic, non-patient data. Do not reuse a historical test-email approval.

## Pre-cutover checklist

- Confirm `/health` returns HTTP 200 with `ok` after database initialization. This checks table presence, not email delivery or every schema column.
- Review Home, About Us and `/#/insurance` on desktop/mobile; confirm all eight provider cards and both leadership portraits.
- Verify staging-origin configuration, HTTPS, staff sign-in and session cookies. Check Careers with the intended fresh or migrated job data.
- With explicit owner approval, test each enquiry category and confirm the appropriate inboxes, including both Contact recipients. Keep and then remove only the approved synthetic test records through a controlled procedure.
- Back up any old database before a separately authorized migration. Transfer personal records securely, not inside a general hosting ZIP. Avoid two sites accepting submissions into different databases during cutover.
- Obtain the new provider's DNS values, then coordinate the website-only DNS change with the owner. Do not change nameservers, MX, email TXT records or registrar ownership without separate approval. No DNS or hosting changes were made while preparing this ZIP.
- Keep the old site available until the replacement is verified, and retain a rollback plan.

## Maintenance and included verification

The package contains buildable source, not only a compiled upload. Future Manus publication will not update this independent host automatically; the provider must deploy later code/build updates separately. Keep the runtime, dependencies, database backups and TLS certificates maintained.

`EXPORT-VERIFICATION.txt` records the checks performed on this package. Real database initialization, external-host deployment, mailbox delivery, live DNS and Docker startup remain tasks for the new provider. The supplied Docker/Compose files were prepared but not run during packaging.
