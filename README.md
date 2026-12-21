# GIMS Hospital - Google backend migration

The default backend is now **Google Apps Script + private Sheets/Drive**, replacing MySQL/SMTP for enquiries, Careers, private uploads and staff sessions. Read [the current setup/deployment instructions](apps-script/README.md) first. The website remains on Vercel with the Express configuration.

Google authorization, web-app deployment and protected Vercel environment settings are required before the new backend can accept live submissions. The original database is retained; no records are automatically migrated or deleted. The older hosting handoff below is historical and applies only to the explicit MySQL rollback mode.

---
> Workspace integration: `gims-hospita_finalupdate` has been merged into this existing project. Existing `.env`, local MySQL data, Docker Compose settings, verified database TLS support, `GIMS_RATE_LIMIT_SECRET`, and exact Vercel deployment origins are preserved. Node commands for development, startup, migration and database checking load the protected local `.env` when present. The original hosting handoff below describes the supplied release; its historical validation is not a new production verification.
>
> Run `npm run build:vercel` for the supplied Vercel Express configuration, or `npm run build` for standard Node/Docker. The old `api/index.mjs` entry has been replaced by `app.mjs`. Run `npm test` and `npm run test:release` after building. Database integration tests require a separately configured isolated test database. No production deployment or migration is performed by this merge.
# GIMS Hospital: hosting update and repair instructions

**To:** GIMS Hospital hosting team
**From:** Abhilash Gomez
**Date:** 21 December 2026
**Website:** https://www.gimshealth.org
**Release ZIP:** `GIMS-Hospital-Final-Update-2026-12-21.zip`

Please deploy the attached full application release and resolve the production database issue before approving the forms and Careers page. Preserve all existing hospital records and email services. The ZIP contains the latest saved website, including the SEO updates, Node backend, database migration and portable public images. It contains no production credentials or database records.

## Confirmed issue on the live website

Read-only checks on 21 December 2026 found:

| Public endpoint | Live result | Required result after repair |
|---|---|---|
| `/api/careers/jobs` | HTTP 500, JSON service error | HTTP 200, JSON containing `jobs` and `mailReady` |
| `/health` | HTTP 503, “Careers database initialization required.” | HTTP 200, `ok` |
| `/` | Older generic title and browser-only app shell | Latest page title and server-rendered hospital content |

The backend is reachable. Its database readiness check fails. Missing or incorrect `DATABASE_URL`, connectivity, access permissions and missing tables are possible causes. The health message alone does not identify which one applies. The same health and Careers API checks succeed on the Manus-hosted copy. That copy's database and SMTP configuration are not automatically transferred in a ZIP.

No patient forms or Careers applications were submitted during these checks. No production data, email settings or DNS records were changed.

## Step 1 — Confirm the deployment and take backups

Identify the project actually serving `www.gimshealth.org` and record the current release. Live responses identify Vercel, but please confirm the dashboard configuration and any reverse proxy.

Back up the existing deployment and any existing external production database before changing either. Keep the previous deployment available for rollback. Do not drop, truncate or recreate tables. Do not connect this export to the Manus production database without the owner's explicit approval.

This ZIP is a complete new release from the latest saved source. The previously uploaded ZIP was not supplied for comparison. The old PHP/WordPress and contact-only GoDaddy packages are not the deployment path for this release.

## Step 2 — Extract the ZIP into an application workspace

Extract the top-level `gims-hospital/` directory. It contains:

| Component | Purpose |
|---|---|
| `server.mjs`, `server/`, `shared/` | Standard Node production server, protected APIs and shared business rules |
| `src/`, `index.html`, `package*.json` | Editable frontend and locked dependencies |
| `dist/` and `dist-ssr/` | Fresh browser assets and server-rendering bundle |
| `public/manus-storage/` | Local copies of the referenced public hospital photos, leadership portraits and logo |
| `scripts/migrate.mjs` | Additive database-table creation; no sample jobs or records |
| `scripts/check-database.mjs` | Read-only database connectivity/table check with safe error codes |
| `app.mjs`, `vercel.json`, `scripts/prepare-vercel.mjs` | Export-only Vercel Express entry and build preparation |
| `Dockerfile` | Standard Node.js 22 container deployment |
| `.env.example` | Setting names and placeholders only |
| `README.md`, version/manifests and tests | Deployment instructions and release verification evidence |

**Do not upload the entire source directory into a publicly served `public_html` folder.** The Node server serves only its public output. Never make server source, environment files or private database backups downloadable. Uploading only `dist/`, or using Vite Preview as production, will not provide the required backend or server rendering.

## Step 3 — Choose the hosting runtime

### Recommended for full attachment support: Node.js 22 or Docker

Use a Node application service or the supplied Dockerfile with persistent external MySQL, outbound SMTP access and HTTPS. Keep website pages and `/api/*` under the same public origin. Configure any proxy to pass API errors unchanged rather than rewriting them to `index.html`.

