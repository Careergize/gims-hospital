(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const X=Object.freeze(["Cigna Global","Omega","Activa","Medicare","ICA","AXA","Henner","NICOL"]);function Be(){return`<main class="insurance-page">
    <section class="page-intro insurance-intro">
      <div class="container insurance-hero-grid">
        <div>
          <div class="eyebrow">GIMS Hospital / Patient support</div>
          <h1>Insurance Desk</h1>
          <p class="insurance-standfirst">Your cover. Clearer next steps.</p>
          <p class="lede">Our Insurance Desk helps you check your cover and coordinate insurance enquiries before your visit to GIMS Hospital.</p>
          <div class="cta-row insurance-hero-actions"><a class="button" href="#/contact">Send an insurance enquiry ↗</a><a class="button button-outline" href="tel:+231880148888">Call the patient desk ⌕</a></div>
          <p class="insurance-form-note">In the Contact form, choose “International Insurance / Billing”.</p>
        </div>
        <aside class="insurance-intro-card" aria-label="Plan your insured visit">
          <div class="eyebrow">Before you visit</div>
          <div class="insurance-provider-count"><strong>${X.length}</strong><span>Approved medical<br/>insurance providers</span></div>
          <p>Confirm your specific policy and planned services with the desk before your visit.</p>
          <a class="text-link" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">Message GIMS on WhatsApp ↗</a>
        </aside>
      </div>
    </section>

    <section class="section insurance-providers" aria-labelledby="insurance-providers-title">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">Our approved providers</div><h2 id="insurance-providers-title">Approved medical insurance providers</h2></div><div class="section-head-copy"><p>GIMS Hospital works with the following approved providers. Coverage is policy-specific; our desk can help you check the arrangements for your planned care.</p></div></div>
        <div class="insurance-provider-grid">
          ${X.map(e=>`<article class="insurance-provider"><div class="insurance-provider-top"><span class="insurance-provider-mark" aria-hidden="true">✓</span><span class="insurance-provider-status">Approved provider</span></div><h3>${e}</h3></article>`).join("")}
        </div>
        <p class="insurance-document-note">Provider listing does not guarantee cashless treatment, direct billing or insurance provider approval. Coverage and authorisation depend on your specific policy and planned services.</p>
      </div>
    </section>

    <section class="section soft" aria-labelledby="insurance-support-title">
      <div class="container insurance-support-grid">
        <div class="insurance-section-intro"><div class="eyebrow">Help with the next step</div><h2 id="insurance-support-title">Support before your visit.</h2><p>Our desk helps connect your insurance questions with the hospital team, so you can plan with clearer information.</p></div>
        <div class="insurance-support-cards">
          <article class="insurance-support-card"><span class="insurance-step-number">01</span><h3>Cover checks</h3><p>Help checking your provider and the cover that applies to your planned consultation, test or treatment.</p></article>
          <article class="insurance-support-card"><span class="insurance-step-number">02</span><h3>Authorisation guidance</h3><p>Guidance on referrals or pre-authorisation your insurance provider may require before care.</p></article>
          <article class="insurance-support-card"><span class="insurance-step-number">03</span><h3>Billing coordination</h3><p>Support with direct-billing enquiries. Arrangements depend on your policy and approval from your insurance provider.</p></article>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="insurance-visit-title">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">Plan ahead</div><h2 id="insurance-visit-title">Before your visit</h2></div><div class="section-head-copy"><p>A few checks can help the desk guide you. Ask about any authorisation, exclusions or patient-payable amounts before planned treatment.</p></div></div>
        <ol class="insurance-visit-steps">
          <li><span class="insurance-step-number" aria-hidden="true">01</span><h3>Have your details ready</h3><p>Bring your insurance or membership card, policy details and a valid photo ID when you visit the hospital.</p></li>
          <li><span class="insurance-step-number" aria-hidden="true">02</span><h3>Check your requirements</h3><p>Ask whether a referral or pre-authorisation is needed. Bring any relevant approval documents if applicable.</p></li>
          <li><span class="insurance-step-number" aria-hidden="true">03</span><h3>Confirm with GIMS</h3><p>Contact the desk to discuss your planned services and confirm the billing arrangements that apply to your policy.</p></li>
        </ol>
        <p class="insurance-document-note">Bring documents to the hospital; avoid sending medical records or identification through the general enquiry form.</p>
      </div>
    </section>

    <section class="insurance-contact" aria-labelledby="insurance-contact-title">
      <div class="container insurance-contact-grid">
        <div><div class="eyebrow">We’ll help you plan</div><h2 id="insurance-contact-title">Speak with the Insurance Desk.</h2><p>Contact the GIMS patient desk for insurance enquiries and help with your next visit.</p><div class="cta-row"><a class="button button-white" href="tel:+231880148888">Call GIMS ⌕</a><a class="button button-light" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">WhatsApp GIMS ↗</a><a class="insurance-contact-link" href="#/contact">Send an enquiry ↗</a></div></div>
        <aside class="insurance-contact-details"><span class="insurance-contact-label">Patient desk</span><a href="tel:+231880148888">+231 880 148 888</a><a href="mailto:info@gimshealth.org">info@gimshealth.org</a><p>Sophie Community · Beachside · Congo Town, Monrovia</p><p class="insurance-urgent-note">For urgent care, call GIMS. Do not wait for an insurance or online enquiry response.</p></aside>
      </div>
    </section>
  </main>`}const _e="/gims-logo.png",se="hr@gimshealth.org",L="#0B63A7",ge="#E85D56",be="gims-job-poster-styles";let G=null;const Ue=`
  .gims-poster-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    padding: 20px;
    background: rgba(8, 28, 44, .72);
    overflow: auto;
  }

  .gims-poster-dialog {
    position: relative;
    display: flex;
    flex-direction: column;
    width: min(100%, 900px);
    max-height: min(900px, calc(100dvh - 40px));
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, .24);
    border-radius: 18px;
    background: #fff;
    color: #1e293b;
    box-shadow: 0 28px 100px rgba(2, 27, 46, .38);
    font-family: Arial, Helvetica, sans-serif;
  }

  .gims-poster-dialog:focus { outline: none; }
  .gims-poster-dialog * { box-sizing: border-box; }

  .gims-poster-dialog-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 18px;
    padding: 22px 24px 18px;
    border-bottom: 1px solid #dfe8ef;
  }

  .gims-poster-dialog-header h2 {
    margin: 0;
    color: #0B63A7;
    font-size: 22px;
    line-height: 1.15;
  }

  .gims-poster-dialog-header p {
    margin: 6px 0 0;
    color: #627083;
    font-size: 12px;
    line-height: 1.45;
  }

  .gims-poster-close {
    display: inline-grid;
    flex: 0 0 auto;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 1px solid #dfe8ef;
    border-radius: 50%;
    background: #fff;
    color: #0B63A7;
    font: 700 22px/1 Arial, Helvetica, sans-serif;
    cursor: pointer;
  }

  .gims-poster-close:hover,
  .gims-poster-close:focus-visible { background: #effaff; }

  .gims-poster-dialog-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(270px, 330px);
    gap: 24px;
    min-height: 0;
    padding: 22px 24px 24px;
    overflow: auto;
  }

  .gims-poster-preview-wrap {
    display: flex;
    min-width: 0;
    min-height: 360px;
    align-items: center;
    justify-content: center;
    padding: 14px;
    border: 1px solid #dfe8ef;
    background: #f8fafc;
  }

  .gims-poster-preview {
    display: block;
    width: min(100%, 540px);
    height: auto;
    max-height: 58dvh;
    object-fit: contain;
    object-position: center;
    background: #fff;
    box-shadow: 0 14px 34px rgba(13, 53, 80, .14);
  }

  .gims-poster-preview[hidden] { display: none; }

  .gims-poster-preview-status {
    margin: 0;
    color: #627083;
    font-size: 13px;
    line-height: 1.55;
    text-align: center;
  }

  .gims-poster-preview-status[data-state="error"] { color: #b44640; }

  .gims-poster-actions {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 11px;
  }

  .gims-poster-actions h3 {
    margin: 0 0 2px;
    color: #1e293b;
    font-size: 14px;
    line-height: 1.3;
  }

  .gims-poster-actions-note {
    margin: 0 0 5px;
    color: #627083;
    font-size: 11px;
    line-height: 1.5;
  }

  .gims-poster-button {
    display: inline-flex;
    min-height: 42px;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 10px 14px;
    border: 1px solid #dfe8ef;
    border-radius: 5px;
    background: #fff;
    color: #0B63A7;
    font: 700 12px/1.25 Arial, Helvetica, sans-serif;
    text-align: center;
    cursor: pointer;
    transition: background .18s ease, border-color .18s ease, transform .18s ease;
  }

  .gims-poster-button:hover:not(:disabled),
  .gims-poster-button:focus-visible:not(:disabled) {
    border-color: #0088CC;
    background: #effaff;
    transform: translateY(-1px);
  }

  .gims-poster-button:disabled { cursor: not-allowed; opacity: .48; }
  .gims-poster-button--primary { border-color: #0088CC; background: #0088CC; color: #fff; }
  .gims-poster-button--primary:hover:not(:disabled),
  .gims-poster-button--primary:focus-visible:not(:disabled) { border-color: #0B63A7; background: #0B63A7; }
  .gims-poster-button--whatsapp { border-color: #b9decf; color: #14754f; }
  .gims-poster-button--facebook { border-color: #c4d8ee; color: #255da0; }
  .gims-poster-button--instagram { border-color: #e3cad8; color: #a13e70; }

  .gims-poster-status {
    min-height: 37px;
    margin: 2px 0 0;
    padding: 9px 10px;
    border-left: 3px solid #0088CC;
    background: #effaff;
    color: #31566c;
    font-size: 11px;
    line-height: 1.45;
  }

  .gims-poster-status[data-state="error"] { border-left-color: #E85D56; background: #fff5f3; color: #963f3a; }

  .gims-poster-dialog-footnote {
    margin: 0;
    padding-top: 6px;
    border-top: 1px solid #dfe8ef;
    color: #627083;
    font-size: 10px;
    line-height: 1.5;
  }

  /* This is the real export node. It stays display:block and is positioned offscreen so html-to-image can lay it out. */
  .gims-job-poster-export {
    display: block;
    position: absolute;
    top: 0;
    left: -100000px;
    width: 1080px;
    min-height: 1350px;
    height: auto;
    overflow: visible;
    box-sizing: border-box;
    padding: 76px 84px 68px;
    background: #fff;
    color: #1e293b;
    font-family: Arial, Helvetica, sans-serif;
  }

  .gims-job-poster-export * { box-sizing: border-box; }

  .gims-job-poster-export::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 18px;
    background: linear-gradient(90deg, #0B63A7 0 68%, #E85D56 68% 100%);
  }

  .gims-job-poster-export::after {
    content: '';
    position: absolute;
    right: -170px;
    bottom: -220px;
    width: 620px;
    height: 620px;
    border: 2px solid rgba(0, 136, 204, .09);
    border-radius: 50%;
    box-shadow: 0 0 0 28px rgba(232, 93, 86, .035), 0 0 0 58px rgba(0, 136, 204, .025);
    pointer-events: none;
  }

  .gims-job-poster-export .poster-top,
  .gims-job-poster-export .poster-content,
  .gims-job-poster-export .poster-footer { position: relative; z-index: 1; }

  .gims-job-poster-export .poster-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 36px;
    padding-bottom: 54px;
    border-bottom: 1px solid #dfe8ef;
  }

  .gims-job-poster-export .poster-logo {
    display: block;
    width: 276px;
    height: auto;
    max-width: 100%;
    object-fit: contain;
    object-position: left center;
  }

  .gims-job-poster-export .poster-kicker {
    max-width: 280px;
    padding-top: 9px;
    color: #0B63A7;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: .15em;
    line-height: 1.35;
    text-align: right;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-content {
    padding: 64px 0 60px;
  }

  .gims-job-poster-export .poster-heading-label {
    margin: 0 0 14px;
    color: #E85D56;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: .17em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export h1 {
    max-width: 820px;
    margin: 0;
    color: #0B63A7;
    font-size: 72px;
    font-weight: 700;
    letter-spacing: -.045em;
    line-height: .99;
  }

  .gims-job-poster-export .poster-rule {
    width: 84px;
    height: 7px;
    margin: 31px 0 47px;
    background: #E85D56;
  }

  .gims-job-poster-export .poster-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 42px;
    border-top: 1px solid #dfe8ef;
  }

  .gims-job-poster-export .poster-field {
    min-width: 0;
    padding: 24px 0 22px;
    border-bottom: 1px solid #dfe8ef;
  }

  .gims-job-poster-export .poster-field--wide { grid-column: 1 / -1; }

  .gims-job-poster-export .poster-field-label {
    display: block;
    margin-bottom: 9px;
    color: #627083;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: .1em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-field-value {
    display: block;
    overflow-wrap: anywhere;
    word-break: break-word;
    color: #1e293b;
    font-size: 25px;
    font-weight: 700;
    line-height: 1.28;
    white-space: pre-wrap;
  }

  .gims-job-poster-export .poster-field--wide .poster-field-value {
    color: #31566c;
    font-size: 20px;
    font-weight: 400;
    line-height: 1.5;
  }

  .gims-job-poster-export .poster-footer {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: 34px;
    align-items: end;
    padding-top: 31px;
    border-top: 4px solid #0088CC;
  }

  .gims-job-poster-export .poster-cta-label {
    display: block;
    margin-bottom: 10px;
    color: #627083;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: .1em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-email {
    display: block;
    overflow-wrap: anywhere;
    color: #0B63A7;
    font-size: 31px;
    font-weight: 700;
    line-height: 1.2;
  }

  .gims-job-poster-export .poster-url-label {
    display: block;
    margin-bottom: 8px;
    color: #627083;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .09em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-url {
    display: block;
    overflow-wrap: anywhere;
    word-break: break-word;
    color: #31566c;
    font-size: 16px;
    line-height: 1.45;
  }

  @media (max-width: 760px) {
    .gims-poster-backdrop { padding: 8px; }
    .gims-poster-dialog { max-height: calc(100dvh - 16px); border-radius: 13px; }
    .gims-poster-dialog-header { padding: 18px 17px 14px; }
    .gims-poster-dialog-body { grid-template-columns: 1fr; padding: 15px 17px 19px; }
    .gims-poster-preview-wrap { min-height: 230px; }
    .gims-poster-preview { max-height: 55dvh; }
  }
`;function We(){if(typeof document>"u"||document.getElementById(be))return;const e=document.createElement("style");e.id=be,e.textContent=Ue,document.head.appendChild(e)}function T(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ze(e={}){return{id:String(e.id??""),jobRole:String(e.jobRole??""),department:String(e.department??""),yearsOfExperience:String(e.yearsOfExperience??""),qualification:String(e.qualification??""),jobLocation:String(e.jobLocation??""),applicationNote:String(e.applicationNote??"")}}function Je(e){return`${typeof window>"u"?"":window.location.origin}/careers.php?job=${encodeURIComponent(e.id)}`}function Ie(e){return`gims-job-${e.id.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"opening"}.png`}function le(e,a){return["GIMS Hospital / We're hiring",`Job Role: ${e.jobRole}`,`Department: ${e.department}`,`Years of Experience: ${e.yearsOfExperience}`,`Qualification: ${e.qualification}`,`Job Location: ${e.jobLocation}`,`Application Note: ${e.applicationNote}`,`Apply: ${se}`,`View this public job: ${a}`].join(`
`)}function Ye(e,a){const t=[["Job Role",e.jobRole,""],["Department",e.department,""],["Years of Experience",e.yearsOfExperience,""],["Qualification",e.qualification,""],["Job Location",e.jobLocation,""],["Application Note",e.applicationNote,"poster-field--wide"]];return`<div class="gims-job-poster-export" aria-hidden="true">
    <div class="poster-top">
      <img class="poster-logo" src="${T(_e)}" alt="GIMS Hospital" />
      <div class="poster-kicker">Careers at GIMS Hospital</div>
    </div>
    <div class="poster-content">
      <p class="poster-heading-label">GIMS Hospital</p>
      <h1>We're hiring</h1>
      <div class="poster-rule" aria-hidden="true"></div>
      <div class="poster-fields">
        ${t.map(([i,o,r])=>`<div class="poster-field ${r}">
          <span class="poster-field-label">${T(i)}</span>
          <span class="poster-field-value">${T(o)}</span>
        </div>`).join("")}
      </div>
    </div>
    <div class="poster-footer">
      <div>
        <span class="poster-cta-label">Apply by email</span>
        <span class="poster-email">${T(se)}</span>
      </div>
      <div>
        <span class="poster-url-label">Public job listing</span>
        <span class="poster-url">${T(a)}</span>
      </div>
    </div>
  </div>`}function Ve(e){return e?(e.complete&&e.naturalWidth>0?Promise.resolve(!0):new Promise(t=>{let i=!1;const o=s=>{i||(i=!0,e.removeEventListener("load",r),e.removeEventListener("error",n),t(s))},r=()=>o(!0),n=()=>o(!1);e.addEventListener("load",r,{once:!0}),e.addEventListener("error",n,{once:!0})})).then(async t=>{if(!t||typeof e.decode!="function")return t;try{return await e.decode(),!0}catch{return e.naturalWidth>0}}):Promise.resolve(!1)}async function Ze(e){const a=document.createElement("canvas");a.width=1080;const t=a.getContext("2d");if(!t)throw new Error("Canvas export is unavailable.");const i=[...e.querySelectorAll(".poster-field")].map(m=>({label:m.querySelector(".poster-field-label").textContent,value:m.querySelector(".poster-field-value").textContent})),o=(m,g,v)=>{t.font=v;const y=[];for(const x of String(m).split(/\r?\n/)){let f="";for(const w of x.split(/\s+/).filter(Boolean))if(t.measureText(w).width>g){f&&(y.push(f),f="");for(const $ of w)f&&t.measureText(f+$).width>g&&(y.push(f),f=""),f+=$}else f&&t.measureText(f+" "+w).width>g?(y.push(f),f=w):f+=(f?" ":"")+w;y.push(f)}return y},r=[],n=(m,g,v,y,x=30)=>{const f=`${m.label==="Job Role"?"700":"400"} ${x}px Arial, Helvetica, sans-serif`,w=o(m.value,y,f),$=Math.ceil(x*1.38);return r.push({...m,x:g,y:v,width:y,font:f,lines:w,lineHeight:$}),v+35+w.length*$};let s=n(i[0],84,360,912,54)+46;s=Math.max(n(i[1],84,s,425),n(i[2],570,s,426))+42,s=n(i[3],84,s,912,28)+42,s=n(i[4],84,s,912)+42,s=n(i[5],84,s,912,26)+60;const l=e.querySelector(".poster-url").textContent,u=o(l,912,"20px Arial, Helvetica, sans-serif"),c=110+u.length*28;a.height=Math.max(1350,s+c+86);const d=Math.max(s,a.height-c-70);t.fillStyle="#ffffff",t.fillRect(0,0,1080,a.height),t.fillStyle=L,t.fillRect(0,0,760,18),t.fillStyle=ge,t.fillRect(760,0,320,18);const h=e.querySelector(".poster-logo");if(!h.naturalWidth)throw new Error("The GIMS logo could not be loaded.");t.drawImage(h,84,70,390,390*h.naturalHeight/h.naturalWidth),t.textBaseline="top",t.fillStyle="#627083",t.font="700 17px Arial, Helvetica, sans-serif",t.fillText("CAREERS AT GIMS HOSPITAL",84,244),t.fillStyle=L,t.font="700 76px Arial, Helvetica, sans-serif",t.fillText("WE'RE HIRING",84,278);for(const m of r)t.fillStyle="#627083",t.font="700 17px Arial, Helvetica, sans-serif",t.fillText(m.label.toUpperCase(),m.x,m.y),t.fillStyle=m.label==="Job Role"?L:"#1E293B",t.font=m.font,m.lines.forEach((g,v)=>t.fillText(g,m.x,m.y+34+v*m.lineHeight));return t.strokeStyle="#D4E7EE",t.lineWidth=2,t.beginPath(),t.moveTo(84,d-24),t.lineTo(996,d-24),t.stroke(),t.fillStyle="#627083",t.font="700 17px Arial, Helvetica, sans-serif",t.fillText("APPLY ONLINE OR SEND YOUR CV TO",84,d),t.fillStyle=L,t.font="700 38px Arial, Helvetica, sans-serif",t.fillText(se,84,d+30),t.fillStyle="#31566C",t.font="20px Arial, Helvetica, sans-serif",u.forEach((m,g)=>t.fillText(m,84,d+92+g*28)),t.fillStyle=L,t.fillRect(0,a.height-14,760,14),t.fillStyle=ge,t.fillRect(760,a.height-14,320,14),new Promise((m,g)=>a.toBlob(v=>v?m(v):g(new Error("PNG export failed.")),"image/png"))}function Xe(e){if(!e||typeof navigator>"u"||typeof navigator.share!="function"||typeof navigator.canShare!="function")return!1;try{return navigator.canShare({files:[e]})}catch{return!1}}function S(e,a,t="info"){!e.statusNode||e.closed||(e.statusNode.textContent=a,e.statusNode.dataset.state=t)}function B(e){if(!e.objectUrl||!e.file)return S(e,"The poster is still preparing. Please try again when the preview is ready.","error"),!1;try{const a=document.createElement("a");return a.href=e.objectUrl,a.download=e.file.name||Ie(e.job),a.rel="noopener",a.click(),!0}catch{return S(e,"Your browser could not start the download. Use the preview menu to save the image instead.","error"),!1}}function Qe(e){return typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?navigator.clipboard.writeText(e).catch(()=>ve(e)):ve(e)}function ve(e){return new Promise((a,t)=>{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.position="fixed",i.style.left="-10000px",document.body.appendChild(i),i.select();try{if(!document.execCommand("copy"))throw new Error("copy-command-failed");a()}catch(o){t(o)}finally{i.remove()}})}function ye(e,a,t){try{if(window.open(a,"_blank","noopener,noreferrer")){S(e,`Opened ${t}. Review the details before sharing; nothing was posted automatically.`);return}}catch{}S(e,`Your browser blocked ${t}. Use Download PNG or Copy caption + link, then open ${t} manually.`,"error")}function we(e,{fallbackMessage:a,title:t="Share poster"}={}){if(!e.file){S(e,"The poster is still preparing. Please try again when the preview is ready.","error");return}if(!Xe(e.file)){B(e),S(e,a||"Native file sharing is unavailable here. The poster was downloaded; open your preferred app manually.","info");return}try{const i=navigator.share({files:[e.file],title:t,text:le(e.job,e.jobUrl)});Promise.resolve(i).then(()=>{S(e,"Opened sharing options. Choose an installed app; no post or delivery is automatic.")}).catch(o=>{if(o&&o.name==="AbortError"){S(e,"Sharing canceled.");return}B(e),S(e,"Native sharing was unavailable in this frame. The poster was downloaded; open your preferred app manually.","error")})}catch{B(e),S(e,"Native sharing is blocked by this browser or frame. The poster was downloaded; open your preferred app manually.","error")}}function Q(e){var a,t,i;!e||e.closed||(e.closed=!0,document.removeEventListener("keydown",e.onKeyDown,!0),(a=e.backdrop)==null||a.removeEventListener("click",e.onBackdropClick),e.objectUrl&&URL.revokeObjectURL(e.objectUrl),e.objectUrl="",e.file=null,(t=e.exportNode)==null||t.remove(),(i=e.backdrop)==null||i.remove(),e.previousBodyOverflow!==null&&(document.body.style.overflow=e.previousBodyOverflow),G===e&&(G=null),e.returnFocus&&typeof e.returnFocus.focus=="function"&&document.contains(e.returnFocus)&&e.returnFocus.focus({preventScroll:!0}))}function Ke(e){return[...e.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]}function ea(e){const a=document.createElement("div");a.className="gims-poster-backdrop",a.dataset.gimsJobPoster="true",a.innerHTML=`<section class="gims-poster-dialog" role="dialog" aria-modal="true" aria-labelledby="gims-poster-title" aria-describedby="gims-poster-description" tabindex="-1">
    <header class="gims-poster-dialog-header">
      <div>
        <h2 id="gims-poster-title">Create a shareable job poster</h2>
        <p id="gims-poster-description">Preview the approved GIMS Hospital artwork, then choose a device sharing or downloading option.</p>
      </div>
      <button class="gims-poster-close" type="button" aria-label="Close job poster dialog">×</button>
    </header>
    <div class="gims-poster-dialog-body">
      <div class="gims-poster-preview-wrap" aria-busy="true">
        <p class="gims-poster-preview-status" data-state="info">Preparing poster…</p>
        <img class="gims-poster-preview" alt="" hidden />
      </div>
      <div class="gims-poster-actions">
        <h3>Share or download</h3>
        <p class="gims-poster-actions-note">The public job link and poster are prepared once when this window opens. Sharing opens your device or an external app; it does not publish to a Meta account.</p>
        <button class="gims-poster-button gims-poster-button--primary" type="button" data-poster-action="download" disabled>Download PNG</button>
        <button class="gims-poster-button" type="button" data-poster-action="share" disabled>Share poster</button>
        <button class="gims-poster-button" type="button" data-poster-action="copy" disabled>Copy caption + link</button>
        <button class="gims-poster-button gims-poster-button--whatsapp" type="button" data-poster-action="whatsapp">WhatsApp: share details + link</button>
        <button class="gims-poster-button gims-poster-button--facebook" type="button" data-poster-action="facebook">Facebook: share job link</button>
        <button class="gims-poster-button gims-poster-button--instagram" type="button" data-poster-action="instagram" disabled>Instagram: share poster</button>
        <p class="gims-poster-status" aria-live="polite" data-state="info">Preparing the PNG…</p>
        <p class="gims-poster-dialog-footnote">Instagram and other share-sheet targets depend on installed apps and browser support. Instagram cannot be targeted specifically by this tool; if native file sharing is unavailable, the poster downloads for manual sharing.</p>
      </div>
    </div>
  </section>`;const t=a.querySelector(".gims-poster-dialog"),i=a.querySelector(".gims-poster-preview-wrap"),o=a.querySelector(".gims-poster-preview"),r=a.querySelector(".gims-poster-preview-status"),n=a.querySelector(".gims-poster-status"),s=a.querySelector(".gims-poster-close"),l=[...a.querySelectorAll("[data-poster-action]")];e.backdrop=a,e.dialog=t,e.preview=o,e.previewWrap=i,e.previewStatus=r,e.statusNode=n;const u=()=>Q(e);s.addEventListener("click",u),e.onBackdropClick=c=>{c.target===a&&u()},a.addEventListener("click",e.onBackdropClick),e.onKeyDown=c=>{if(e.closed)return;if(c.key==="Escape"){c.preventDefault(),u();return}if(c.key!=="Tab")return;const d=Ke(t);if(!d.length){c.preventDefault(),t.focus();return}const h=d[0],m=d[d.length-1];c.shiftKey&&document.activeElement===h?(c.preventDefault(),m.focus()):!c.shiftKey&&document.activeElement===m&&(c.preventDefault(),h.focus())},document.addEventListener("keydown",e.onKeyDown,!0),l.forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.posterAction;if(d==="download"){B(e)&&S(e,"Download started.");return}if(d==="share"){we(e);return}if(d==="copy"){Qe(le(e.job,e.jobUrl)).then(()=>{S(e,"Caption and public job link copied.")}).catch(()=>{S(e,"Copy is unavailable in this browser. Select the public job link from the poster or use Download PNG.","error")});return}if(d==="whatsapp"){ye(e,`https://wa.me/?text=${encodeURIComponent(e.shareText)}`,"WhatsApp");return}if(d==="facebook"){ye(e,`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e.jobUrl)}`,"Facebook");return}d==="instagram"&&we(e,{title:"GIMS Hospital job poster",fallbackMessage:"Instagram sharing is not available in this browser. The poster was downloaded; open Instagram manually and add the PNG to your post or story."})})}),e.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,document.body.appendChild(a),document.body.style.overflow="hidden",s.focus({preventScroll:!0})}async function aa(e){var i;const a=document.createElement("div");a.innerHTML=Ye(e.job,e.jobUrl),e.exportNode=a.firstElementChild,document.body.appendChild(e.exportNode);const t=await Ve(e.exportNode.querySelector(".poster-logo"));if(e.closed){e.exportNode.remove();return}t||S(e,"The logo could not be decoded, but the poster is still being prepared.","error");try{const o=await Ze(e.exportNode);if(e.closed)return;if(!o)throw new Error("png-render-empty");const r=Ie(e.job);e.file=typeof File=="function"?new File([o],r,{type:"image/png",lastModified:Date.now()}):o,e.objectUrl=URL.createObjectURL(o),e.preview.src=e.objectUrl,e.preview.alt=`GIMS Hospital job poster for ${e.job.jobRole||"this opening"}`,e.preview.hidden=!1,e.previewStatus.hidden=!0,e.previewWrap.setAttribute("aria-busy","false"),e.buttons.forEach(n=>{n.disabled=!1}),S(e,"Poster ready. Choose Download PNG or a sharing option.")}catch{if(e.closed)return;e.previewWrap.setAttribute("aria-busy","false"),e.previewStatus.textContent="The poster could not be rendered in this browser. Try reloading, then use the job link or contact the site administrator.",e.previewStatus.dataset.state="error",S(e,"PNG generation is unavailable here. The external link buttons remain available.","error")}finally{(i=e.exportNode)==null||i.remove(),e.exportNode=null}}function Ae(e){if(typeof document>"u"||typeof window>"u")return null;G&&Q(G),We();const a=ze(e),t={job:a,jobUrl:Je(a),shareText:"",backdrop:null,dialog:null,preview:null,previewWrap:null,previewStatus:null,statusNode:null,exportNode:null,file:null,objectUrl:"",returnFocus:null,previousBodyOverflow:document.body.style.overflow,closed:!1,buttons:[],onKeyDown:null,onBackdropClick:null};return t.shareText=le(a,t.jobUrl),G=t,ea(t),t.buttons=[...t.backdrop.querySelectorAll("[data-poster-action]")],t.ready=aa(t),{close:()=>Q(t),ready:t.ready}}const D="hr@gimshealth.org",ce="CVs can also be sent to hr@gimshealth.org",Y={facebook:"https://www.facebook.com/p/GIMS-Hospital-100082754211650/",instagram:"https://www.instagram.com/gimshospitalliberia/",whatsapp:"https://wa.me/231770333111"},ta=5*1024*1024,ia=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",P="#/admin/careers";let Ee=0,z=0;const k=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),b=(e,a="—")=>{const t=String(e??"").trim();return k(t||a)},q=async(e,a={})=>{const t=new Headers(a.headers||{});a.body&&!(a.body instanceof FormData)&&!t.has("Content-Type")&&t.set("Content-Type","application/json");const i=await fetch(e,{credentials:"same-origin",...a,headers:t});let o=null;try{o=await i.json()}catch{o=null}if(!i.ok){const r=(o==null?void 0:o.message)||(o==null?void 0:o.error)||`Request failed (${i.status})`,n=new Error(r);throw n.status=i.status,n.payload=o,n}return o},K=()=>q("/api/auth/me"),de=e=>JSON.stringify(e),J=e=>({"X-CSRF-Token":e||""}),oa=()=>window.location.hash.replace(/^#/,"")||"/",He=()=>{const e=oa().split("?")[1]||"";return new URLSearchParams(e)},O=(e,a,t="public")=>a===(t==="admin"?z:Ee)&&!!(e&&(e.isConnected||e===document||e===document.body)),pe=(e,a)=>{var t;return e instanceof Element&&e.matches(a)?e:((t=e==null?void 0:e.querySelector)==null?void 0:t.call(e,a))||null},Se=e=>{if(!e)return"—";const a=new Date(e);return Number.isNaN(a.getTime())?b(e):k(new Intl.DateTimeFormat(void 0,{dateStyle:"medium"}).format(a))},ue=e=>e==="accepted"?"sent":String(e||"").toLowerCase(),me=e=>{const a=ue(e);return a==="sent"?"Sent":a==="pending"?"Pending":a==="failed"?"Failed":a==="sending"?"Sending":a==="uncertain"?"Check HR mailbox":"Not confirmed"},je=e=>`careers-mail-status careers-mail-status--${ue(e)||"unknown"}`,R=e=>!!(e&&!e.deletedAt);function Le(){return'<img class="careers-logo" src="/gims-logo.png" alt="GIMS Hospital" />'}function Te(e,a="public"){const t=k(e.id),i=R(e),o=a==="admin"?`<div class="careers-job-actions">
    ${i?`<button class="button button-small careers-button-outline" type="button" data-admin-edit="${t}">Edit</button><button class="button button-small careers-button-danger" type="button" data-admin-delete="${t}">Delete</button><button class="button button-small careers-button-outline" type="button" data-share-job="${t}">Share as Poster</button>`:'<span class="careers-archived-label">Archived</span>'}
  </div>`:"",r=a==="public"&&i?`<div class="careers-job-actions">
    <button class="button button-small" type="button" data-apply-job="${t}">Apply Now</button>
    <button class="button button-small careers-button-outline" type="button" data-share-job="${t}">Share as Poster</button>
  </div>`:"";return`<article class="careers-job-card${i?"":" careers-job-card--archived"}" data-job-id="${t}">
    <div class="careers-job-card-top"><span class="careers-job-index">${b(e.department||"GIMS")}</span>${i?'<span class="careers-active-badge">Open</span>':'<span class="careers-archived-badge">Archived</span>'}</div>
    <h3>${b(e.jobRole,"Role")}</h3>
    <dl class="careers-job-meta">
      <div><dt>Department</dt><dd>${b(e.department)}</dd></div>
      <div><dt>Years of Experience</dt><dd>${b(e.yearsOfExperience)}</dd></div>
      <div><dt>Qualification</dt><dd>${b(e.qualification)}</dd></div>
      <div><dt>Job Location</dt><dd>${b(e.jobLocation)}</dd></div>
    </dl>
    <p class="careers-job-note">${b(ce)}</p>
    ${o}${r}
  </article>`}function ra(e,a=""){return`<option value="">Select a role</option>${(e||[]).filter(R).map(i=>`<option value="${k(i.id)}" ${String(i.id)===String(a)?"selected":""}>${b(i.jobRole)}${i.department?` · ${b(i.department)}`:""}</option>`).join("")}`}function Ge(e=[],a="",t=!0){const i=e.filter(R),o=!t||!i.length;return`<section class="careers-apply-section" id="careers-apply" aria-labelledby="careers-apply-heading">
    <div class="careers-apply-intro"><span class="careers-eyebrow">Apply securely</span><h2 id="careers-apply-heading" tabindex="-1">Take the next step with GIMS.</h2><p>Complete the required fields and attach one PDF, DOC, or DOCX resume up to 5 MiB. Your application is sent securely to the GIMS HR team.</p>${t?"":`<div class="careers-unavailable" role="status"><strong>Applications are temporarily unavailable online.</strong><span>Please email <a href="mailto:${D}">${D}</a> with your CV while HR email service is being restored.</span></div>`}<p class="careers-apply-note">${ce}</p></div>
    <form class="careers-application-form" data-careers-application-form novalidate>
      <div class="careers-form-grid">
        <label>Job Role<select name="jobId" required ${o?"disabled":""} data-careers-job-select>${ra(e,a)}</select></label>
        <label>Full Name<input name="fullName" type="text" required autocomplete="name" ${o?"disabled":""} /></label>
        <label>Email ID<input name="email" type="email" required autocomplete="email" ${o?"disabled":""} /></label>
        <label>Contact Number<input name="contactNumber" type="tel" required autocomplete="tel" ${o?"disabled":""} /></label>
        <label>Current Location<input name="currentLocation" type="text" required autocomplete="address-level2" ${o?"disabled":""} /></label>
        <label class="careers-field-full">Upload Resume / CV<input name="cv" type="file" accept="${ia}" required ${o?"disabled":""} /><span class="careers-field-help">PDF, DOC, or DOCX · max 5 MiB</span></label>
        <label class="careers-honeypot" aria-hidden="true">Website<input name="website" type="text" tabindex="-1" autocomplete="off" /></label>
      </div>
      <input type="hidden" name="submissionId" value="" data-careers-submission-id />
      <div class="careers-form-footer"><p class="careers-form-status" data-careers-form-status tabindex="-1" aria-live="polite" aria-atomic="true"></p><button class="button" type="submit" ${o?"disabled":""} data-careers-submit>${t?"Submit application":"Online applications unavailable"}</button></div>
    </form>
  </section>`}function na(){return`<main class="careers-page" data-careers-root>
    <section class="careers-public-hero"><div class="container careers-public-hero-inner"><div><span class="careers-eyebrow">Careers at GIMS Hospital</span><h1>Current Opportunities at GIMS Hospital</h1><p>Join a thoughtful healthcare team helping make trusted care more accessible in Liberia.</p></div><div class="careers-hero-mark">${Le()}<span>People who care, working together.</span></div></div></section>
    <section class="careers-list-section"><div class="container"><div class="careers-section-heading"><div><span class="careers-eyebrow">Open roles</span><h2>Find your place on the team.</h2></div><p>Published roles show the Department, Job Role, Qualification, Years of Experience, and Job Location. If no role is shown, please check back later or email HR.</p></div><div class="careers-job-list" data-careers-job-list aria-live="polite" aria-busy="true"><div class="careers-loading" role="status">Loading current opportunities…</div></div></div></section>
    <div class="container careers-apply-mount" data-careers-apply-mount>${Ge([],"",!0)}</div>
    <section class="careers-contact-band"><div class="container careers-contact-grid"><div><span class="careers-eyebrow">Stay connected</span><h2>Questions about working at GIMS?</h2><p>Reach HR directly at <a href="mailto:${D}">${D}</a>.</p></div><div class="careers-social-links"><a href="${Y.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${Y.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${Y.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a><a href="mailto:${D}">Email HR ↗</a></div></div></section>
  </main>`}function C(e,a,t=""){var o;const i=e.querySelector("[data-careers-form-status]");i&&(i.className=`careers-form-status${t?` careers-form-status--${t}`:""}`,i.textContent=a,a&&((o=i.focus)==null||o.call(i)))}function xe(e,a,t=!0){var r;const i=e.querySelector("[data-careers-job-select]");if(!i)return;const o=[...i.options].find(n=>n.value===String(a));o&&(i.value=o.value,(r=e.querySelector("#careers-apply"))==null||r.scrollIntoView({behavior:"smooth",block:"start"}),t&&window.setTimeout(()=>i.focus(),0))}function sa(e,a,t){const i=e.querySelector("[data-careers-job-list]");if(i){i.setAttribute("aria-busy","false");const n=a.filter(R);i.innerHTML=n.length?n.map(s=>Te(s)).join(""):'<div class="careers-empty-state"><strong>No current opportunities are published.</strong><span>Please check back later or email HR for general career enquiries.</span></div>'}const o=He().get("job")||"",r=e.querySelector("[data-careers-apply-mount]");r&&(r.innerHTML=Ge(a,o,t))}async function la(e,a,t){var l,u;if(!t||!a.reportValidity())return;a.querySelector("[data-careers-form-status]");const i=a.querySelector("[data-careers-submit]"),o=new FormData(a),r=o.get("cv"),n=String(o.get("jobId")||"");if(!n)return C(e,"Choose a Job Role before submitting.","error");if(!(r instanceof File)||!r.name)return C(e,"Upload your resume or CV before submitting.","error");if(!/\.(pdf|doc|docx)$/i.test(r.name))return C(e,"Upload a PDF, DOC, or DOCX file.","error");if(r.size>ta)return C(e,"Your resume or CV must be 5 MiB or smaller.","error");if(String(o.get("website")||"").trim())return C(e,"We could not submit this application. Please try again.","error");const s=String(o.get("submissionId")||crypto.randomUUID());a.querySelector("[data-careers-submission-id]").value=s,o.set("submissionId",s),i.disabled=!0,a.setAttribute("aria-busy","true"),C(e,"Submitting your application…");try{const c=await q("/api/careers/applications",{method:"POST",headers:{"X-GIMS-Request":"1"},body:o});C(e,`Application received. Reference: ${c.reference||"received"}. Email status: ${me(c.emailStatus)}.`,"success"),a.reset(),a.querySelector("[data-careers-submission-id]").value="",a.querySelector("[data-careers-job-select]").value=n,(u=(l=e.querySelector("#careers-apply-heading"))==null?void 0:l.focus)==null||u.call(l)}catch(c){C(e,`We could not submit your application: ${c.message}. Check the form and try again.`,"error")}finally{i.disabled=!1,a.removeAttribute("aria-busy")}}function ca(e=document){var s;const a=pe(e,"[data-careers-root]");if(!a)return;const t=++Ee,i=new AbortController;(s=a._careersAbortController)==null||s.abort(),a._careersAbortController=i;const o=He().get("job")||"",r=async()=>{try{const l=await q("/api/careers/jobs",{signal:i.signal});if(!O(a,t,"public"))return;const u=Array.isArray(l==null?void 0:l.jobs)?l.jobs:[];a._careersJobs=u,sa(a,u,(l==null?void 0:l.mailReady)!==!1),o&&xe(a,o,!1)}catch(l){if(l.name==="AbortError"||!O(a,t,"public"))return;const u=a.querySelector("[data-careers-job-list]");u&&(u.setAttribute("aria-busy","false"),u.innerHTML=`<div class="careers-error-state" role="alert"><strong>We couldn’t load current opportunities.</strong><span>${b(l.message,"Please refresh and try again, or email HR directly.")}</span><button class="button button-small" type="button" data-careers-retry>Try again</button></div>`)}};a.addEventListener("click",l=>{var d;const u=l.target.closest("[data-apply-job]");if(u&&a.contains(u)){xe(a,u.dataset.applyJob);return}const c=l.target.closest("[data-share-job]");if(c&&a.contains(c)){const h=c.closest("[data-job-id]"),m=(d=a._careersJobs)==null?void 0:d.find(g=>String(g.id)===String(h==null?void 0:h.dataset.jobId));if(m)try{Ae(m)}catch(g){C(a,`Poster sharing is unavailable: ${g.message}`,"error")}return}l.target.closest("[data-careers-retry]")&&r()}),a.addEventListener("submit",l=>{var c;const u=l.target.closest("[data-careers-application-form]");u&&(l.preventDefault(),la(a,u,((c=u.querySelector("[data-careers-submit]"))==null?void 0:c.disabled)===!1))}),a._careersJobs=[],r().then(()=>{});const n=a.querySelector("[data-careers-job-list]");n&&(n.dataset.careersLoadStarted="true")}function ee(){return`<section class="careers-auth-card"><span class="careers-eyebrow">GIMS staff workspace</span>
    <h1>Sign in to GIMS Admin.</h1>
    <p>Use your dedicated hospital Admin email and password. This is separate from Manus and GoDaddy.</p>
    <form data-gims-login-form>
      <label>Admin Email<input name="email" type="email" required autocomplete="username" placeholder="Admin email address" /></label>
      <label>Password<span class="careers-password-field"><input name="password" type="password" required autocomplete="current-password" maxlength="128" /><button type="button" data-toggle-password aria-label="Show password">Show</button></span></label>
      <p class="careers-form-status" data-admin-login-status tabindex="-1" role="status" aria-live="polite"></p>
      <button class="button" type="submit">Sign in</button>
    </form>
    <a class="careers-back-link" href="#/careers">Return to public Careers</a>
    <a class="careers-back-link" href="/admin/careers.php" target="_blank" rel="noopener">Open sign-in in a new tab</a>
  </section>`}function da(){return`<main class="careers-admin-login-page" data-admin-login-root><div class="careers-admin-login-shell"><a class="careers-admin-brand" href="#/careers">${Le()}<span>GIMS Careers</span></a><div data-admin-login-message>${ee()}</div></div></main>`}function pa(){return'<main class="careers-admin-page" data-admin-careers-root><section class="careers-admin-shell"><div class="container"><div class="careers-admin-loading" data-admin-loading role="status" aria-live="polite">Checking secure staff access…</div><div data-admin-careers-content hidden></div></div></section></main>'}function ae(e=document){var t;const a=pe(e,"[data-admin-login-root]")||((t=e==null?void 0:e.querySelector)!=null&&t.call(e,"[data-gims-login-form]")?e:null);a&&(a.addEventListener("click",i=>{const o=i.target.closest("[data-toggle-password]");if(!o)return;const r=o.parentElement.querySelector("input"),n=r.type==="password";r.type=n?"text":"password",o.textContent=n?"Hide":"Show",o.setAttribute("aria-label",n?"Hide password":"Show password")}),a.addEventListener("submit",async i=>{const o=i.target.closest("[data-gims-login-form]");if(!o||(i.preventDefault(),o.dataset.busy||!o.reportValidity()))return;const r=new FormData(o),n=o.querySelector('button[type="submit"]'),s=o.querySelector("[data-admin-login-status]");o.dataset.busy="1",n.disabled=!0,s.textContent="Signing in securely…";try{if(await q("/api/auth/login",{method:"POST",headers:{"X-GIMS-Request":"1"},body:de({email:String(r.get("email")||"").trim(),password:String(r.get("password")||"")})}),!(await K()).authorized)throw new Error("Your browser did not keep the Admin session cookie. Open sign-in in a new tab and try again.");o.querySelector('input[name="password"]').value="",window.location.hash===P?window.dispatchEvent(new HashChangeEvent("hashchange")):window.location.hash=P}catch(l){s.textContent=l.message,s.focus()}finally{delete o.dataset.busy,n.disabled=!1}}),K().then(i=>{if(a.isConnected){if(i.authorized)window.location.hash!==P&&(window.location.hash=P);else if(i.loginReady===!1){const o=a.querySelector("[data-admin-login-status]");o&&(o.textContent="Admin password setup is pending in the project’s secure configuration form.")}}}).catch(()=>{}))}function De(e=null){const a=!!e;return`<form class="careers-admin-job-form" data-admin-job-form data-editing-id="${a?k(e.id):""}">
    <div class="careers-admin-form-heading"><div><span class="careers-eyebrow">${a?"Edit opportunity":"New opportunity"}</span><h2>${a?"Update this role.":"Add a current opening."}</h2></div>${a?'<button class="careers-text-button" type="button" data-admin-cancel-edit>Cancel</button>':""}</div>
    <div class="careers-form-grid">
      <label>Job Role<input name="jobRole" required value="${k((e==null?void 0:e.jobRole)||"")}" /></label>
      <label>Department<input name="department" required value="${k((e==null?void 0:e.department)||"")}" /></label>
      <label>Years of Experience<input name="yearsOfExperience" required value="${k((e==null?void 0:e.yearsOfExperience)||"")}" /></label>
      <label>Qualification<input name="qualification" required value="${k((e==null?void 0:e.qualification)||"")}" /></label>
      <label class="careers-field-full">Job Location<input name="jobLocation" required value="${k((e==null?void 0:e.jobLocation)||"")}" /></label>
      <label class="careers-field-full">Application Note<input value="${ce}" readonly aria-readonly="true" /></label>
    </div>
    <div class="careers-form-footer"><p class="careers-form-status" data-admin-job-status tabindex="-1" aria-live="polite"></p><button class="button" type="submit">${a?"Save changes":"Create job"}</button></div>
  </form>`}function ua(e=[]){return e.length?`<div class="careers-application-list">${e.map(a=>{const t=ue(a.emailStatus),i=t==="sending"&&a.emailLockedAt&&Date.now()-new Date(a.emailLockedAt).getTime()>10*60*1e3,o=t==="failed"||t==="pending"||t==="uncertain"||i?`<button class="careers-text-button" type="button" data-admin-retry-email="${k(a.id)}">${t==="uncertain"||i?"Review / retry email":"Retry email"}</button>`:"";return`<article class="careers-application-row"><div><span class="careers-application-ref">${b(a.reference)} · ${b(a.jobRole)}</span><h3>${b(a.fullName)}</h3><p>${b(a.email)} · ${b(a.contactNumber)} · ${b(a.currentLocation)}</p><small>Submitted ${Se(a.createdAt)} · ${b(a.cvFilename)}${a.cvSize?` · ${b(a.cvSize)} bytes`:""}</small></div><div class="careers-application-actions"><span class="${je(t)}">${me(t)}</span><a class="careers-text-button" href="/api/admin/applications/${encodeURIComponent(a.id)}/cv" target="_blank" rel="noreferrer">Download CV</a>${o}<small>${a.emailSentAt?`Email update ${Se(a.emailSentAt)}`:"No email timestamp"}</small></div></article>`}).join("")}</div>`:'<div class="careers-empty-state careers-empty-state--compact"><strong>No applications found.</strong><span>Applications for the selected role will appear here.</span></div>'}function ma(e,a,t,i){const o=e.filter(R);return`<div class="careers-admin-top"><div><span class="careers-eyebrow">GIMS / Staff Careers</span><h1>Careers management</h1><p>Signed in as ${b((i==null?void 0:i.name)||(i==null?void 0:i.email)||"authorized staff")}.</p></div><div class="careers-admin-top-actions"><a class="button careers-button-outline" href="#/admin">Legacy content workspace</a><a class="button careers-button-outline" href="#/careers">Public Careers</a><button class="button careers-button-danger" type="button" data-admin-logout>Log out</button></div></div>
  ${t?"":'<div class="careers-unavailable careers-unavailable--admin" role="alert"><strong>HR email service is not ready.</strong><span>New applications are disabled until the mail provider is available. Existing records remain visible.</span></div>'}
  <div class="careers-admin-stats"><div><span>Active roles</span><strong>${o.length}</strong></div><div><span>Total roles</span><strong>${e.length}</strong></div><div><span>Applications shown</span><strong>${a.length}</strong></div><div><span>HR mail</span><strong>${t?"Ready":"Unavailable"}</strong></div></div>
  <div class="careers-admin-grid"><section class="careers-admin-panel">${De()}<div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Published and archived</span><h2>Job opportunities</h2></div><span class="careers-count-badge">${e.length}</span></div><div class="careers-admin-job-list" data-admin-job-list>${e.length?e.map(r=>Te(r,"admin")).join(""):'<div class="careers-empty-state"><strong>No jobs have been created.</strong><span>Add the first role above when HR is ready.</span></div>'}</div></section>
  <section class="careers-admin-panel careers-admin-applications-panel"><div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Inbox</span><h2>Applications</h2></div><select class="careers-filter" data-admin-application-filter aria-label="Filter applications by job"><option value="">All roles</option>${e.map(r=>`<option value="${k(r.id)}">${b(r.jobRole)}${r.deletedAt?" (Archived)":""}</option>`).join("")}</select></div><div data-admin-applications>${ua(a)}</div></section></div>`}async function _(e,a,t,i,o=""){const r=o?`?jobId=${encodeURIComponent(o)}`:"",[n,s]=await Promise.all([q("/api/admin/jobs"),q(`/api/admin/applications${r}`)]);if(!O(e,a,"admin"))return;const l=Array.isArray(n==null?void 0:n.jobs)?n.jobs:[],u=Array.isArray(s==null?void 0:s.applications)?s.applications:[];e._adminState={jobs:l,applications:u,csrfToken:t,user:i,mailReady:(s==null?void 0:s.mailReady)!==!1};const c=e.querySelector("[data-admin-careers-content]");c&&(c.hidden=!1,c.innerHTML=ma(l,u,(s==null?void 0:s.mailReady)!==!1,i))}function $e(e,a=null){const t=e.querySelector("[data-admin-job-form]");t&&(t.outerHTML=De(a))}async function ha(e,a){const t=e._adminState;if(!(t!=null&&t.csrfToken))return;const i=Object.fromEntries(new FormData(a).entries()),o={jobRole:String(i.jobRole||"").trim(),department:String(i.department||"").trim(),yearsOfExperience:String(i.yearsOfExperience||"").trim(),qualification:String(i.qualification||"").trim(),jobLocation:String(i.jobLocation||"").trim()},r=a.querySelector("[data-admin-job-status]"),n=a.querySelector('button[type="submit"]');if(Object.values(o).some(l=>!l)){r&&(r.textContent="Complete every job field before saving.");return}n.disabled=!0,r&&(r.textContent="Saving job…");const s=a.dataset.editingId;try{await q(s?`/api/admin/jobs/${encodeURIComponent(s)}`:"/api/admin/jobs",{method:s?"PUT":"POST",headers:J(t.csrfToken),body:de(o)}),await _(e,z,t.csrfToken,t.user)}catch(l){r&&(r.textContent=`Could not save job: ${l.message}`),n.disabled=!1}}async function fa(e,a){var o;const t=e._adminState,i=(o=t==null?void 0:t.jobs)==null?void 0:o.find(r=>String(r.id)===String(a));if(!(!i||!window.confirm(`Delete “${i.jobRole||"this job"}” from current openings? Application history will be preserved.`)))try{await q(`/api/admin/jobs/${encodeURIComponent(a)}`,{method:"DELETE",headers:J(t.csrfToken)}),await _(e,z,t.csrfToken,t.user)}catch(r){const n=e.querySelector("[data-admin-job-list]");n&&n.insertAdjacentHTML("afterbegin",`<div class="careers-inline-error" role="alert">Could not delete this job: ${b(r.message)}</div>`)}}async function ga(e,a,t){const i=e._adminState,o=i.applications.find(n=>String(n.id)===String(a)),r=(o==null?void 0:o.emailStatus)==="uncertain"||(o==null?void 0:o.emailStatus)==="sending";if(!(r&&!window.confirm("The earlier email may have reached HR. Confirm you have checked hr@gimshealth.org and it was NOT received before retrying. This prevents duplicate notifications."))){t.disabled=!0,t.textContent="Retrying…";try{const n=await q(`/api/admin/applications/${encodeURIComponent(a)}/retry-email`,{method:"POST",headers:J(i.csrfToken),body:de({confirmUncertain:r})}),s=i.applications.find(c=>String(c.id)===String(a));s&&(s.emailStatus=n==null?void 0:n.emailStatus);const l=t.closest(".careers-application-row"),u=l==null?void 0:l.querySelector(".careers-mail-status");u&&(u.className=je(n==null?void 0:n.emailStatus),u.textContent=me(n==null?void 0:n.emailStatus)),t.textContent=(n==null?void 0:n.emailStatus)==="sent"?"Email sent":"Retry email",t.disabled=(n==null?void 0:n.emailStatus)==="sent"}catch(n){t.textContent=`Retry failed: ${n.message}`,t.disabled=!1}}}async function ba(e){const a=e._adminState,t=e.querySelector("[data-admin-logout]");t&&(t.disabled=!0);try{await q("/api/auth/logout",{method:"POST",headers:J(a==null?void 0:a.csrfToken)}),window.location.assign("/#/admin/careers")}catch(i){t&&(t.disabled=!1,t.textContent=`Log out failed: ${i.message}`)}}function va(e=document){var n;const a=pe(e,"[data-admin-careers-root]");if(!a)return;const t=++z;(n=a._adminAbortController)==null||n.abort();const i=new AbortController;a._adminAbortController=i;const o=a.querySelector("[data-admin-loading]"),r=async()=>{try{const s=await K();if(!O(a,t,"admin"))return;if(!(s!=null&&s.authenticated)){a.innerHTML=`<section class="careers-admin-shell"><div class="container">${ee("logged-out")}</div></section>`,ae(a);return}if(!s.authorized){a.innerHTML=`<section class="careers-admin-shell"><div class="container">${ee("unauthorized",s.user)}</div></section>`,ae(a);return}const l=a.querySelector("[data-admin-careers-content]");o&&o.remove(),l&&(l.hidden=!1),await _(a,t,s.csrfToken,s.user)}catch(s){if(s.name==="AbortError"||!O(a,t,"admin"))return;a.innerHTML=`<section class="careers-admin-shell"><div class="container careers-inline-error" role="alert"><strong>Secure Careers access could not be checked.</strong><span>${b(s.message)}</span><button class="button button-small" data-admin-reload>Reload page</button></div></section>`}};a.addEventListener("click",async s=>{var m,g,v,y,x;if(s.target.closest("[data-admin-reload]"))return window.location.reload();const l=s.target.closest("[data-admin-edit]");if(l){const f=(g=(m=a._adminState)==null?void 0:m.jobs)==null?void 0:g.find(w=>String(w.id)===String(l.dataset.adminEdit));f&&($e(a,f),(v=a.querySelector("[data-admin-job-form]"))==null||v.scrollIntoView({behavior:"smooth",block:"center"}));return}if(s.target.closest("[data-admin-cancel-edit]")){$e(a);return}const c=s.target.closest("[data-admin-delete]");if(c){await fa(a,c.dataset.adminDelete);return}const d=s.target.closest("[data-admin-retry-email]");if(d){await ga(a,d.dataset.adminRetryEmail,d);return}s.target.closest("[data-admin-logout]")&&await ba(a);const h=s.target.closest("[data-share-job]");if(h){const f=(x=(y=a._adminState)==null?void 0:y.jobs)==null?void 0:x.find(w=>{var $;return String(w.id)===String(($=h.closest("[data-job-id]"))==null?void 0:$.dataset.jobId)});if(f)try{Ae(f)}catch(w){const $=a.querySelector("[data-admin-job-list]");$&&$.insertAdjacentHTML("afterbegin",`<div class="careers-inline-error" role="alert">Poster sharing is unavailable: ${b(w.message)}</div>`)}}}),a.addEventListener("submit",async s=>{const l=s.target.closest("[data-admin-job-form]");l&&(s.preventDefault(),await ha(a,l))}),a.addEventListener("change",async s=>{const l=s.target.closest("[data-admin-application-filter]");if(!(!l||!a._adminState))try{await _(a,t,a._adminState.csrfToken,a._adminState.user,l.value)}catch(u){const c=a.querySelector("[data-admin-applications]");c&&(c.innerHTML=`<div class="careers-inline-error" role="alert">Could not load applications: ${b(u.message)}</div>`)}}),r()}const I=[["General Medicine","Everyday care, chronic condition support, and thoughtful diagnosis.","01"],["Cardiology","Heart health, ECG review, and ongoing cardiovascular care.","02"],["OB-GYN","Respectful maternity and women’s health care across every life stage.","03"],["Pediatrics","Gentle, family-focused care for children and adolescents.","04"],["Physiotherapy","Practical recovery plans that help you move with confidence.","05"],["Surgery","Modern surgical planning, theatre care, and recovery support.","06"],["Oncology","Compassionate cancer care, treatment guidance, and ongoing support.","07"],["Radiology","Diagnostic imaging that helps clinicians see the next step clearly.","08"],["Internist","Whole-person adult medical care for complex and ongoing conditions.","09"],["Orthopedic","Focused care for bones, joints, muscles, and everyday movement.","10"]],Oe="info@gimshealth.org",te="admin@gimshealth.org",ya=Object.freeze(["24/7 Walk-In & Emergency Inquiry","General Consultation","Diagnostics & Lab","International Insurance / Billing","Corporate Health Services","Other"]),M={phone:"+231 880 148 888",whatsapp:"+231 770 333 111",email:"info@gimshealth.org",address:"Sophie Community, Beachside, Congo Town, Monrovia, Liberia"},U=`${M.phone} · ${M.whatsapp}`,N={facebook:"https://www.facebook.com/p/GIMS-Hospital-100082754211650/",instagram:"https://www.instagram.com/gimshospitalliberia/",whatsapp:"https://wa.me/231770333111"},he=[["Operation Theatre","Modern sterile surgical suites, anesthesia workstations, and continuous vital monitoring.","OT"],["ICU Beds","24/7 critical care monitoring and a team prepared for complex patient needs.","ICU"],["Private Rooms","Comfortable, calm en-suite rooms for focused recovery and family reassurance.","PR"],["General Wards","Clean, spacious, well-ventilated wards designed around patient dignity.","GW"],["Emergency & Trauma","Immediate stabilization and urgent care, day or night.","ER"],["In-house Pharmacy","Reliable access to essential medicines, open 24/7.","RX"],["Ambulance & Triage Bay","A clear handoff from first response to the right care team.","AM"],["Wellness Suite","Preventive screening that makes staying well more actionable.","WS"],["Insurance Lounge","Direct-billing support and medical coordination for partners.","IN"]],wa=[...he.slice(0,6),["Medical Insurance Desk","Support with insurance enquiries, direct billing, and care coordination.","IN"]],W=["Biochemistry","Hematology","Immunology","Microbiology","Virology","Blood Banking","Pathology","Rapid tests","Preventive health panels"],Re=["Ultrasound","Echocardiogram","Doppler Test"],ie=()=>(window.location.hash.replace(/^#/,"")||"/").split("?")[0].replace(/\/+$/,"")||"/",p=e=>({arrow:"↗",phone:"⌕",whatsapp:"◌",clock:"◷",shield:"✦",pulse:"∿",menu:"☰",close:"×",check:"✓"})[e]||"•",Pe=()=>'<a class="brand" href="#/" aria-label="GIMS Hospital home"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="GIMS Hospital" /></a>',Sa=(e=M.phone)=>`<a href="tel:+231880148888">${e}</a>`,xa=(e="WhatsApp")=>`<a href="https://wa.me/231770333111" target="_blank" rel="noreferrer">${e}</a>`,Ne=(e,a="")=>`<span class="pill ${a}">${e}</span>`,ke={"General Medicine":'<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6M18.1 16.8v4.2M16 18.9h4.2"/>',Cardiology:'<path class="icon-fill" d="M12 20.8S4.1 16 4.1 9.7A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.9 1.9c0 6.3-7.9 11.1-7.9 11.1Z"/><path class="icon-line ecg-path" d="M3 12h3.2l1.5-3.1 2.1 6.2 2.1-4.2 1.3 2.1H21"/>',"OB-GYN":'<path class="icon-fill" d="M12 4.1a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4ZM8.2 14.5a3.8 3.8 0 0 1 7.6 0v5.4H8.2v-5.4Z"/><path class="icon-line" d="M12 10.5v4.4M9.4 17.5h5.2M17.2 13.8h2.3M18.4 12.7v2.2"/>',Pediatrics:'<path class="icon-fill" d="M12 4.1a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6.2 20.4a5.8 5.8 0 0 1 11.6 0H6.2Z"/><path class="icon-line" d="M9.5 8.7h.1M14.4 8.7h.1M9.4 10.2c1.6 1.1 3.6 1.1 5.2 0M5 6.2l1.7 1.2M19 6.2l-1.7 1.2"/>',Physiotherapy:'<path class="icon-fill" d="M15.1 4.6a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0ZM8.2 10.2l4.3 1.8 3.8-2.3 1.2 2-4.1 3.1-2.2-.8-1.4 6.2H7.3l2-7.3-3.2-1.4 1-2.1 1.1.5Z"/><path class="icon-line" d="M15.3 15.4 20 19.8M13.1 14l-3.8 4.4M17.4 7.1l2.7-2.2"/>',Surgery:'<path class="icon-fill" d="m5.1 18.2 8.5-8.5 2.1 2.1-8.5 8.5H5.1v-2.1ZM14.8 8.5l1.7-1.7 2.8 2.8-1.7 1.7-2.8-2.8Z"/><path class="icon-line" d="M16.8 4.4v4.1M14.8 6.4h4M4 12.7h4M6 10.7v4"/>',Oncology:'<path class="icon-line" d="M8.1 4.2c4.2 1.5 3.6 4.3 0 5.8s-4.2 4.3 0 5.8 4.2 4.3 0 5.8M15.9 4.2c-4.2 1.5-3.6 4.3 0 5.8s4.2 4.3 0 5.8-4.2 4.3 0 5.8M8.3 6.2h7.4M7.1 9.1h9.8M7.1 14.9h9.8M8.3 17.8h7.4"/><path class="icon-fill ribbon-fill" d="m5.1 5.1 3.4 2.7-1.2 4.1-2.2-1.7-2.2 1.7-1.2-4.1 3.4-2.7Z"/> ',Radiology:'<path class="icon-fill" d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3.2a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Z"/><path class="icon-line" d="M12 6.7v10.6M6.7 12h10.6"/>',Internist:'<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6"/>',Orthopedic:'<path class="icon-fill" d="M8.2 5.2a2.7 2.7 0 1 0-3.8 3.8l7.6 7.6a2.7 2.7 0 1 0 3.8-3.8L8.2 5.2Z"/><path class="icon-line" d="m14.1 5.1 2.2-2.2M17.4 7.3l2.2-2.2M5.9 16.7l-2.2 2.2M9.2 18.9 7 21.1"/>'},$a=e=>`<svg class="department-icon-svg" viewBox="0 0 24 24" role="img" aria-label="${e} icon" focusable="false">${ke[e]||ke["General Medicine"]}</svg>`,ka=([e,a,t])=>`<article class="department-detail department-card"><a href="#/enquiry/doctor?department=${encodeURIComponent(e)}"><div class="department-accent"></div><div class="department-card-top"><span class="department-number">${t}</span><span class="department-watermark" aria-hidden="true"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="" /></span></div><div class="department-icon-badge">${$a(e)}</div><div class="department-card-content"><h2>${e}</h2><p>${a}</p><span class="department-card-link">Learn more <span class="department-arrow" aria-hidden="true">→</span></span></div></a></article>`;function oe(){const e=ie();return`<div class="topline"><div class="container topline-inner"><span><span class="live-dot"></span> Open 24/7, 365 days</span><span class="topline-note">Trusted care in Monrovia, Liberia</span><span class="topline-contact">Emergency: ${U}</span></div></div>
  <header class="site-header"><div class="container nav-wrap">${Pe()}<nav class="main-nav" aria-label="Primary navigation">${[["/","Home"],["/about","About Us"],["/departments","Departments"],["/diagnostics","Diagnostics"],["/insurance","Insurance Desk"],["/facility","Facility"],["/news","News"],["/careers","Careers"],["/contact","Contact"]].map(([a,t])=>`<a class="${e===a?"active":""}" href="#${a}">${t}</a>`).join("")}</nav><div class="nav-actions"><a class="icon-link" href="tel:+231880148888" title="Call GIMS">${p("phone")}</a><a class="icon-link" href="https://wa.me/231770333111" target="_blank" rel="noreferrer" title="WhatsApp GIMS">${p("whatsapp")}</a><a class="button button-small" href="#/enquiry/doctor">Send an enquiry ${p("arrow")}</a></div><button class="mobile-menu" aria-label="Open menu">${p("menu")}</button></div></header>`}function re(){return`<footer class="site-footer"><div class="container footer-grid"><div><div class="footer-brand">${Pe()}<p>Compassionate care. Close to home.</p></div><p class="muted">Gomez Institute of Medical Sciences is building a more accessible standard of care for Monrovia and Liberia.</p></div><div><div class="footer-label">Explore</div><a href="#/about">About GIMS</a><a href="#/departments">Our departments</a><a href="#/diagnostics">Advanced diagnostics</a><a href="#/insurance">Insurance Desk</a><a href="#/facility">Our facility</a></div><div><div class="footer-label">Patient desk</div><a href="#/enquiry/doctor">Doctor enquiry</a><a href="#/enquiry/labs">Labs enquiry</a><a href="#/enquiry/scan">Scan enquiry</a><a href="#/contact">Contact us</a></div><div><div class="footer-label">Reach us</div><p>${M.address}</p><p>${Sa()}<br/>${xa(M.whatsapp)}<br/><a href="mailto:${M.email}">${M.email}</a></p><p class="muted">Open 24/7, 365 days</p><div class="footer-social-block"><div class="footer-label">Follow GIMS</div><div class="footer-social-links"><a href="${N.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${N.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${N.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a></div></div></div></div><div class="container footer-bottom"><span>© 2026 GIMS Hospital. Built for better access to care.</span><a href="#/admin">Staff workspace ↗</a></div></footer><div class="floating-actions"><a class="float-button whatsapp" href="${N.whatsapp}" target="_blank" rel="noreferrer"><span>${p("whatsapp")}</span><small>WhatsApp</small></a><a class="float-button call" href="tel:+231880148888"><span>${p("phone")}</span><small>24/7 Call</small></a></div>`}function j(e,a,t,i=""){return`<section class="page-intro"><div class="container intro-grid"><div><div class="eyebrow">${e}</div><h1>${a}</h1><p class="lede">${t}</p>${i}</div><div class="intro-aside">${Ne("GIMS / MONROVIA","blue")}<div class="aside-line"></div><span>Modern healthcare, close to home.</span></div></div></section>`}function V(e,a,t,i=""){return`<div class="section-head"><div><div class="eyebrow">${e}</div><h2>${a}</h2></div><div class="section-head-copy"><p>${t}</p>${i}</div></div>`}function A(e="#/enquiry/doctor",a="Send an enquiry"){return`<div class="cta-row"><a class="button" href="${e}">${a} ${p("arrow")}</a><a class="text-link" href="#/contact">Talk to the patient desk ${p("arrow")}</a></div>`}const ne={doctor:{kicker:"01 / Doctor enquiry",title:`Care across ${I.length} departments.`,copy:"From everyday medicine and heart health to women’s health, children’s care, rehabilitation, oncology, and surgery. Choose your department in the enquiry form, or ask our patient desk to guide you.",tags:I.map(([e])=>e),catalogueLabel:"Explore all departments",catalogueRoute:"#/departments",action:"Send a doctor enquiry",route:"#/enquiry/doctor"},labs:{kicker:"02 / Laboratory enquiry",title:`${W.length} laboratory service categories.`,copy:"From routine blood tests to specialist testing and preventive screening. Explore the categories below and tell us which test you need. All testing is at GIMS Hospital; home sample collection is not available.",tags:[...W],catalogueLabel:"Explore laboratory services",catalogueRoute:"#/diagnostics",action:"Send a labs enquiry",route:"#/enquiry/labs"},scan:{kicker:"03 / Scan enquiry",title:"Plan your imaging visit.",copy:"Choose your scan and preferred visit window. Our team will follow up with availability and preparation guidance.",tags:["Ultrasound","Echocardiogram","Doppler"],action:"Send a scan enquiry",route:"#/enquiry/scan"}};function Fe(e){const a=ne[e]||ne.doctor,t=a.catalogueRoute?`<a class="choice-catalogue-link" href="${a.catalogueRoute}">${a.catalogueLabel} ${p("arrow")}</a>`:"";return`<span class="choice-kicker">${a.kicker}</span><h3>${a.title}</h3><p>${a.copy}</p><div class="choice-tags">${a.tags.map(i=>`<span>${i}</span>`).join("")}</div>${t}<a class="button button-light choice-action" href="${a.route}">${a.action} ${p("arrow")}</a>`}const F={small:"/manus-storage/public/gims-hospital-exterior-640_b8b72eb1.webp",medium:"/manus-storage/public/gims-hospital-exterior-1024_629d210b.webp",large:"/manus-storage/public/gims-hospital-exterior-1680_f582e3e0.webp"};function qe(){return`<main class="home-page">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="pulse-mini">${p("pulse")}</span> Modern healthcare in Monrovia</div>
          <h1 class="hero-tagline">Compassionate care. <em>Close to home.</em></h1>
          <p class="hero-lede">GIMS Hospital brings trusted doctors, advanced diagnostics, and 24/7 support together in Congo Town.</p>
          <div class="cta-row hero-actions">
            <a class="button" href="#/enquiry/doctor">Appointment enquiry ${p("arrow")}</a>
            <a class="button button-outline" href="tel:+231880148888">Call the patient desk ${p("phone")}</a>
          </div>
          <a class="hero-whatsapp text-link" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">Prefer to message? WhatsApp GIMS ${p("arrow")}</a>
        </div>
        <figure class="hospital-photo" aria-labelledby="hospital-photo-caption">
          <div class="hospital-photo-topline"><span class="eyebrow">GIMS Hospital / Monrovia</span><span class="photo-open"><span class="photo-live-dot" aria-hidden="true"></span>Open 24/7</span></div>
          <div class="hospital-photo-frame">
            <picture><img src="${F.large}" srcset="${F.small} 640w, ${F.medium} 1024w, ${F.large} 1680w" sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1280px) 52vw, 640px" alt="GIMS Hospital's blue exterior in Monrovia, showing the hospital sign and main entrance" width="1680" height="944" loading="eager" decoding="async" fetchpriority="high" /></picture>
          </div>
          <figcaption id="hospital-photo-caption"><div><strong>Your hospital. Close to home.</strong><span>Sophie Community · Beachside · Congo Town</span></div><a href="#/contact">Find GIMS ${p("arrow")}</a></figcaption>
        </figure>
      </div>
      <div class="container hero-lower-row">
        <div class="hero-quick-links" aria-label="Quick patient actions">
          <a class="hero-quick-link" href="#/enquiry/doctor"><span>01</span><strong>Plan a visit</strong><small>Doctor appointment enquiry</small></a>
          <a class="hero-quick-link" href="#/diagnostics"><span>02</span><strong>Find a service</strong><small>Explore diagnostics</small></a>
          <a class="hero-quick-link" href="#/contact"><span>03</span><strong>Find GIMS</strong><small>Congo Town, Monrovia</small></a>
        </div>
        <div class="hero-footnote"><span>${p("shield")}</span><span>Patient-first care, every hour of every day.</span></div>
      </div>
    </section>
    <section class="section home-care-section" aria-labelledby="home-care-title">
      <div class="container">
        <aside class="hero-panel care-selector" aria-label="Choose a care service">
          <div class="care-selector-heading">
            <div class="hero-panel-top"><span class="eyebrow">Your care, coordinated</span>${Ne("24/7 EMERGENCY","coral")}</div>
            <div class="selector-brand"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="GIMS Hospital" width="1536" height="648" /></div>
            <h2 id="home-care-title">How can we help you today?</h2>
            <p class="selector-intro">Choose your service. We’ll help with the next step.</p>
          </div>
          <div class="care-selector-interaction">
            <div class="service-tabs" role="group" aria-label="Choose an enquiry type">
              <button class="service-tab" type="button" data-care-type="doctor" aria-pressed="true" aria-controls="care-choice">Doctor</button>
              <button class="service-tab" type="button" data-care-type="labs" aria-pressed="false" aria-controls="care-choice">Laboratory</button>
              <button class="service-tab" type="button" data-care-type="scan" aria-pressed="false" aria-controls="care-choice">Scans</button>
            </div>
            <div id="care-choice" class="care-choice" aria-live="polite" aria-atomic="true">${Fe("doctor")}</div>
            <div class="hero-panel-bottom"><div><strong>${U}</strong><span>24/7 emergency & patient desk</span></div><a href="tel:+231880148888" class="circle-arrow" aria-label="Call GIMS emergency contacts">${p("arrow")}</a></div>
          </div>
        </aside>
      </div>
    </section>
    <section class="trust-strip"><div class="container trust-items">${[["24/7","Emergency access"],[String(he.length),"Facility services"],[String(I.length),"Focused departments"],["Monrovia","Congo Town, Liberia"]].map(([e,a])=>`<div class="trust-item"><strong>${e}</strong><span>${a}</span></div>`).join("")}</div></section>
    <section class="section journey-section">
      <div class="container">
        <div class="journey-block">
          <div class="journey-intro"><div class="eyebrow">Your care journey</div><h2>Three clear steps to your next visit.</h2></div>
          <div class="journey-steps">
            <div class="journey-step"><span class="journey-step-number">01</span><div><strong>Choose a service</strong><span>Tell us whether you need a doctor, lab, or scan enquiry.</span></div></div>
            <div class="journey-step"><span class="journey-step-number">02</span><div><strong>Share the basics</strong><span>Give our team the details needed to understand your request.</span></div></div>
            <div class="journey-step"><span class="journey-step-number">03</span><div><strong>Hear from GIMS</strong><span>Our patient desk follows up by phone, email, or WhatsApp.</span></div></div>
          </div>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="container">
        ${V("Why GIMS","Care that feels easier to navigate.","A connected hospital experience, shaped around clarity, access, and the person in front of us.")}
        <div class="value-grid home-value-grid">
          ${[["01","Patient-first care","Clear information and a welcoming team before, during, and after your visit."],["02","24/7 accessibility","A responsive hospital team when care cannot wait."],["03","Advanced diagnostics","Laboratory and imaging services that help care move forward."],["04","Compassionate team","Thoughtful clinical practice with dignity at every step."]].map(([e,a,t])=>`<div class="value-card"><span>${e}</span><h3>${a}</h3><p>${t}</p></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        ${V("Our departments","Specialist care, with a human rhythm.","Explore focused departments and take the next step with the right team.",'<a class="text-link" href="#/departments">See all departments '+p("arrow")+"</a>")}
        <div class="department-grid home-departments">${I.map(([e,a,t])=>`<a class="department-card" href="#/enquiry/doctor?department=${encodeURIComponent(e)}"><span>${t}</span><strong>${e}</strong><p>${a}</p><span class="card-link">Doctor enquiry ${p("arrow")}</span></a>`).join("")}<a class="department-card" href="#/diagnostics"><span>LAB / SCAN</span><strong>Diagnostics</strong><p>Hospital-based laboratory testing and imaging for your next step in care.</p><span class="card-link">Explore diagnostics ${p("arrow")}</span></a></div>
      </div>
    </section>
    <section class="section soft"><div class="container split-section"><div>${V("Care coordinates","More capability. Less distance.","From emergency stabilization to preventive screening, GIMS is designed to make the care journey feel more connected.")}${A("#/facility","Explore our facility")}</div><div class="coordinates-card"><div class="coordinate-header"><span class="eyebrow">At a glance</span><span class="status-chip"><span class="live-dot"></span> Ready</span></div><div class="coordinate-list">${wa.map(([e,a,t])=>`<div class="coordinate-row"><span class="code">${t}</span><div><strong>${e}</strong><span>${a}</span></div>${p("arrow")}</div>`).join("")}</div></div></div></section>
    <section class="section diagnostics-band"><div class="container diagnostics-grid"><div><div class="eyebrow">Advanced diagnostics</div><h2>Answers that help care move forward.</h2><p>On-site laboratory and imaging services designed to support a clearer clinical picture.</p>${A("#/diagnostics","Explore diagnostics")}</div><div class="diag-list"><div><span>01 / Laboratory</span><strong>Biochemistry · Hematology · Pathology</strong></div><div><span>02 / Imaging</span><strong>Ultrasound · Echo · Doppler</strong></div></div></div></section>
    <section class="section"><div class="container split-section insurance-section"><div><div class="eyebrow">Insurance & corporate desk</div><h2>Care coordination that respects your cover.</h2><p>Our team supports direct billing and medical coordination for local and international partners.</p><a class="text-link" href="#/insurance">Talk to our insurance desk ${p("arrow")}</a></div><div class="insurance-list">${X.map(e=>`<span>${e}</span>`).join("")}</div></div></section>
    <section class="section soft faq-section">
      <div class="container faq-layout">
        <div class="faq-intro"><div class="eyebrow">Before you visit</div><h2>A little clarity goes a long way.</h2><p>Helpful answers for planning your first visit.</p><a class="text-link" href="#/contact">Ask the patient desk ${p("arrow")}</a></div>
        <div class="faq-list">
          <details class="faq-item"><summary>Is an enquiry a confirmed appointment?<span class="faq-plus" aria-hidden="true">+</span></summary><p>No. An enquiry shares your preferred service, date, and time with GIMS. Our team follows up to coordinate your visit; your appointment is not confirmed by submitting the form.</p></details>
          <details class="faq-item"><summary>Where are lab tests conducted?<span class="faq-plus" aria-hidden="true">+</span></summary><p>All laboratory tests are conducted at GIMS Hospital in Sophie Community, Beachside, Congo Town. Home sample collection is not available.</p></details>
          <details class="faq-item"><summary>How do I contact GIMS for urgent care?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Use either emergency contact number: <a href="tel:+231880148888">+231 880 148 888</a> or <a href="tel:+231770333111">+231 770 333 111</a>. Do not wait for an online enquiry response for urgent care.</p></details>
          <details class="faq-item"><summary>Can you help with insurance?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Contact our insurance and corporate desk before your visit to discuss your cover and direct-billing coordination. Benefits and eligibility should be confirmed with your insurer.</p></details>
        </div>
      </div>
    </section>
    <section class="location-banner"><div class="container location-inner"><div><div class="eyebrow">Find your way to care</div><h2>Sophie Community, Beachside, Congo Town.</h2><p>${M.address}</p></div><div class="location-actions"><a class="button button-light" href="tel:+231880148888">Call ${p("arrow")}</a><a class="button button-ghost-light" href="https://wa.me/231770333111" target="_blank" rel="noreferrer">WhatsApp ${p("arrow")}</a><a class="button button-ghost-light" href="https://maps.google.com/?q=Sophie+Community+Beachside+Congo+Town+Monrovia+Liberia" target="_blank" rel="noreferrer">Directions ${p("arrow")}</a></div></div></section>
    <nav class="mobile-care-bar" aria-label="Quick patient contact"><a class="mobile-enquiry" href="#/enquiry/doctor"><span aria-hidden="true">${p("arrow")}</span>Enquire</a><a class="mobile-call" href="tel:+231880148888"><span aria-hidden="true">${p("phone")}</span>Call</a><a class="mobile-whatsapp" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${p("whatsapp")}</span>WhatsApp</a></nav>
  </main>`}function qa(){return`<main class="about-page">
    ${j("About GIMS Hospital",'<span class="about-title-welcome">Welcome to </span><span class="about-title-hospital">GIMS Hospital</span><span class="about-title-promise"><span class="about-title-separator" aria-hidden="true"> - </span>Your Health, <em>Our Priority</em></span>',"At GIMS Hospital, we believe that exceptional healthcare is a fundamental right for everyone.",A("#/contact","Contact GIMS Hospital"))}
    <section class="section">
      <div class="container about-intro">
        <div>
          <div class="eyebrow">Established in 2022</div>
          <p class="large-copy">Established in 2022, our private hospital is dedicated to providing world-class medical services tailored to meet the diverse needs of our community.</p>
          <p>Managed by a team of highly skilled expatriate doctors, we pride ourselves on delivering compassionate care backed by advanced medical technology and state-of-the-art facilities.</p>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="container about-intro">
        <div>
          <div class="eyebrow">What guides us</div>
          <h2>Our Vision and Mission</h2>
          <p>Our vision is to be a beacon of hope and healing in the healthcare landscape. We strive to create an environment where patients feel valued, respected, and cared for. Our mission is simple: to provide comprehensive healthcare solutions that enhance the quality of life for our patients while ensuring their comfort and safety at every step of their journey with us.</p>
        </div>
      </div>
    </section>
    <section class="section about-leadership-section" aria-labelledby="about-leadership-title">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">The people behind GIMS</div><h2 id="about-leadership-title">Our leadership</h2></div></div>
        <div class="about-people">
          <figure class="about-person" aria-labelledby="about-anuroop-name">
            <div class="about-photo-space" data-portrait-for="anuroop"><img src="/manus-storage/public/gims-anuroop-portrait-480_ceb5c85d.webp" srcset="/manus-storage/public/gims-anuroop-portrait-240_b324a4e3.webp 240w, /manus-storage/public/gims-anuroop-portrait-480_ceb5c85d.webp 480w" sizes="(max-width: 560px) 180px, 220px" width="480" height="648" alt="Anuroop Hector Gomez, Founder and President of GIMS Hospital" loading="lazy" decoding="async" /></div>
            <figcaption>
              <h3 id="about-anuroop-name">Anuroop Hector Gomez</h3>
              <span class="about-person-role">Founder / President</span>
              <p class="about-person-profile">Anuroop Hector Gomez is the Founder and President of GIMS Hospital. He has spent more than 16 years in Liberia and is committed to helping shape the country’s healthcare sector.</p>
              <p class="about-person-profile">His vision for GIMS is to improve access to quality medical treatment and put patient wellbeing at the centre of care. His focus is on supporting experienced medical professionals and modern facilities that help deliver compassionate, patient-centred treatment.</p>
            </figcaption>
          </figure>
          <figure class="about-person" aria-labelledby="about-brenda-name">
            <div class="about-photo-space" data-portrait-for="brenda"><img src="/manus-storage/public/gims-brenda-portrait-480_bf8e51b5.webp" srcset="/manus-storage/public/gims-brenda-portrait-240_0532e4d6.webp 240w, /manus-storage/public/gims-brenda-portrait-480_bf8e51b5.webp 480w" sizes="(max-width: 560px) 180px, 220px" width="480" height="600" alt="Brenda Anuroop Gomez, Chief Executive Officer of GIMS Hospital" loading="lazy" decoding="async" /></div>
            <figcaption>
              <h3 id="about-brenda-name">Brenda Anuroop Gomez</h3>
              <span class="about-person-role">Chief Executive Officer (CEO)</span>
              <p class="about-person-profile">Brenda Anuroop Gomez serves as Chief Executive Officer of GIMS Hospital, providing executive leadership for the organisation.</p>
              <p class="about-person-profile">Her role supports the hospital’s commitment to quality medical services and a positive patient experience. She focuses on supporting the GIMS team and keeping patient needs central to how the hospital’s services are organised and delivered.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container about-intro">
        <div>
          <div class="eyebrow">Designed around you</div>
          <h2>State-of-the-Art Facilities</h2>
          <p>From the moment you step into GIMS Hospital, you will notice our commitment to excellence reflected in our state-of-the-art facilities. Designed with patient comfort in mind, our hospital features modern examination rooms, advanced diagnostic equipment, and comfortable waiting areas that create a welcoming atmosphere for all visitors.</p>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="container team-band">
        <div>
          <div class="eyebrow">Compassion meets excellence</div>
          <h2>Why Choose GIMS Hospital?</h2>
          <p>Choosing GIMS Hospital means choosing quality care delivered by professionals who genuinely care about your health. Our expatriate doctors bring diverse expertise from around the globe, ensuring that you receive the best possible treatment based on international standards.</p>
          <p>We invite you to experience the difference at GIMS Hospital—where your health is not just our job; it’s our passion. Whether you’re seeking routine care or specialized treatment, we are here for you every step of the way. Contact us today to learn more about our services or schedule an appointment with one of our dedicated healthcare professionals.</p>
          <p class="large-copy">Your journey towards better health begins here at GIMS Hospital—where compassion meets excellence in healthcare!</p>
          <a class="button" href="#/contact">Contact GIMS Hospital ${p("arrow")}</a>
        </div>
      </div>
    </section>
  </main>`}function Ca(){return`<main>${j("Our departments","Focused expertise. One connected team.",`Explore the ${I.length} departments at GIMS Hospital and find the right care team for your next visit.`,A("#/enquiry/doctor","Doctor appointment enquiry"))}<section class="section departments-section"><div class="container"><div class="departments-section-intro"><div><div class="eyebrow">Our departments</div><h2>Care designed around the whole patient.</h2></div><p>From everyday care to specialist treatment, each GIMS department brings clinical focus and a human welcome.</p></div><div class="department-page-grid">${I.map(ka).join("")}</div></div></section></main>`}function Ma(){return`<main>${j("Advanced diagnostics","Clearer answers, closer to home.","Our diagnostic services help doctors and patients make informed next steps, with testing conducted at GIMS Hospital.",A("#/enquiry/labs","Labs appointment enquiry"))}<section class="section"><div class="container diagnostics-detail"><div class="diagnostic-panel blue-panel"><div class="eyebrow">Part A / Laboratory services</div><h2>Laboratory Services</h2><p>From routine screening to specialist support, our laboratory team is here for hospital-based testing and dependable turnaround.</p><div class="tag-cloud">${W.map(e=>`<span>${e}</span>`).join("")}</div><a class="button button-light" href="#/enquiry/labs">Labs appointment enquiry ${p("arrow")}</a></div><div class="diagnostic-panel slate-panel"><div class="eyebrow">Part B / Medical imaging</div><h2>Imaging & scans</h2><p>Plan your visit for ultrasound, echocardiogram, or Doppler testing. Our team will share preparation guidance after your enquiry.</p><div class="scan-list">${Re.map((e,a)=>`<div><span>0${a+1}</span><strong>${e}</strong><small>Hospital visit · preparation shared by team</small></div>`).join("")}</div><a class="button" href="#/enquiry/scan">Scan appointment enquiry ${p("arrow")}</a></div></div></section><section class="section soft"><div class="container callout"><div><div class="eyebrow">Before your visit</div><h2>No home sample collection.</h2><p>All laboratory tests are conducted at GIMS Hospital, Sophie Community, Beachside, Congo Town, Monrovia. Send an enquiry and our team will help you prepare.</p></div><a class="text-link" href="#/contact">Ask the patient desk ${p("arrow")}</a></div></section></main>`}function Ia(){return`<main>${j("Our facility","Space designed for steady care.","A modern hospital environment for urgent moments, planned visits, recovery, and the everyday work of getting well.",A("#/contact","Ask about a facility service"))}<section class="section"><div class="container facility-grid">${he.map(([e,a,t],i)=>`<article class="facility-card ${i<2?"featured":""}"><div class="facility-meta"><span>${t}</span><span>0${i+1}</span></div><h2>${e}</h2><p>${a}</p></article>`).join("")}</div></section></main>`}function Aa(){const e=[["Community health outreach","A closer look at how GIMS is working with communities around Monrovia to make preventive care more practical.","Community"],["Know your numbers","Small, consistent checks can make a meaningful difference. Explore our preventive wellness approach.","Awareness"],["Inside GIMS","A behind-the-scenes look at the people and systems preparing our hospital for the next patient.","Hospital life"]];return`<main>${j("News & updates","Useful news for healthier days.","Hospital updates, community outreach, and practical health awareness from the GIMS team.",A("#/contact","Talk to GIMS"))}<section class="section"><div class="container news-grid">${e.map(([a,t,i],o)=>`<article class="news-card"><div class="news-tag">${i} · 0${o+1}</div><h2>${a}</h2><p>${t}</p><a class="text-link" href="#/contact">Ask us about this ${p("arrow")}</a></article>`).join("")}</div></section></main>`}function Ea(){return na()}function Ha(){const e="https://www.google.com/maps/dir/?api=1&destination=GIMS+Hospital+Sophie+Community+Beachside+Monrovia";return`<main>
    ${j("Contact GIMS Hospital","We’re Here When You Need Us","Reach out to GIMS Hospital for appointments, international insurance inquiries, corporate health services, or 24/7 Walk-In & Emergency Reception in Monrovia.",A("#/contact","Send a message"))}
    <section class="section contact-main-section">
      <div class="container contact-layout contact-layout-new">
        <div class="contact-details">
          <div class="contact-card contact-reception-card">
            <span class="contact-status"><span class="live-dot"></span> Open 24/7</span>
            <div class="eyebrow">Walk-in care</div>
            <h2>24/7 Walk-In & Emergency Reception</h2>
            <p>Our reception team is ready around the clock for walk-in care, outpatient support, diagnostics, and inpatient coordination.</p>
            <div class="contact-detail-list">
              <a class="contact-detail-row" href="tel:+231880148888"><span class="contact-detail-icon">⌕</span><span><small>Emergency contact numbers</small><strong>${U}</strong></span></a>
              <a class="contact-detail-row" href="https://wa.me/231770333111" target="_blank" rel="noreferrer"><span class="contact-detail-icon">◌</span><span><small>Emergency contact numbers</small><strong>${U}</strong></span></a>
              <a class="contact-detail-row" href="mailto:info@gimshealth.org"><span class="contact-detail-icon">@</span><span><small>Email</small><strong>info@gimshealth.org</strong></span></a>
            </div>
          </div>
          <div class="contact-card contact-info-card">
            <div class="contact-info-item"><span class="eyebrow">Operating hours</span><strong>Open 24 Hours, 7 Days a Week</strong><p>Walk-in & Emergency Reception, Outpatient, Diagnostics & Inpatient Care</p></div>
            <div class="contact-info-item"><span class="eyebrow">Find GIMS</span><strong>Sophie Community, Beachside, Congo Town</strong><p>Monrovia 1000, Liberia</p></div>
          </div>
        </div>
        <div class="contact-map-card">
          <div class="contact-map-frame"><iframe title="GIMS Hospital location map" src="https://www.google.com/maps?q=GIMS+Hospital+Sophie+Community+Beachside+Congo+Town+Monrovia&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
          <div class="contact-map-actions"><a class="button" href="${e}" target="_blank" rel="noreferrer">Get Directions in Google Maps ${p("arrow")}</a><a class="button button-outline" href="https://wa.me/?text=Here%20is%20the%20Google%20Maps%20location%20for%20GIMS%20Hospital%20in%20Sophie%20Community%2C%20Beachside%2C%20Monrovia%3A%20https%3A%2F%2Fwww.google.com%2Fmaps%2Fsearch%2F%3Fapi%3D1%26query%3DGIMS%2BHospital%2BSophie%2BCommunity%2BBeachside%2BMonrovia" target="_blank" rel="noreferrer">Share Location via WhatsApp ${p("arrow")}</a></div>
          <div class="landmark-note"><span class="map-pin">+</span><div><strong>Landmark & Access Note</strong><p>Located in Sophie Community along the Beachside road in Congo Town. From Tubman Boulevard, turn toward the beachside at the Sophie junction and follow the signs to GIMS Hospital.</p></div></div>
        </div>
      </div>
    </section>
    <section class="section soft contact-inquiry-section"><div class="container contact-inquiry-wrap">
      <div class="contact-inquiry-intro"><div class="eyebrow">Quick inquiry</div><h2>Tell us how we can help.</h2>
        <p>Your enquiry will be recorded securely and its notification sent to ${Oe}, with ${te} copied.</p>
        <p>For urgent care, call the hospital. Do not wait for an online enquiry response.</p>
      </div>
      <form class="contact-inquiry-form" id="contact-form" enctype="multipart/form-data">
        <label>Full Name<input name="name" required maxlength="160" placeholder="Your full name" /></label>
        <label>Phone / WhatsApp Number<input name="phone" type="tel" required maxlength="60" placeholder="+231 77 033 3111" /></label>
        <label>Department / Inquiry Type<select name="service" required><option value="">Choose an inquiry type</option>${ya.map(i=>`<option>${i}</option>`).join("")}</select></label>
        <label>Message<textarea name="message" maxlength="4000" placeholder="Tell us what you need"></textarea></label>
        <button class="button" type="submit">Send Message ${p("arrow")}</button><div class="form-status" aria-live="polite"></div>
      </form>
    </div></section>
    <nav class="contact-mobile-bar" aria-label="Quick contact actions"><a href="tel:+231770333111"><span>⌕</span>Call 24/7 Desk</a><a href="${e}" target="_blank" rel="noreferrer"><span>↗</span>Google Maps Directions</a></nav>
  </main>`}function Z(e){const a={doctor:{title:"Doctor appointment enquiry",kicker:"Patient desk / Doctor",copy:"Tell us about the care you are looking for. This is an enquiry, not an instant confirmed booking.",field:`<label>Department<select name="service" required><option value="">Choose a department</option>${I.map(([r])=>`<option>${r}</option>`).join("")}</select></label>`,notes:"Enquiry details / symptoms (optional)",cta:"Send doctor enquiry"},labs:{title:"Labs appointment enquiry",kicker:"Patient desk / Laboratory",copy:"Plan your hospital laboratory visit. Attach a prescription or referral document if you have one, and our team will respond accordingly.",field:`<label>Lab service / category<select name="service" required><option value="">Choose a service</option>${W.map(r=>`<option>${r}</option>`).join("")}</select></label>`,notes:"Additional notes (optional)",cta:"Send labs enquiry"},scan:{title:"Scan appointment enquiry",kicker:"Patient desk / Imaging",copy:"Choose your scan type and a preferred visit window. Attach a prescription or referral document if available, and our team will share preparation guidance.",field:`<label>Scan type<select name="service" required><option value="">Choose a scan</option>${Re.map(r=>`<option>${r}</option>`).join("")}</select></label>`,notes:"Referring doctor / clinical notes (optional)",cta:"Send scan enquiry"}}[e],t=e!=="doctor",i=t?'<label>How were you referred?<select name="referralSource" required><option value="">Choose one</option><option>Doctor</option><option>Hospital</option><option>Clinic</option><option>Self-referred</option><option>Other</option></select></label><div class="referral-details full" hidden><label>Referring doctor / contact person<input name="referrerName" placeholder="Name, if applicable" /></label><label>Hospital / clinic name<input name="referrerOrganization" placeholder="Organization, if applicable" /></label></div>':"",o=t?'<label class="full">Upload prescription / referral document <input name="prescription" type="file" accept=".pdf,.jpg,.jpeg,.png" /><span class="field-help">Optional · PDF, JPG, JPEG, or PNG · max 8 MB</span></label>':"";return`<main><section class="form-page"><div class="container form-layout"><div class="form-aside"><div class="eyebrow">${a.kicker}</div><h1>${a.title}</h1><p>${a.copy}</p><div class="form-aside-note"><span>${p("shield")}</span><span>Your details stay with the GIMS patient desk. ${t?"Laboratory and Scans enquiries, including optional documents, are sent to admin@gimshealth.org.":"New Doctor enquiries are recorded securely on the server and notified to admin@gimshealth.org."}</span></div><a class="text-link" href="#/contact">Need help first? Talk to us ${p("arrow")}</a></div><form class="enquiry-form" id="enquiry-form" data-type="${e}" enctype="multipart/form-data"><div class="form-header"><span>Step 1 / Your details</span><strong>Required fields are marked by the form.</strong></div><div class="form-grid"><label>Full name<input name="name" required placeholder="Your full name" /></label><label>Email ID<input name="email" type="email" required placeholder="you@example.com" /></label><label>Mobile number<div class="phone-input"><span>+231</span><input name="mobile" type="tel" required placeholder="880 148 888" /></div></label><label>WhatsApp number<div class="phone-input"><span>+231</span><input name="whatsapp" type="tel" required placeholder="770 333 111" /></div><span class="checkbox-row"><input id="same-whatsapp" type="checkbox" /> <span>Same as mobile number</span></span></label><label>Date of birth<input name="dob" type="date" required /></label>${a.field}<label>Preferred hospital visit date<input name="preferredDate" type="date" required /></label><label>Preferred time slot<select name="timeSlot" required><option value="">Choose a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>${i}${o}<label class="full">${a.notes}<textarea name="details" placeholder="Share any helpful context"></textarea></label></div><div class="form-footer"><span>This enquiry will be recorded securely and its notification sent to admin@gimshealth.org.</span><button class="button" type="submit">${a.cta} ${p("arrow")}</button></div><div class="form-status" aria-live="polite"></div></form></div></section></main>`}function Ce(e,a,t={}){const i=g=>String(g??"").replace(/[&<>"']/g,v=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[v]),o=(t==null?void 0:t.emailStatus)==="sent",r=a.type==="contact",n=r?Oe:"admin@gimshealth.org",s=r?`${n}, with ${te} copied`:n,l={sent:"Email notification accepted by the mail provider. Inbox delivery is not confirmed here.",partial:"The mail provider accepted only part of the notification; delivery to both email addresses is not confirmed.",failed:"Email notification failed. Please contact the patient desk with your reference ID.",pending:"Email notification pending. Please contact the patient desk with your reference ID.",sending:"Email notification is in progress; delivery is not yet confirmed.",uncertain:"Email notification is unconfirmed. Please contact the patient desk with your reference ID."},u=l[t==null?void 0:t.emailStatus]||l.uncertain,c=o?`Your enquiry has been recorded. The mail provider accepted its notification for ${s}. Keep this reference ID for follow-up.`:r&&(t==null?void 0:t.emailStatus)==="partial"?`Your enquiry has been recorded, but the mail provider accepted only part of its notification. Notification to ${s} is not confirmed for both recipients. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.`:`Your enquiry has been recorded, but its email notification to ${s} is not confirmed. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.`,d=encodeURIComponent(`Hello GIMS Hospital, please help me follow up on my recorded enquiry. Reference: ${e}.`),h=`mailto:${n}?${r?`cc=${encodeURIComponent(te)}&`:""}subject=${encodeURIComponent(`GIMS enquiry ${e}`)}&body=${encodeURIComponent(`Please help me follow up on my recorded enquiry. Reference: ${e}.`)}`,m=String(a.name||"there").trim().split(/\s+/)[0]||"there";return`<main><section class="confirmation-page"><div class="container confirmation-card"><div class="success-mark">${p("check")}</div><div class="eyebrow">Enquiry recorded</div><h1>Thank you, ${i(m)}.</h1><p>${c}</p><div class="reference"><span>Reference ID</span><strong>${i(e)}</strong></div><div class="confirmation-actions"><a class="button" href="https://wa.me/231770333111?text=${d}" target="_blank" rel="noreferrer">Send via WhatsApp now ${p("arrow")}</a><a class="text-link" href="${i(h)}">Email the patient desk ${p("arrow")}</a><a class="text-link" href="#/">Back to GIMS home ${p("arrow")}</a></div><div class="small-note" role="status">${u} Opening Email or WhatsApp does not send a message; press Send in that app.</div></div></section></main>`}let H=!1,Me=0;function ja(){const e=JSON.parse(localStorage.getItem("gimsEnquiries")||"[]");return H?`<main><section class="admin-shell"><div class="container"><div class="admin-top"><div><div class="eyebrow">GIMS / Staff workspace</div><h1>Good morning, GIMS team.</h1><p>Follow up on patient enquiries and manage careers applications from one place.</p></div><button class="button button-outline" id="admin-logout">Log out</button></div><div class="admin-careers-entry"><a class="button" href="#/admin/careers">Careers Management & Applications ↗</a><p>The list below contains legacy browser-local records only. New Doctor, Labs and Scan enquiries are stored on the server and notified by email; they are not shown in this legacy list.</p></div><div class="admin-stats"><div><span>Doctor enquiries</span><strong>${e.filter(a=>a.type==="doctor").length}</strong><small>Awaiting follow-up</small></div><div><span>Labs enquiries</span><strong>${e.filter(a=>a.type==="labs").length}</strong><small>Hospital visit requests</small></div><div><span>Scan enquiries</span><strong>${e.filter(a=>a.type==="scan").length}</strong><small>Imaging requests</small></div></div><section class="admin-panel admin-enquiries-panel"><div class="panel-heading"><div><div class="eyebrow">Enquiries</div><h2>Keep patients moving.</h2></div><span class="count-badge">${e.length} total</span></div><div class="enquiry-list">${e.length?e.map((a,t)=>`<div class="enquiry-row"><div><span class="enquiry-type">${a.type} · ${a.ref}</span><strong>${a.name}</strong><span>${a.service} · ${a.preferredDate}</span></div><select data-enquiry-index="${t}" class="status-select"><option ${a.status==="New"?"selected":""}>New</option><option ${a.status==="Contacted"?"selected":""}>Contacted</option><option ${a.status==="Scheduled"?"selected":""}>Scheduled</option></select><a class="row-action" href="https://wa.me/${(a.whatsapp||"").replace(/\D/g,"")}" target="_blank" rel="noreferrer">Reply ↗</a></div>`).join(""):`<div class="empty-state"><span class="media-mark">${p("check")}</span><strong>No enquiries yet</strong><p>Only older enquiries saved in this browser appear here. New enquiries are securely recorded on the server and notified to admin@gimshealth.org.</p></div>`}</div></section></div></section></main>`:da()}async function fe(){var i;const e=ie(),a=++Me;if(H=!1,e==="/admin"){document.querySelector("#app").innerHTML='<main class="admin-login"><div class="admin-login-card"><p role="status">Checking staff access…</p></div></main>';try{const o=await fetch("/api/auth/me",{credentials:"same-origin"}),r=await o.json();H=!!(o.ok&&r.authorized)}catch{H=!1}if(a!==Me||ie()!==e)return}let t=e==="/"?qe():e==="/about"?qa():e==="/departments"?Ca():e==="/diagnostics"?Ma():e==="/insurance"?Be():e==="/facility"?Ia():e==="/news"?Aa():e==="/careers"?Ea():e==="/contact"?Ha():e==="/enquiry/doctor"?Z("doctor"):e==="/enquiry/labs"?Z("labs"):e==="/enquiry/scan"?Z("scan"):e==="/admin/careers"?pa():e==="/admin"?ja():qe();document.querySelector("#app").innerHTML=e.startsWith("/admin")?t:`${oe()}${t}${re()}`,document.title=e==="/insurance"?"Insurance Desk | GIMS Hospital":"GIMS Hospital | Compassionate care. Close to home.",e==="/insurance"&&window.scrollTo(0,0),Ta(),e==="/careers"&&ca(),e==="/admin/careers"&&va(),e==="/admin"&&!H&&ae(),e==="/admin"&&H&&((i=document.querySelector("#admin-logout"))==null||i.addEventListener("click",async()=>{try{const o=await(await fetch("/api/auth/me",{credentials:"same-origin"})).json();if(!(await fetch("/api/auth/logout",{method:"POST",headers:{"X-CSRF-Token":o.csrfToken},credentials:"same-origin"})).ok)throw new Error("Logout failed");fe()}catch{window.alert("Unable to sign out. Reload the page and try again.")}}))}let E;function La(){const e=document.querySelector(".home-page");document.body.classList.toggle("home-view",!!e),E==null||E.disconnect(),e&&(e.querySelectorAll("[data-care-type]").forEach(a=>{a.addEventListener("click",()=>{const t=a.dataset.careType;Object.hasOwn(ne,t)&&(e.querySelectorAll("[data-care-type]").forEach(i=>{i.setAttribute("aria-pressed",String(i===a))}),e.querySelector("#care-choice").innerHTML=Fe(t))})}),!(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window))&&(E=new IntersectionObserver(a=>{a.forEach(t=>{t.isIntersecting&&(t.target.classList.add("is-visible"),E.unobserve(t.target))})},{threshold:.08}),e.querySelectorAll(".section > .container, .location-banner > .container").forEach(a=>{a.classList.add("reveal","reveal-pending"),E.observe(a)})))}function Ta(){La();const e=new URLSearchParams(window.location.hash.split("?")[1]||"").get("department"),a=document.querySelector('#enquiry-form[data-type="doctor"] select[name="service"]');a&&I.some(([d])=>d===e)&&(a.value=e),document.querySelectorAll(".mobile-menu").forEach(d=>d.addEventListener("click",()=>{var h;return(h=document.querySelector(".main-nav"))==null?void 0:h.classList.toggle("open")})),document.querySelectorAll(".main-nav a").forEach(d=>d.addEventListener("click",()=>{var h;return(h=document.querySelector(".main-nav"))==null?void 0:h.classList.remove("open")}));const t=document.querySelector("#same-whatsapp"),i=document.querySelector('input[name="mobile"]'),o=document.querySelector('input[name="whatsapp"]');t&&i&&o&&t.addEventListener("change",()=>{o.value=t.checked?i.value:"",t.checked&&i.addEventListener("input",()=>{t.checked&&(o.value=i.value)})});const r=document.querySelector("#enquiry-form"),n=r==null?void 0:r.querySelector('select[name="referralSource"]'),s=r==null?void 0:r.querySelector(".referral-details"),l=()=>{if(!n||!s)return;const d=["Doctor","Hospital","Clinic"].includes(n.value);s.hidden=!d,s.querySelectorAll("input").forEach(h=>{h.required=d&&h.name==="referrerOrganization"})};n==null||n.addEventListener("change",l),l(),r&&r.addEventListener("submit",async d=>{var x;d.preventDefault();const h=r.dataset.type,m=r.querySelector(".form-status"),g=r.querySelector('button[type="submit"]'),v=Object.fromEntries(new FormData(r).entries());(x=r.dataset).submissionId||(x.submissionId=crypto.randomUUID());const y=new FormData(r);y.set("type",h),y.set("submissionId",r.dataset.submissionId),y.set("mobile",`+231 ${v.mobile||""}`.trim()),y.set("whatsapp",`+231 ${v.whatsapp||""}`.trim()),g.disabled=!0,m.className="form-status",m.textContent="Sending securely to the GIMS patient desk…";try{const w=await fetch(h==="doctor"?"/api/enquiries":"/api/diagnostics/enquiries",{method:"POST",headers:{"X-GIMS-Request":"1"},body:y,credentials:"same-origin"}),$=await w.json();if(!w.ok)throw new Error($.error||"The enquiry could not be sent.");document.querySelector("#app").innerHTML=`${oe()}${Ce($.reference,{...v,type:h},{emailStatus:$.emailStatus})}${re()}`,window.scrollTo(0,0)}catch(f){m.className="form-status error",m.textContent=f.message||"The enquiry could not be sent. Please try again.",g.disabled=!1}});const u=document.querySelector("#general-form");u&&u.addEventListener("submit",d=>{d.preventDefault();const h=u.querySelector(".form-status");h.className="form-status success",h.textContent="Thanks — the patient desk will be in touch shortly.",u.reset()});const c=document.querySelector("#contact-form");c&&c.addEventListener("submit",async d=>{var y;d.preventDefault();const h=c.querySelector(".form-status"),m=c.querySelector('button[type="submit"]'),g=Object.fromEntries(new FormData(c).entries());(y=c.dataset).submissionId||(y.submissionId=crypto.randomUUID());const v=new FormData(c);v.set("type","contact"),v.set("submissionId",c.dataset.submissionId),m.disabled=!0,h.className="form-status",h.textContent="Sending securely to the GIMS patient desk…";try{const x=await fetch("/api/contact/enquiries",{method:"POST",headers:{"X-GIMS-Request":"1"},body:v,credentials:"same-origin"}),f=await x.json();if(!x.ok||typeof(f==null?void 0:f.reference)!="string"||!f.reference.trim())throw new Error((f==null?void 0:f.error)||"The enquiry could not be confirmed. Try again with this form; its submission reference is retained.");document.querySelector("#app").innerHTML=`${oe()}${Ce(f.reference,{...g,type:"contact"},{emailStatus:f.emailStatus})}${re()}`,window.scrollTo(0,0)}catch(x){h.className="form-status error",h.textContent=x.message||"The enquiry could not be confirmed. Try again with this form; its submission reference is retained.",m.disabled=!1}}),document.querySelectorAll(".status-select").forEach(d=>d.addEventListener("change",()=>{const h=JSON.parse(localStorage.getItem("gimsEnquiries")||"[]");h[Number(d.dataset.enquiryIndex)].status=d.value,localStorage.setItem("gimsEnquiries",JSON.stringify(h))}))}window.addEventListener("hashchange",fe);fe();
