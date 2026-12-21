import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { randomUUID, createHash } from 'node:crypto';
import { PDFDocument } from 'pdf-lib';
import { createApp, installErrorHandler } from '../server.mjs';
import { PublicError } from '../server/validation.mjs';
import { createAppsScriptClient, appsScriptConfigured } from '../server/apps-script-client.mjs';
import { googleFixture } from './helpers/google-fixture.mjs';

const digest = value => createHash('sha256').update(value).digest('hex');
const job = { jobRole:'Nurse', department:'Nursing', yearsOfExperience:'3 years', qualification:'Registered nurse', jobLocation:'Monrovia' };
const contact = () => ({ type:'contact', submissionId:randomUUID(), name:'Synthetic Google QA', phone:'+231 880 000 000', service:'Other', message:'Synthetic validation only' });
const enquiryData = () => ({ id:randomUUID(), reference:'GIMS-QA-ONLY', payloadHash:'b'.repeat(64), enquiry:{ submissionId:randomUUID(),type:'contact',fullName:'Synthetic QA',mobile:'000000000',service:'Other',details:'=SUM(1,2)' }, file:null });

test('Google script authentication, private setup, readable columns and fail-closed sharing', async () => {
  const g=googleFixture();
  assert.equal(g.envelope('health',{},'wrong').status,403);
  assert.equal(g.envelope('unknown').status,404);
  assert.equal((await g.call('health')).ready,true);
  for(const name of ['Users','Enquiries','Careers','Applications','Sessions','RateLimits','Uploads','Audit']) assert.ok(g.sheets.has(name));
  assert.ok(g.sheets.get('Enquiries').rows[0].includes('fullName'));
  g.setSharing(true);
  await assert.rejects(g.call('health'),error=>error.status===503);
});

test('Google enquiries are durable and idempotent, route To/Cc correctly, and do not expose file IDs', async () => {
  const g=googleFixture(), data=enquiryData();
  const first=await g.call('enquiries.submit',data);
  assert.equal(first.emailStatus,'sent');
  assert.equal(g.records('Enquiries').length,1);
  assert.equal(g.messages.length,1);
  assert.equal(g.messages[0].to,'admin@gimshealth.org'); assert.equal(g.messages[0].cc,'info@gimshealth.org');
  assert.ok(!g.messages[0].body.includes('Synthetic QA'));
  assert.equal((await g.call('enquiries.submit',data)).reference,first.reference);
  assert.equal(g.messages.length,1);
  await assert.rejects(g.call('enquiries.submit',{...data,payloadHash:'c'.repeat(64)}),e=>e.status===409);
  assert.ok(!JSON.stringify(await g.call('enquiries.list')).includes('payloadHash'));
  const visible=g.sheets.get('Enquiries').rows[1];
  assert.ok(visible.includes("'=SUM(1,2)"));
});

test('quota exhaustion preserves records; uncertain mail requires explicit review before retry', async () => {
  const g=googleFixture(), data=enquiryData();
  g.setQuota(0);
  assert.equal((await g.call('enquiries.submit',data)).emailStatus,'pending');
  assert.equal(g.records('Enquiries').length,1);
  assert.equal(g.messages.length,0);
  g.setQuota(100); g.failMail(true);
  assert.equal((await g.call('enquiries.retry',{id:data.id})).emailStatus,'uncertain');
  await assert.rejects(g.call('enquiries.retry',{id:data.id}),e=>e.status===409);
  g.failMail(false);
  assert.equal((await g.call('enquiries.retry',{id:data.id,confirmUncertain:true})).emailStatus,'sent');
  assert.equal((await g.call('enquiries.retry',{id:data.id})).emailStatus,'sent');
  assert.equal(g.messages.length,1);
});

test('chunk assembly is indexed, size checked, retry safe and never creates public links', async () => {
  const g=googleFixture(), tokenHash='f'.repeat(64), bytes=Buffer.alloc(600000,7);
  await g.call('upload.start',{tokenHash,kind:'cv',filename:'resume.pdf',size:bytes.length,chunkBytes:524288});
  for(let index=0;index<2;index++) {
    const chunk=bytes.subarray(index*524288,(index+1)*524288);
    const data={tokenHash,index,base64:chunk.toString('base64'),hash:digest(chunk)};
    await g.call('upload.chunk',data); await g.call('upload.chunk',data);
  }
  assert.equal(g.records('Uploads')[0].chunks.length,2);
  assert.ok(Buffer.from((await g.call('upload.read',{tokenHash,kind:'cv'})).base64,'base64').equals(bytes));
  await assert.rejects(g.call('upload.read',{tokenHash,kind:'prescription'}),e=>e.status===400);
  await assert.rejects(g.call('upload.chunk',{tokenHash,index:0,base64:bytes.subarray(0,524288).toString('base64'),hash:'1'.repeat(64)}),e=>e.status===409);
});

test('bridge validates endpoint/token and sanitizes backend exceptions', async () => {
  const env={GIMS_APPS_SCRIPT_URL:'https://script.google.com/macros/s/fixture/exec',GIMS_APPS_SCRIPT_TOKEN:'a'.repeat(64)};
  assert.ok(appsScriptConfigured(env));
  assert.equal(appsScriptConfigured({...env,GIMS_APPS_SCRIPT_URL:'http://attacker.invalid'}),false);
  assert.equal(appsScriptConfigured({...env,GIMS_APPS_SCRIPT_URL:env.GIMS_APPS_SCRIPT_URL+'?secret=1'}),false);
  const client=createAppsScriptClient({environment:env,fetchImpl:async()=>({ok:true,json:async()=>({ok:false,status:500,message:'PRIVATE SECRET'})})});
  await assert.rejects(client('health'),e=>e.status===503&&!e.message.includes('PRIVATE'));
});

