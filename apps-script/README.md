# GIMS Google backend deployment

Owner requested for this deployment: `millenniumrentacar47@gmail.com`.

The Node/Vercel application validates public requests and staff sessions. Apps Script stores records in a private spreadsheet and documents in private Drive folders. Browser code never receives the bridge secret or a Drive file ID. MySQL and SMTP are not used in the default `apps-script` backend. The original database is preserved; it is not automatically imported or erased.

## Google setup

1. In the intended account, create an Apps Script project named **GIMS Hospital Backend**. Copy `Code.gs` into its editor. The optional `appsscript.json` declares the scopes explicitly; the editor can also infer them from this source.
2. Select and run `setupGims`. The account owner must review/approve Google authorization for Sheets, Drive, sending email and the hourly temporary-upload cleanup trigger. Setup creates private storage, eight tabs, and a random server bridge token in Script Properties. Running setup again reuses the existing storage. It does not seed fake jobs or import existing records.
3. The tabs are Users, Enquiries, Careers, Applications, Sessions, RateLimits, Uploads and Audit. Business tabs have readable columns and a hidden JSON column for exact application records. Do not edit IDs or the hidden JSON manually: use the staff dashboard. Never add plaintext passwords to any sheet. Users lists the configured staff account after its first successful login; its password stays in protected server settings.
4. Deploy as a **Web app**, execute as the owner, access **Anyone**. This permits the Vercel server to reach the endpoint without browser Google login; all requests remain protected by the bridge token. Do not make the spreadsheet, folders, or documents public. The backend fails closed when its storage has other editors/viewers or broad link-sharing.
5. Copy the web-app `/exec` URL and the generated `GIMS_BRIDGE_TOKEN` from Project Settings > Script Properties into the matching protected Vercel variables below. Never put these values in client JavaScript, Git, screenshots or a report. Do not copy Google browser cookies or OAuth tokens.

## Vercel settings

Keep the Express preset, Node 22, `npm run build:vercel`, and no static `dist` output override. Set these **server** variables in the intended environment, then redeploy:

```dotenv
GIMS_BACKEND=apps-script
GIMS_APPS_SCRIPT_URL=https://script.google.com/macros/s/REPLACE_DEPLOYMENT_ID/exec
GIMS_APPS_SCRIPT_TOKEN=REPLACE_WITH_GENERATED_64_HEX_BRIDGE_TOKEN
GIMS_ADMIN_EMAIL=admin@gimshealth.org
GIMS_ADMIN_PASSWORD=REPLACE_WITH_DEDICATED_12_TO_128_CHARACTER_PASSWORD
GIMS_RATE_LIMIT_SECRET=REPLACE_WITH_INDEPENDENT_RANDOM_SECRET
NODE_ENV=production
```

For local use, put those values in the ignored `.env` and set `NODE_ENV=development`. Run `npm run dev`; no MySQL startup/migration is required. `npm run check:backend` only checks configuration/storage/quota and sends no message or form.

Keep the previous deployment available for rollback. An explicit `GIMS_BACKEND=mysql` enables the legacy backend for rollback/testing only; Google mode never silently falls back to it. Do not run the legacy migration against Google storage.

## Saved records, uploads and email

- All enquiry types are persisted before notification is attempted. Contact sends To `admin@gimshealth.org`, Cc `info@gimshealth.org`; other enquiries send to `admin@gimshealth.org`; Careers sends to `hr@gimshealth.org`.
- MailApp sends from the deployment owner's Google identity. It cannot impersonate an arbitrary hospital mailbox. This deployment owner is a consumer Gmail account, whose daily recipient quota is lower than Workspace. A Contact notification consumes two recipients. Quota exhaustion retains the record with `pending` notification status. Staff can retry after quota resets. Uncertain sends require checking the destination mailbox before explicit retry; they are never automatically resent.
- Notifications contain a reference and dashboard link; medical details and CVs remain in private storage rather than email attachments. `sent` records MailApp acceptance, not proof of inbox delivery.
- Uploads are sent in 512 KiB chunks to avoid Vercel's default per-request body limit. Node validates the assembled file using the existing format/signature validation before final private Drive storage. Limits remain 5 MiB for CVs and 8 MiB for diagnostic documents. The hourly cleanup moves expired temporary chunks to Trash; it does not delete final documents or business records.
- Downloads stream through authenticated server routes with `private, no-store`; raw Drive links are never published. Actual maximum-size behavior must be acceptance-tested on Vercel.
- Staff use `/admin` for saved patient/contact enquiries, status updates, notification review and private document downloads, and `/admin/careers` for jobs and CVs. Patient enquiries paginate in groups of 50. Careers application lists expose pagination metadata as well.
- The site still needs internet access, Google service availability, and available Google account quotas/storage. This is not unlimited database hosting. The Google account owner is responsible for approved access and retention of hospital records.

## Verification before sign-off

Run `npm test`, `npm run build:vercel` and `npm run test:release`. New Google tests execute the actual Apps Script source against in-memory Sheets/Drive/MailApp mocks and exercise the real Express routes; they do not prove real Google authorization or mailbox delivery.

After Google/Vercel setup, require `/health` = 200; public jobs JSON = 200 (an honest empty list is valid); staff login/logout; a labelled synthetic enquiry visible in both Enquiries and the dashboard; approved job CRUD; a synthetic application visible in Applications; private CV/document downloads; record reference preserved after a repeated submission; intended mailbox receipt; mobile layout and maximum file sizes. No real patient data should be used in acceptance tests.