The application accepts CVs up to 5 MiB and Labs/Scan documents up to 8 MiB. Allow sufficient multipart-request capacity; a proxy request limit of at least 12 MiB provides room for form overhead. Allow complete authenticated private-file downloads. Check database packet/storage limits and the SMTP provider's total message-size limit, including attachment encoding.

### If retaining Vercel

Use the Express application, not the static Vite preset. The release includes a root `app.mjs` default export that mounts both the protected APIs and full server-rendered pages.

Set the root directory to the extracted `gims-hospital` directory. Use Node.js 22 and the Express preset. Keep the supplied `vercel.json`; its install command is `npm ci --no-audit --no-fund`, and its build command is `npm run build:vercel`. Remove stale static-output overrides such as an output directory of `dist`. The helper copies browser assets to `public/assets/` for the CDN and leaves `/sitemap.xml` and `/robots.txt` to Express. Preserve the included `dist/index.html` and `dist-ssr/` function files.

The adapter has been tested locally and the configuration checked separately; actual Vercel build and deployment acceptance remain the hosting team's responsibility.

**Vercel attachment limitation:** current documentation states a default request-body limit of 4.5 MB. A 20 MiB request limit is available in Public Beta on eligible Node projects using Fluid compute, Performance/4 GB function memory on Pro or Enterprise, and `VERCEL_SUPPORT_LARGE_REQUEST_BODY=1`, followed by redeployment. Do not change plans or billing without owner approval. Function response bodies are also limited to 4.5 MB unless streamed. This can affect authenticated downloads of larger CVs even after larger uploads are enabled. Use the standard Node/container option for the full advertised sizes unless a verified Vercel configuration and private-download solution supports them. Do not make uploaded medical documents or CVs public to bypass these limits.

## Step 4 — Configure protected production settings

Set values in the hosting provider's secure runtime environment. Configure Production, and separately configure any staging environment. Do not put real values in this document, Git, browser code, screenshots or the returned ZIP.

| Setting | Required configuration |
|---|---|
| `DATABASE_URL` | Connection string for the intended, persistent MySQL database |
| `GIMS_SMTP_HOST` | Approved SMTP host |
| `GIMS_SMTP_PORT` | Provider-approved port, 465 or 587 |
| `GIMS_SMTP_USER` | SMTP authentication username |
| `GIMS_SMTP_PASSWORD` | SMTP credential supplied securely |
| `GIMS_SMTP_FROM` | Sender address approved by that SMTP provider |
| `GIMS_ADMIN_EMAIL` | Authorized GIMS website-admin email |
| `GIMS_ADMIN_PASSWORD` | Dedicated website-admin password, 12–128 characters; not automatically the mailbox password |
| `NODE_ENV` | `production` |
| `PORT` | Host-assigned port, or 3000 for the standard container |
| `GIMS_RATE_LIMIT_SECRET` | Optional independent random rate-limit hashing salt; do not copy Manus platform tokens |

The application does not automatically load a `.env` file. Inject settings through the hosting service, a protected container `--env-file`, or an explicitly configured Node environment-file mechanism. `.env.example` is not usable until placeholders are replaced securely.

Keep existing mailbox passwords and DNS/email records unchanged. Changing the website-admin bootstrap password can invalidate existing website-admin sessions; coordinate any intentional rotation with the owner.

## Step 5 — Diagnose the database before migration

Install dependencies in the application workspace:

```bash
npm ci --no-audit --no-fund
```

Run the included checker in the target environment with its protected `DATABASE_URL` available:

```bash
npm run check:database
```

This script only runs `SELECT 1` and reads table-name metadata. It does not read patient/applicant records, write data, run migrations or send email. It reports missing required tables or an allowlisted connection error code without printing the connection string. Exit code 2 means the check did not pass.

Verify the correct database name, valid credentials, MySQL network access and required privileges. In Vercel, `localhost` is not an external persistent database. Apply the database provider's TLS requirements using a supported mysql2 configuration; do not disable certificate verification as a workaround.

These six tables are required:

```text
gims_career_jobs
gims_career_applications
gims_admin_sessions
gims_local_admins
gims_career_rate_limits
gims_diagnostic_enquiries
```

## Step 6 — Apply only the matching schema setup

After confirming the target database and backup, review `scripts/migrate.mjs`. If required tables are missing, run it once against the intended external database:

```bash
npm run migrate
npm run check:database
```

The migration uses `CREATE TABLE IF NOT EXISTS`. It does not seed jobs, copy the Manus database, alter existing table columns or import historical browser-local enquiries. If a same-named table already has an incompatible schema, review its columns against the migration and prepare a separate non-destructive change. Do not delete it to force a successful migration.

