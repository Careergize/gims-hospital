import test, { mock, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import CFB from 'cfb';
import { PDFDocument } from 'pdf-lib';
import { createApp, installErrorHandler } from '../server.mjs';
import { closeDb, getDb } from '../server/db.mjs';
import { sendApplicationEmail, getTransport } from '../server/mail.mjs';
import { validateJob, validateApplicant, validateCv, payloadHash, APPLICATION_NOTE } from '../server/validation.mjs';
import { requireCsrf,hashPassword,verifyPassword } from '../server/auth.mjs';

const job = { jobRole:'Nurse',department:'Nursing',yearsOfExperience:'3–5 years',qualification:'Registered nursing qualification',jobLocation:'Monrovia, Liberia' };
const applicant = { jobId:randomUUID(),submissionId:randomUUID(),fullName:'Validation Example',email:'validation@example.invalid',contactNumber:'+231 880 000 000',currentLocation:'Monrovia' };
const document = await PDFDocument.create(); document.addPage();
const pdf = Buffer.from(await document.save());

// Use synthetic configuration only; every database/mail operation below is mocked.
const fixtureEnvironment = {
  DATABASE_URL: 'mysql://fixture:fixture@127.0.0.1:9/gims_test',
  GIMS_SMTP_HOST: 'smtp.example.invalid', GIMS_SMTP_PORT: '587',
  GIMS_SMTP_USER: 'fixture', GIMS_SMTP_PASSWORD: 'fixture',
  GIMS_SMTP_FROM: 'fixture@example.invalid', DATABASE_SSL: 'false',
};
const savedEnvironment = Object.fromEntries(Object.keys(fixtureEnvironment).map(key => [key, process.env[key]]));
before(() => Object.assign(process.env, fixtureEnvironment));
after(async () => {
  await closeDb();
  for (const [key, value] of Object.entries(savedEnvironment)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test('exact job fields and fixed application note', () => {
  assert.equal(validateJob(job).applicationNote,APPLICATION_NOTE);
  for(const key of Object.keys(job)) assert.throws(()=>validateJob({...job,[key]:''}));
  assert.equal(validateJob({...job,applicationNote:'altered'}).applicationNote,APPLICATION_NOTE);
  assert.throws(()=>validateJob({...job,qualification:'a'.repeat(2001)}));
});
test('required applicant fields, contact, IDs, and honeypot', () => {
  assert.equal(validateApplicant(applicant).email,applicant.email);
  for(const key of Object.keys(applicant)) assert.throws(()=>validateApplicant({...applicant,[key]:''}));
  assert.throws(()=>validateApplicant({...applicant,email:'person\r\nBcc: victim@invalid'}));
  assert.throws(()=>validateApplicant({...applicant,website:'bot'}));
});
test('CV validation accepts formats and rejects disguised/oversized attachments', async () => {
  assert.equal((await validateCv({filename:'resume.pdf',data:pdf})).mime,'application/pdf');
  const doc=CFB.utils.cfb_new(); const word=Buffer.alloc(32); word.writeUInt16LE(0xa5ec,0); word.writeUInt16LE(0x0112,2); CFB.utils.cfb_add(doc,'WordDocument',word);
  assert.equal((await validateCv({filename:'resume.doc',data:CFB.write(doc,{type:'buffer'})})).mime,'application/msword');
  const docx=await readFile(new URL('./fixtures/resume.docx',import.meta.url));
  assert.equal((await validateCv({filename:'resume.docx',data:docx})).size,docx.length);
  await assert.rejects(validateCv({filename:'resume.pdf',data:Buffer.from('%PDF-1.4\npolyglot payload\n%%EOF')}));
  for(const filename of ['resume.pdf','resume.doc','resume.docx','resume.exe']) await assert.rejects(validateCv({filename,data:Buffer.from('<html>not a resume</html>')}));
  await assert.rejects(validateCv({filename:'resume.pdf',data:Buffer.alloc(5*1024*1024+1)}));
});
test('submission payload hashes change with applicant or file data', () => {
  const original=payloadHash(applicant,{data:pdf});
  assert.equal(original,payloadHash({...applicant},{data:pdf}));
  assert.notEqual(original,payloadHash({...applicant,fullName:'Different'},{data:pdf}));
});
test('CSRF denies missing or wrong tokens and cross-site requests', () => {
  const csrf='a'.repeat(64);
  const invoke=(headers)=>new Promise(resolve=>requireCsrf({headers,admin:{csrfToken:csrf}},{},error=>resolve(error)));
  return (async()=>{
    assert.ok(await invoke({origin:'https://gimshosp-abymynch.manus.space'}));
    assert.ok(await invoke({origin:'https://gimshosp-abymynch.manus.space','x-csrf-token':'b'.repeat(64)}));
    assert.ok(await invoke({origin:'https://gimshosp-abymynch.manus.space','x-csrf-token':csrf,'sec-fetch-site':'cross-site'}));
    assert.ok(await invoke({origin:'https://untrusted.example','x-csrf-token':csrf}));
    assert.equal(await invoke({origin:'https://gimshosp-abymynch.manus.space','x-csrf-token':csrf,'sec-fetch-site':'same-origin'}),undefined);
  })();
});
test('HR mail attaches the CV and successful sends are not repeated (isolated mocks)', async () => {
  const pool=getDb(); let status='pending', sends=0;
  const id=randomUUID();
  const fixture={id,reference:'VALIDATION-ONLY',job_snapshot:{...job},full_name:'Validation Example',email:'validation@example.invalid',contact_number:'0000000',current_location:'Validation',cv_filename:'validation.pdf',cv_mime:'application/pdf',cv_data:pdf};
  const dbMock=mock.method(pool,'execute',async(sql)=>{
    if(sql.startsWith('UPDATE')&&sql.includes("email_status = 'sending'")){if(status==='sent')return [{affectedRows:0}];status='sending';return [{affectedRows:1}];}
    if(sql.startsWith('SELECT *'))return [[fixture]];
    if(sql.startsWith('SELECT email_status'))return [[{email_status:status}]];
    if(sql.includes("email_status = 'sent'")){status='sent';return [{affectedRows:1}];}
    throw new Error('Unexpected test-only mail SQL');
  });
  const mailMock=mock.method(getTransport(),'sendMail',async message=>{
    sends++;assert.equal(message.to,'hr@gimshealth.org');assert.equal(message.replyTo,fixture.email);
    assert.equal(message.attachments[0].filename,fixture.cv_filename);assert.ok(message.attachments[0].content.equals(pdf));
    assert.ok(message.text.includes('Full Name: Validation Example'));return {accepted:['hr@gimshealth.org'],rejected:[]};
  });
  try{assert.equal(await sendApplicationEmail(id),'sent');assert.equal(await sendApplicationEmail(id),'sent');assert.equal(sends,1);}
  finally{dbMock.mock.restore();mailMock.mock.restore();await closeDb();}
});
test('private admin routes reject unauthenticated and forged sessions; aliases work', async () => {
  const pool = getDb();
  const dbMock = mock.method(pool, 'execute', async sql => {
    if (sql.includes('FROM gims_admin_sessions') || sql.includes('FROM gims_career_jobs')) return [[]];
    throw new Error('Unexpected test-only route SQL');
  });
  const app=createApp({ backend: 'mysql' }); installErrorHandler(app); const server=createServer(app);server.listen(0,'127.0.0.1');await once(server,'listening');
  const base=`http://127.0.0.1:${server.address().port}`;
  try {
    for(const path of ['/api/admin/jobs','/api/admin/applications',`/api/admin/applications/${randomUUID()}/cv`]) {
      const response=await fetch(base+path); assert.equal(response.status,401); assert.equal(response.headers.get('cache-control'),'no-store');
    }
    const forged='gims_'+'0'.repeat(64);
    const response=await fetch(base+'/api/admin/jobs',{headers:{cookie:`gims_admin_session=${forged}`}});assert.equal(response.status,401);
    assert.equal((await fetch(base+'/api/admin/jobs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(job)})).status,401);
    assert.equal((await fetch(base+'/api/careers/applications',{method:'POST'})).status,403);
    const alias=await fetch(base+'/careers.php?job='+applicant.jobId,{redirect:'manual'});assert.equal(alias.status,301);assert.equal(alias.headers.get('location'),'/careers?job='+applicant.jobId);
    assert.equal((await fetch(base+'/api/auth/me')).status,200);
    const publicJobs=await fetch(base+'/api/careers/jobs');assert.equal(publicJobs.status,200);assert.ok(Array.isArray((await publicJobs.json()).jobs));
  } finally {server.closeAllConnections();await new Promise(resolve=>server.close(resolve));dbMock.mock.restore();await closeDb();}
});

test('scrypt password hashes are salted and reject incorrect passwords', async () => {
  const a=await hashPassword('Synthetic validation phrase only'),b=await hashPassword('Synthetic validation phrase only');
  assert.notEqual(a,b);assert.ok(!a.includes('Synthetic'));
  assert.equal(await verifyPassword('Synthetic validation phrase only',a),true);
  assert.equal(await verifyPassword('wrong',a),false);
});