test('real Express Google adapter: login, Sheets dashboard, job lifecycle, CV/Drive download and logout', async () => {
  const g=googleFixture();
  const environment={GIMS_ADMIN_EMAIL:'admin@gimshealth.org',GIMS_ADMIN_PASSWORD:'Synthetic local QA password only',GIMS_APPS_SCRIPT_TOKEN:'a'.repeat(64),GIMS_RATE_LIMIT_SECRET:'synthetic'};
  const call=async(action,data)=>{try{return await g.call(action,data);}catch(error){throw new PublicError(error.status,'Synthetic backend request rejected.');}};
  const app=createApp({backend:'apps-script',googleOptions:{call,configured:()=>true,environment}});installErrorHandler(app);
  const server=createServer(app).listen(0,'127.0.0.1');await once(server,'listening');
  const base=`http://127.0.0.1:${server.address().port}`;
  let cookie='',csrf='';
  async function request(path,{method='GET',body,raw,staff=false,csrfValue=csrf}={}) {
    const response=await fetch(base+path,{method,headers:{Origin:'http://localhost:3000','X-GIMS-Request':'1',...(body?{'Content-Type':'application/json'}:{}),...(raw?{'Content-Type':'application/octet-stream'}:{}),...(staff?{Cookie:cookie,'X-CSRF-Token':csrfValue}:{})},body:raw|| (body?JSON.stringify(body):undefined)});
    return response;
  }
  try {
    assert.equal((await request('/health')).status,200);
    assert.equal((await request('/api/admin/enquiries')).status,401);
    const login=await request('/api/auth/login',{method:'POST',body:{email:environment.GIMS_ADMIN_EMAIL,password:environment.GIMS_ADMIN_PASSWORD}});
    assert.equal(login.status,200);cookie=login.headers.get('set-cookie').split(';')[0];csrf=(await login.json()).csrfToken;
    assert.equal(g.records('Users')[0].email,environment.GIMS_ADMIN_EMAIL);
    assert.ok(!JSON.stringify(g.records('Users')).includes(environment.GIMS_ADMIN_PASSWORD));
    assert.equal((await request('/api/admin/jobs',{method:'POST',body:job,staff:true,csrfValue:'wrong'})).status,403);
    const created=await request('/api/admin/jobs',{method:'POST',body:job,staff:true});assert.equal(created.status,201);
    const jobId=(await created.json()).job.id;
    assert.equal((await (await request('/api/careers/jobs')).json()).jobs[0].id,jobId);
    const form=contact();
    const enquiry=await request('/api/contact/enquiries',{method:'POST',body:form});assert.equal(enquiry.status,201);
    const ref=(await enquiry.json()).reference;
    const inbox=await (await request('/api/admin/enquiries',{staff:true})).json();assert.equal(inbox.enquiries[0].reference,ref);
    assert.equal((await request(`/api/admin/enquiries/${inbox.enquiries[0].id}`,{method:'PATCH',staff:true,body:{status:'Contacted'}})).status,200);
    assert.equal(g.records('Enquiries')[0].status,'Contacted');
    const pdf=await PDFDocument.create();pdf.addPage();const bytes=Buffer.from(await pdf.save());
    const upload=await (await request('/api/uploads/start',{method:'POST',body:{kind:'cv',filename:'synthetic.pdf',size:bytes.length}})).json();
    assert.equal((await request(`/api/uploads/${upload.token}/chunks/0`,{method:'POST',raw:bytes})).status,200);
    const applicant={jobId,submissionId:randomUUID(),fullName:'Synthetic Applicant',email:'qa@example.invalid',contactNumber:'+231 880 000 000',currentLocation:'Synthetic location',uploadToken:upload.token};
    const submission=await request('/api/careers/applications',{method:'POST',body:applicant});assert.equal(submission.status,201);
    assert.equal(g.messages.at(-1).to,'hr@gimshealth.org');
    const list=await (await request('/api/admin/applications',{staff:true})).json();assert.equal(list.applications.length,1);
    assert.ok(!JSON.stringify(list).includes('fileId'));
    assert.equal((await request(`/api/admin/applications/${list.applications[0].id}/cv`)).status,401);
    const download=await request(`/api/admin/applications/${list.applications[0].id}/cv`,{staff:true});assert.equal(download.status,200);
    assert.ok(Buffer.from(await download.arrayBuffer()).equals(bytes));assert.equal(download.headers.get('cache-control'),'private, no-store');
    const duplicate=await request('/api/careers/applications',{method:'POST',body:applicant});assert.equal(duplicate.status,201);assert.equal(g.records('Applications').length,1);
    assert.equal((await request(`/api/admin/jobs/${jobId}`,{method:'DELETE',staff:true})).status,200);
    assert.equal((await (await request('/api/careers/jobs')).json()).jobs.length,0);assert.equal(g.records('Applications').length,1);
    assert.equal((await request('/api/auth/logout',{method:'POST',staff:true})).status,200);
    assert.equal((await request('/api/admin/enquiries',{staff:true})).status,401);
  } finally {server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
});