A new empty database will have no public vacancies until authorized staff add approved jobs. Do not create sample vacancies in production merely to hide the Careers error.

## Step 7 — Build and deploy

For standard Node hosting:

```bash
npm run build
npm start
```

Ensure both `dist/` and `dist-ssr/` are retained. The included prebuilt bundles are provided for convenience; a clean rebuild is preferred.

For Docker:

```bash
docker build -t gims-hospital:2026-12-21 .
# Replace the path below with a protected runtime file on the hosting server.
docker run -d --name gims-hospital --restart unless-stopped \
  --env-file /secure/gims-production.env \
  -p 127.0.0.1:3000:3000 gims-hospital:2026-12-21
```

Run schema setup separately before routing traffic. The container does not automatically migrate on startup. Put an HTTPS reverse proxy in front of the private listener and verify its trusted forwarding configuration.

For Vercel, deploy through the hosting team's existing project using the supplied Express settings. Redeploy after changing environment values. Check build output, SSR-file inclusion, image delivery, runtime duration, SMTP connectivity and request/download limits before promotion.

## Step 8 — Check routes, public assets and security

Confirm `/health` returns HTTP 200 and `ok`. Confirm `/api/careers/jobs` returns JSON with HTTP 200, not HTML. Open `/careers`; approved jobs or an honest no-openings state should appear without the loading-error message.

Verify all public pages, the hospital exterior photo, leadership portraits, logo and social preview image. View the original HTML source to confirm page-specific titles, descriptions, Open Graph/Twitter metadata and hospital body content are present before browser JavaScript runs. The homepage title should be “GIMS Hospital | 24/7 Healthcare in Monrovia, Liberia”.

Check `/sitemap.xml`, `/robots.txt`, legacy `/careers.php` redirects and a genuine missing-page 404. Keep canonical URLs on `https://www.gimshealth.org`. Preserve the existing apex-to-www redirect if already configured; do not change DNS just to address the database issue.

Preserve exact-origin checks, `X-GIMS-Request: 1`, staff authentication, CSRF protections and file validation. Both hospital domains are already allowed. Any new staging origin must be reviewed and added exactly; never use wildcard origins. Keep API/private responses uncached and staff pages noindex/private. Do not expose CVs or prescriptions through public static paths.

## Step 9 — Perform controlled form and mailbox acceptance tests

Coordinate fresh test submissions with the owner and authorized hospital staff. Prefer a separate staging database and controlled mail setup first. Use fictional details and harmless files, not real patient data or a real applicant's CV.

| Flow | API | Expected notification recipients |
|---|---|---|
| Contact | `/api/contact/enquiries` | To `admin@gimshealth.org`; Cc `info@gimshealth.org` |
| Doctor | `/api/enquiries` | `admin@gimshealth.org` |
| Laboratory / Scan | `/api/diagnostics/enquiries` | `admin@gimshealth.org` |
| Careers application | `/api/careers/applications` | `hr@gimshealth.org` |

Confirm a saved reference, private database recording and the returned email status. Authorized Careers staff should verify application visibility and private CV downloads. **The legacy patient-enquiry dashboard does not display new server-stored Contact, Doctor or Labs/Scan records.** A unified patient dashboard is not part of this release; authorized database verification and mailbox receipt are separate checks.

A status of `sent` means SMTP-provider acceptance, not actual inbox delivery or a confirmed appointment. Have staff confirm receipt in each intended mailbox, including both Contact recipients. Test attachment upload and authorized download at the advertised size limits. If a record is saved but notification is unconfirmed, retain its reference and do not repeatedly submit or automatically resend historical/uncertain notifications.

## Step 10 — Return completion evidence

Please return the deployed release identifier and deployment time, the two public health/API results, schema-check outcome, form-test references and recipient receipt confirmations. Include sanitized error codes for unresolved failures, without passwords, connection strings, medical details or CV contents.

Keep the previous deployment available until the owner approves the updated site. Roll back application routing if acceptance fails; do not roll back or erase newly recorded database entries blindly.

## Release verification and remaining work

The release builds both frontend and SSR bundles. It passed 148 reviewed offline regression tests and 133 local release smoke checks covering the standard Node entry and Vercel adapter. Syntax checks passed. Eight referenced public image assets are included locally. These checks used no live database writes, genuine form submissions or real SMTP sends.

The external database connection/schema, hosting deployment, successful form persistence, maximum-size attachment behavior and actual inbox receipt still require the hosting team's verification. The ZIP does not itself repair production environment settings or publish the update.

## Official hosting references

Current Vercel guidance was reviewed on 21 December 2026:

- Express deployment and public-asset handling: https://vercel.com/docs/frameworks/backend/express
- Request/response sizes and large-request prerequisites: https://vercel.com/docs/functions/limitations
- Build overrides and function-file inclusion: https://vercel.com/docs/project-configuration/vercel-json
