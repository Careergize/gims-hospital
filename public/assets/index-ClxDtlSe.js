(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function a(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=a(i);fetch(i.href,r)}})();const ae=Object.freeze(["Cigna Global","Omega","Activa","Medicare","ICA","AXA","Henner","NICOL"]);function et(){return`<main class="insurance-page">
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
          <div class="insurance-provider-count"><strong>${ae.length}</strong><span>Approved medical<br/>insurance providers</span></div>
          <p>Confirm your specific policy and planned services with the desk before your visit.</p>
          <a class="text-link" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">Message GIMS on WhatsApp ↗</a>
        </aside>
      </div>
    </section>

    <section class="section insurance-providers" aria-labelledby="insurance-providers-title">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">Our approved providers</div><h2 id="insurance-providers-title">Approved medical insurance providers</h2></div><div class="section-head-copy"><p>GIMS Hospital works with the following approved providers. Coverage is policy-specific; our desk can help you check the arrangements for your planned care.</p></div></div>
        <div class="insurance-provider-grid">
          ${ae.map(e=>`<article class="insurance-provider"><div class="insurance-provider-top"><span class="insurance-provider-mark" aria-hidden="true">✓</span><span class="insurance-provider-status">Approved provider</span></div><h3>${e}</h3></article>`).join("")}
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
  </main>`}const me="https://www.gimshealth.org",tt="GIMS Hospital",at=`${me}/gims-social-preview-v1.png`,it=Object.freeze({"/":{title:"GIMS Hospital | 24/7 Healthcare in Monrovia, Liberia",description:"Visit GIMS Hospital in Congo Town, Monrovia for doctor consultations, laboratory tests, imaging and 24/7 emergency care. Contact our patient desk."},"/about":{title:"About GIMS Hospital | Patient-First Care in Monrovia",description:"Learn about GIMS Hospital, established in 2022 in Monrovia, Liberia. Meet our leadership and discover our commitment to compassionate, patient-first care."},"/departments":{title:"Medical Departments in Monrovia | GIMS Hospital",description:"Explore GIMS Hospital departments in Monrovia, including general medicine, cardiology, pediatrics, surgery and more. Ask our patient desk about your visit."},"/diagnostics":{title:"Laboratory Tests & Imaging in Monrovia | GIMS Hospital",description:"Find hospital-based laboratory tests, ultrasound, echocardiogram and Doppler services at GIMS Hospital in Monrovia. Enquire about preparation and availability."},"/insurance":{title:"Insurance Desk | GIMS Hospital",description:"Contact the GIMS Hospital Insurance Desk in Monrovia for help with cover checks, authorisation and billing enquiries. Coverage depends on your policy."},"/facility":{title:"Hospital Facilities & Emergency Care | GIMS Hospital",description:"Explore GIMS Hospital facilities in Monrovia, including surgical suites, ICU beds, private rooms, emergency care and an in-house pharmacy. Ask our team."},"/news":{title:"Hospital News & Community Updates | GIMS Hospital",description:"Read GIMS Hospital updates from Monrovia, Liberia, including community outreach, preventive health awareness and hospital life. Contact us to learn more."},"/careers":{title:"Healthcare Careers in Monrovia | GIMS Hospital",description:"Explore current healthcare job opportunities at GIMS Hospital in Monrovia, Liberia. View role requirements and contact our HR team at hr@gimshealth.org."},"/contact":{title:"Contact GIMS Hospital | Congo Town, Monrovia, Liberia",description:"Call GIMS Hospital on +231 880 148 888 or message +231 770 333 111. Find us in Sophie Community, Beachside, Congo Town, Monrovia. Open 24/7."},"/enquiry/doctor":{title:"Doctor Appointment Enquiry in Monrovia | GIMS Hospital",description:"Send a doctor appointment enquiry to GIMS Hospital in Monrovia. Choose a department and preferred visit time. Our team follows up; this is not a booking."},"/enquiry/labs":{title:"Laboratory Test Enquiry in Monrovia | GIMS Hospital",description:"Enquire about laboratory testing at GIMS Hospital in Congo Town, Monrovia. Share your preferred visit details. All tests take place at the hospital."},"/enquiry/scan":{title:"Ultrasound & Scan Enquiry in Monrovia | GIMS Hospital",description:"Enquire about ultrasound, echocardiogram or Doppler testing at GIMS Hospital in Monrovia. Our team follows up with availability and preparation guidance."}}),ot=e=>String(e||"/").replace(/\/+$/,"")||"/",K=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function rt(e,{job:t,notFound:a=!1,unavailable:o=!1,confirmation:i=!1}={}){e=ot(e);const r=e==="/admin"||e.startsWith("/admin/"),n=it[e],l=a||!n&&!r;let d=(n==null?void 0:n.title)||"Staff Sign-In | GIMS Hospital",u=(n==null?void 0:n.description)||"Secure staff access for GIMS Hospital.",c=n?`${me}${e==="/"?"/":e}`:null;if(t&&e==="/careers"){const p=String(t.jobRole||"Healthcare role").trim();d=`${p} | Careers at GIMS Hospital`,u=`Apply for ${p}${t.department?` in ${t.department}`:""} at GIMS Hospital${t.jobLocation?`, ${t.jobLocation}`:", Monrovia, Liberia"}. View the requirements and contact HR at hr@gimshealth.org.`.slice(0,160),c+=`?job=${encodeURIComponent(t.id)}`}return l&&(d="Page Not Found | GIMS Hospital",u="This page or job opening is no longer available. Explore GIMS Hospital services or contact our patient desk for help."),o&&(d="Careers Temporarily Unavailable | GIMS Hospital",u="Current job opportunities could not be loaded. Please try again later or contact the GIMS Hospital HR team at hr@gimshealth.org."),i&&(d="Enquiry Recorded | GIMS Hospital",u="Your enquiry has been recorded. Contact the GIMS patient desk for follow-up."),(r||l||o||i)&&(c=null),{title:d,description:u,canonical:c,robots:r||l||o||i?"noindex, nofollow":"index, follow, max-image-preview:large",image:at,siteName:tt,type:"website"}}function nt(e){const t=(a,o,i)=>`<meta ${a}="${o}" content="${K(i)}" />`;return[`<title>${K(e.title)}</title>`,t("name","description",e.description),t("name","robots",e.robots),t("name","keywords","GIMS Hospital, Monrovia hospital, healthcare Liberia, Congo Town, medical services"),e.canonical?`<link rel="canonical" href="${K(e.canonical)}" />`:"",t("property","og:type",e.type),t("property","og:site_name",e.siteName),t("property","og:title",e.title),t("property","og:description",e.description),e.canonical?t("property","og:url",e.canonical):"",t("property","og:image",e.image),t("property","og:image:type","image/png"),t("property","og:image:width","1200"),t("property","og:image:height","630"),t("property","og:image:alt","GIMS Hospital — Gomez Institute of Medical Sciences"),t("name","twitter:card","summary_large_image"),t("name","twitter:title",e.title),t("name","twitter:description",e.description),t("name","twitter:image",e.image),t("name","twitter:image:alt","GIMS Hospital — Gomez Institute of Medical Sciences")].filter(Boolean).join(`
    `)}const st="/gims-logo.png",he="hr@gimshealth.org",R="#0B63A7",qe="#E85D56",Me="gims-job-poster-styles";let O=null;const lt=`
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
`;function ct(){if(typeof document>"u"||document.getElementById(Me))return;const e=document.createElement("style");e.id=Me,e.textContent=lt,document.head.appendChild(e)}function P(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function dt(e={}){return{id:String(e.id??""),jobRole:String(e.jobRole??""),department:String(e.department??""),yearsOfExperience:String(e.yearsOfExperience??""),qualification:String(e.qualification??""),jobLocation:String(e.jobLocation??""),applicationNote:String(e.applicationNote??"")}}function pt(e){return`${me}/careers?job=${encodeURIComponent(e.id)}`}function Pe(e){return`gims-job-${e.id.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"opening"}.png`}function fe(e,t){return["GIMS Hospital / We're hiring",`Job Role: ${e.jobRole}`,`Department: ${e.department}`,`Years of Experience: ${e.yearsOfExperience}`,`Qualification: ${e.qualification}`,`Job Location: ${e.jobLocation}`,`Application Note: ${e.applicationNote}`,`Apply: ${he}`,`View this public job: ${t}`].join(`
`)}function ut(e,t){const a=[["Job Role",e.jobRole,""],["Department",e.department,""],["Years of Experience",e.yearsOfExperience,""],["Qualification",e.qualification,""],["Job Location",e.jobLocation,""],["Application Note",e.applicationNote,"poster-field--wide"]];return`<div class="gims-job-poster-export" aria-hidden="true">
    <div class="poster-top">
      <img class="poster-logo" src="${P(st)}" alt="GIMS Hospital" />
      <div class="poster-kicker">Careers at GIMS Hospital</div>
    </div>
    <div class="poster-content">
      <p class="poster-heading-label">GIMS Hospital</p>
      <h1>We're hiring</h1>
      <div class="poster-rule" aria-hidden="true"></div>
      <div class="poster-fields">
        ${a.map(([o,i,r])=>`<div class="poster-field ${r}">
          <span class="poster-field-label">${P(o)}</span>
          <span class="poster-field-value">${P(i)}</span>
        </div>`).join("")}
      </div>
    </div>
    <div class="poster-footer">
      <div>
        <span class="poster-cta-label">Apply by email</span>
        <span class="poster-email">${P(he)}</span>
      </div>
      <div>
        <span class="poster-url-label">Public job listing</span>
        <span class="poster-url">${P(t)}</span>
      </div>
    </div>
  </div>`}function mt(e){return e?(e.complete&&e.naturalWidth>0?Promise.resolve(!0):new Promise(a=>{let o=!1;const i=l=>{o||(o=!0,e.removeEventListener("load",r),e.removeEventListener("error",n),a(l))},r=()=>i(!0),n=()=>i(!1);e.addEventListener("load",r,{once:!0}),e.addEventListener("error",n,{once:!0})})).then(async a=>{if(!a||typeof e.decode!="function")return a;try{return await e.decode(),!0}catch{return e.naturalWidth>0}}):Promise.resolve(!1)}async function ht(e){const t=document.createElement("canvas");t.width=1080;const a=t.getContext("2d");if(!a)throw new Error("Canvas export is unavailable.");const o=[...e.querySelectorAll(".poster-field")].map(s=>({label:s.querySelector(".poster-field-label").textContent,value:s.querySelector(".poster-field-value").textContent})),i=(s,f,y)=>{a.font=y;const w=[];for(const S of String(s).split(/\r?\n/)){let g="";for(const b of S.split(/\s+/).filter(Boolean))if(a.measureText(b).width>f){g&&(w.push(g),g="");for(const x of b)g&&a.measureText(g+x).width>f&&(w.push(g),g=""),g+=x}else g&&a.measureText(g+" "+b).width>f?(w.push(g),g=b):g+=(g?" ":"")+b;w.push(g)}return w},r=[],n=(s,f,y,w,S=30)=>{const g=`${s.label==="Job Role"?"700":"400"} ${S}px Arial, Helvetica, sans-serif`,b=i(s.value,w,g),x=Math.ceil(S*1.38);return r.push({...s,x:f,y,width:w,font:g,lines:b,lineHeight:x}),y+35+b.length*x};let l=n(o[0],84,360,912,54)+46;l=Math.max(n(o[1],84,l,425),n(o[2],570,l,426))+42,l=n(o[3],84,l,912,28)+42,l=n(o[4],84,l,912)+42,l=n(o[5],84,l,912,26)+60;const d=e.querySelector(".poster-url").textContent,u=i(d,912,"20px Arial, Helvetica, sans-serif"),c=110+u.length*28;t.height=Math.max(1350,l+c+86);const p=Math.max(l,t.height-c-70);a.fillStyle="#ffffff",a.fillRect(0,0,1080,t.height),a.fillStyle=R,a.fillRect(0,0,760,18),a.fillStyle=qe,a.fillRect(760,0,320,18);const m=e.querySelector(".poster-logo");if(!m.naturalWidth)throw new Error("The GIMS logo could not be loaded.");a.drawImage(m,84,70,390,390*m.naturalHeight/m.naturalWidth),a.textBaseline="top",a.fillStyle="#627083",a.font="700 17px Arial, Helvetica, sans-serif",a.fillText("CAREERS AT GIMS HOSPITAL",84,244),a.fillStyle=R,a.font="700 76px Arial, Helvetica, sans-serif",a.fillText("WE'RE HIRING",84,278);for(const s of r)a.fillStyle="#627083",a.font="700 17px Arial, Helvetica, sans-serif",a.fillText(s.label.toUpperCase(),s.x,s.y),a.fillStyle=s.label==="Job Role"?R:"#1E293B",a.font=s.font,s.lines.forEach((f,y)=>a.fillText(f,s.x,s.y+34+y*s.lineHeight));return a.strokeStyle="#D4E7EE",a.lineWidth=2,a.beginPath(),a.moveTo(84,p-24),a.lineTo(996,p-24),a.stroke(),a.fillStyle="#627083",a.font="700 17px Arial, Helvetica, sans-serif",a.fillText("APPLY ONLINE OR SEND YOUR CV TO",84,p),a.fillStyle=R,a.font="700 38px Arial, Helvetica, sans-serif",a.fillText(he,84,p+30),a.fillStyle="#31566C",a.font="20px Arial, Helvetica, sans-serif",u.forEach((s,f)=>a.fillText(s,84,p+92+f*28)),a.fillStyle=R,a.fillRect(0,t.height-14,760,14),a.fillStyle=qe,a.fillRect(760,t.height-14,320,14),new Promise((s,f)=>t.toBlob(y=>y?s(y):f(new Error("PNG export failed.")),"image/png"))}function ft(e){if(!e||typeof navigator>"u"||typeof navigator.share!="function"||typeof navigator.canShare!="function")return!1;try{return navigator.canShare({files:[e]})}catch{return!1}}function $(e,t,a="info"){!e.statusNode||e.closed||(e.statusNode.textContent=t,e.statusNode.dataset.state=a)}function W(e){if(!e.objectUrl||!e.file)return $(e,"The poster is still preparing. Please try again when the preview is ready.","error"),!1;try{const t=document.createElement("a");return t.href=e.objectUrl,t.download=e.file.name||Pe(e.job),t.rel="noopener",t.click(),!0}catch{return $(e,"Your browser could not start the download. Use the preview menu to save the image instead.","error"),!1}}function gt(e){return typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?navigator.clipboard.writeText(e).catch(()=>Ce(e)):Ce(e)}function Ce(e){return new Promise((t,a)=>{const o=document.createElement("textarea");o.value=e,o.setAttribute("readonly",""),o.style.position="fixed",o.style.left="-10000px",document.body.appendChild(o),o.select();try{if(!document.execCommand("copy"))throw new Error("copy-command-failed");t()}catch(i){a(i)}finally{o.remove()}})}function Ie(e,t,a){try{if(window.open(t,"_blank","noopener,noreferrer")){$(e,`Opened ${a}. Review the details before sharing; nothing was posted automatically.`);return}}catch{}$(e,`Your browser blocked ${a}. Use Download PNG or Copy caption + link, then open ${a} manually.`,"error")}function Ae(e,{fallbackMessage:t,title:a="Share poster"}={}){if(!e.file){$(e,"The poster is still preparing. Please try again when the preview is ready.","error");return}if(!ft(e.file)){W(e),$(e,t||"Native file sharing is unavailable here. The poster was downloaded; open your preferred app manually.","info");return}try{const o=navigator.share({files:[e.file],title:a,text:fe(e.job,e.jobUrl)});Promise.resolve(o).then(()=>{$(e,"Opened sharing options. Choose an installed app; no post or delivery is automatic.")}).catch(i=>{if(i&&i.name==="AbortError"){$(e,"Sharing canceled.");return}W(e),$(e,"Native sharing was unavailable in this frame. The poster was downloaded; open your preferred app manually.","error")})}catch{W(e),$(e,"Native sharing is blocked by this browser or frame. The poster was downloaded; open your preferred app manually.","error")}}function ie(e){var t,a,o;!e||e.closed||(e.closed=!0,document.removeEventListener("keydown",e.onKeyDown,!0),(t=e.backdrop)==null||t.removeEventListener("click",e.onBackdropClick),e.objectUrl&&URL.revokeObjectURL(e.objectUrl),e.objectUrl="",e.file=null,(a=e.exportNode)==null||a.remove(),(o=e.backdrop)==null||o.remove(),e.previousBodyOverflow!==null&&(document.body.style.overflow=e.previousBodyOverflow),O===e&&(O=null),e.returnFocus&&typeof e.returnFocus.focus=="function"&&document.contains(e.returnFocus)&&e.returnFocus.focus({preventScroll:!0}))}function bt(e){return[...e.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]}function vt(e){const t=document.createElement("div");t.className="gims-poster-backdrop",t.dataset.gimsJobPoster="true",t.innerHTML=`<section class="gims-poster-dialog" role="dialog" aria-modal="true" aria-labelledby="gims-poster-title" aria-describedby="gims-poster-description" tabindex="-1">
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
  </section>`;const a=t.querySelector(".gims-poster-dialog"),o=t.querySelector(".gims-poster-preview-wrap"),i=t.querySelector(".gims-poster-preview"),r=t.querySelector(".gims-poster-preview-status"),n=t.querySelector(".gims-poster-status"),l=t.querySelector(".gims-poster-close"),d=[...t.querySelectorAll("[data-poster-action]")];e.backdrop=t,e.dialog=a,e.preview=i,e.previewWrap=o,e.previewStatus=r,e.statusNode=n;const u=()=>ie(e);l.addEventListener("click",u),e.onBackdropClick=c=>{c.target===t&&u()},t.addEventListener("click",e.onBackdropClick),e.onKeyDown=c=>{if(e.closed)return;if(c.key==="Escape"){c.preventDefault(),u();return}if(c.key!=="Tab")return;const p=bt(a);if(!p.length){c.preventDefault(),a.focus();return}const m=p[0],s=p[p.length-1];c.shiftKey&&document.activeElement===m?(c.preventDefault(),s.focus()):!c.shiftKey&&document.activeElement===s&&(c.preventDefault(),m.focus())},document.addEventListener("keydown",e.onKeyDown,!0),d.forEach(c=>{c.addEventListener("click",()=>{const p=c.dataset.posterAction;if(p==="download"){W(e)&&$(e,"Download started.");return}if(p==="share"){Ae(e);return}if(p==="copy"){gt(fe(e.job,e.jobUrl)).then(()=>{$(e,"Caption and public job link copied.")}).catch(()=>{$(e,"Copy is unavailable in this browser. Select the public job link from the poster or use Download PNG.","error")});return}if(p==="whatsapp"){Ie(e,`https://wa.me/?text=${encodeURIComponent(e.shareText)}`,"WhatsApp");return}if(p==="facebook"){Ie(e,`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e.jobUrl)}`,"Facebook");return}p==="instagram"&&Ae(e,{title:"GIMS Hospital job poster",fallbackMessage:"Instagram sharing is not available in this browser. The poster was downloaded; open Instagram manually and add the PNG to your post or story."})})}),e.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,document.body.appendChild(t),document.body.style.overflow="hidden",l.focus({preventScroll:!0})}async function yt(e){var o;const t=document.createElement("div");t.innerHTML=ut(e.job,e.jobUrl),e.exportNode=t.firstElementChild,document.body.appendChild(e.exportNode);const a=await mt(e.exportNode.querySelector(".poster-logo"));if(e.closed){e.exportNode.remove();return}a||$(e,"The logo could not be decoded, but the poster is still being prepared.","error");try{const i=await ht(e.exportNode);if(e.closed)return;if(!i)throw new Error("png-render-empty");const r=Pe(e.job);e.file=typeof File=="function"?new File([i],r,{type:"image/png",lastModified:Date.now()}):i,e.objectUrl=URL.createObjectURL(i),e.preview.src=e.objectUrl,e.preview.alt=`GIMS Hospital job poster for ${e.job.jobRole||"this opening"}`,e.preview.hidden=!1,e.previewStatus.hidden=!0,e.previewWrap.setAttribute("aria-busy","false"),e.buttons.forEach(n=>{n.disabled=!1}),$(e,"Poster ready. Choose Download PNG or a sharing option.")}catch{if(e.closed)return;e.previewWrap.setAttribute("aria-busy","false"),e.previewStatus.textContent="The poster could not be rendered in this browser. Try reloading, then use the job link or contact the site administrator.",e.previewStatus.dataset.state="error",$(e,"PNG generation is unavailable here. The external link buttons remain available.","error")}finally{(o=e.exportNode)==null||o.remove(),e.exportNode=null}}function Oe(e){if(typeof document>"u"||typeof window>"u")return null;O&&ie(O),ct();const t=dt(e),a={job:t,jobUrl:pt(t),shareText:"",backdrop:null,dialog:null,preview:null,previewWrap:null,previewStatus:null,statusNode:null,exportNode:null,file:null,objectUrl:"",returnFocus:null,previousBodyOverflow:document.body.style.overflow,closed:!1,buttons:[],onKeyDown:null,onBackdropClick:null};return a.shareText=fe(t,a.jobUrl),O=a,vt(a),a.buttons=[...a.backdrop.querySelectorAll("[data-poster-action]")],a.ready=yt(a),{close:()=>ie(a),ready:a.ready}}let Ee;async function wt(){return Ee||(Ee=fetch("/api/backend",{credentials:"same-origin"}).then(async e=>e.ok?(await e.json()).chunkedUploads===!0:!1)),Ee}async function De(e,t,a=()=>{}){const o=t==="cv"?"cv":"prescription",i=e.get(o);if(!(i instanceof File)||!i.size||!await wt())return{body:e,headers:{}};const r=t==="cv"?5*1024*1024:8*1024*1024;if(i.size>r)throw new Error(`The file must be ${t==="cv"?5:8} MiB or smaller.`);const n=async(c,p)=>{const m=await fetch(c,{credentials:"same-origin",...p,headers:{"X-GIMS-Request":"1",...p.headers}});let s;try{s=await m.json()}catch{throw new Error("The upload service did not respond correctly. Please try again.")}if(!m.ok)throw new Error(s.error||"The private upload could not be completed.");return s};a("Preparing private upload…");const{token:l,chunkBytes:d}=await n("/api/uploads/start",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:t,filename:i.name,size:i.size})});if(!/^[a-f0-9]{64}$/.test(l||"")||d!==512*1024)throw new Error("Invalid upload service response.");for(let c=0,p=0;p<i.size;c++,p+=d){a(`Uploading private file… ${Math.round(p/i.size*100)}%`);const m=i.slice(p,p+d);try{await n(`/api/uploads/${l}/chunks/${c}`,{method:"POST",headers:{"Content-Type":"application/octet-stream"},body:m})}catch{await n(`/api/uploads/${l}/chunks/${c}`,{method:"POST",headers:{"Content-Type":"application/octet-stream"},body:m})}}const u=Object.fromEntries([...e.entries()].filter(([,c])=>typeof c=="string"));return u.uploadToken=l,a("Recording your submission…"),{body:JSON.stringify(u),headers:{"Content-Type":"application/json"}}}const D="hr@gimshealth.org",ge="CVs can also be sent to hr@gimshealth.org",Q={facebook:"https://www.facebook.com/p/GIMS-Hospital-100082754211650/",instagram:"https://www.instagram.com/gimshospitalliberia/",whatsapp:"https://wa.me/231770333111"},St=5*1024*1024,$t=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",B="#/admin/careers";let Ne=0,V=0;const q=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),v=(e,t="—")=>{const a=String(e??"").trim();return q(a||t)},C=async(e,t={})=>{const a=new Headers(t.headers||{});t.body&&!(t.body instanceof FormData)&&!a.has("Content-Type")&&a.set("Content-Type","application/json");const o=await fetch(e,{credentials:"same-origin",...t,headers:a});let i=null;try{i=await o.json()}catch{i=null}if(!o.ok){const r=(i==null?void 0:i.message)||(i==null?void 0:i.error)||`Request failed (${o.status})`,n=new Error(r);throw n.status=o.status,n.payload=i,n}return i},oe=()=>C("/api/auth/me"),be=e=>JSON.stringify(e),Z=e=>({"X-CSRF-Token":e||""}),xt=()=>{var e;return(e=window.location.hash)!=null&&e.startsWith("#/")?window.location.hash.slice(1):`${window.location.pathname||"/"}${window.location.search||""}`},Fe=()=>{const e=xt().split("?")[1]||"";return new URLSearchParams(e)},F=(e,t,a="public")=>t===(a==="admin"?V:Ne)&&!!(e&&(e.isConnected||e===document||e===document.body)),ve=(e,t)=>{var a;return e instanceof Element&&e.matches(t)?e:((a=e==null?void 0:e.querySelector)==null?void 0:a.call(e,t))||null},He=e=>{if(!e)return"—";const t=new Date(e);return Number.isNaN(t.getTime())?v(e):q(new Intl.DateTimeFormat(void 0,{dateStyle:"medium"}).format(t))},ye=e=>e==="accepted"?"sent":String(e||"").toLowerCase(),we=e=>{const t=ye(e);return t==="sent"?"Sent":t==="pending"?"Pending":t==="failed"?"Failed":t==="sending"?"Sending":t==="uncertain"?"Check HR mailbox":"Not confirmed"},Be=e=>`careers-mail-status careers-mail-status--${ye(e)||"unknown"}`,j=e=>!!(e&&!e.deletedAt);function Ue(){return'<img class="careers-logo" src="/gims-logo.png" alt="GIMS Hospital" />'}function Se(e,t="public"){const a=q(e.id),o=j(e),i=t==="admin"?`<div class="careers-job-actions">
    ${o?`<button class="button button-small careers-button-outline" type="button" data-admin-edit="${a}">Edit</button><button class="button button-small careers-button-danger" type="button" data-admin-delete="${a}">Delete</button><button class="button button-small careers-button-outline" type="button" data-share-job="${a}">Share as Poster</button>`:'<span class="careers-archived-label">Archived</span>'}
  </div>`:"",r=t==="public"&&o?`<div class="careers-job-actions">
    <button class="button button-small" type="button" data-apply-job="${a}">Apply Now</button>
    <button class="button button-small careers-button-outline" type="button" data-share-job="${a}">Share as Poster</button>
  </div>`:"";return`<article class="careers-job-card${o?"":" careers-job-card--archived"}" data-job-id="${a}">
    <div class="careers-job-card-top"><span class="careers-job-index">${v(e.department||"GIMS")}</span>${o?'<span class="careers-active-badge">Open</span>':'<span class="careers-archived-badge">Archived</span>'}</div>
    <h3>${v(e.jobRole,"Role")}</h3>
    <dl class="careers-job-meta">
      <div><dt>Department</dt><dd>${v(e.department)}</dd></div>
      <div><dt>Years of Experience</dt><dd>${v(e.yearsOfExperience)}</dd></div>
      <div><dt>Qualification</dt><dd>${v(e.qualification)}</dd></div>
      <div><dt>Job Location</dt><dd>${v(e.jobLocation)}</dd></div>
    </dl>
    <p class="careers-job-note">${v(ge)}</p>
    ${i}${r}
  </article>`}function kt(e,t=""){return`<option value="">Select a role</option>${(e||[]).filter(j).map(o=>`<option value="${q(o.id)}" ${String(o.id)===String(t)?"selected":""}>${v(o.jobRole)}${o.department?` · ${v(o.department)}`:""}</option>`).join("")}`}function _e(e=[],t="",a=!0){const o=e.filter(j),i=!a||!o.length;return`<section class="careers-apply-section" id="careers-apply" aria-labelledby="careers-apply-heading">
    <div class="careers-apply-intro"><span class="careers-eyebrow">Apply securely</span><h2 id="careers-apply-heading" tabindex="-1">Take the next step with GIMS.</h2><p>Complete the required fields and attach one PDF, DOC, or DOCX resume up to 5 MiB. Your application is sent securely to the GIMS HR team.</p>${a?"":`<div class="careers-unavailable" role="status"><strong>Applications are temporarily unavailable online.</strong><span>Please email <a href="mailto:${D}">${D}</a> with your CV while HR email service is being restored.</span></div>`}<p class="careers-apply-note">${ge}</p></div>
    <form class="careers-application-form" data-careers-application-form method="post" action="/api/careers/applications" enctype="multipart/form-data" novalidate>
      <div class="careers-form-grid">
        <label>Job Role<select name="jobId" required ${i?"disabled":""} data-careers-job-select>${kt(e,t)}</select></label>
        <label>Full Name<input name="fullName" type="text" required autocomplete="name" ${i?"disabled":""} /></label>
        <label>Email ID<input name="email" type="email" required autocomplete="email" ${i?"disabled":""} /></label>
        <label>Contact Number<input name="contactNumber" type="tel" required autocomplete="tel" ${i?"disabled":""} /></label>
        <label>Current Location<input name="currentLocation" type="text" required autocomplete="address-level2" ${i?"disabled":""} /></label>
        <label class="careers-field-full">Upload Resume / CV<input name="cv" type="file" accept="${$t}" required ${i?"disabled":""} /><span class="careers-field-help">PDF, DOC, or DOCX · max 5 MiB</span></label>
        <label class="careers-honeypot" aria-hidden="true">Website<input name="website" type="text" tabindex="-1" autocomplete="off" /></label>
      </div>
      <input type="hidden" name="submissionId" value="" data-careers-submission-id />
      <div class="careers-form-footer"><p class="careers-form-status" data-careers-form-status tabindex="-1" aria-live="polite" aria-atomic="true"></p><button class="button" type="submit" ${i?"disabled":""} data-careers-submit>${a?"Submit application":"Online applications unavailable"}</button></div>
    </form>
  </section>`}function qt(e){const t=Array.isArray(e==null?void 0:e.jobs),a=t?e.jobs.filter(j):[],o="",i=t?a.length?a.map(r=>Se(r)).join(""):'<div class="careers-empty-state"><strong>No current opportunities are listed.</strong><p>Please check back later or email hr@gimshealth.org.</p></div>':'<div class="careers-loading" role="status">Loading current opportunities…</div>';return`<main class="careers-page" data-careers-root${t?` data-initial-jobs="${q(JSON.stringify(a))}" data-mail-ready="${e.mailReady!==!1}"`:""}>
    <section class="careers-public-hero"><div class="container careers-public-hero-inner"><div><span class="careers-eyebrow">Careers at GIMS Hospital</span><h1>Current Opportunities at GIMS Hospital</h1><p>Join a thoughtful healthcare team helping make trusted care more accessible in Liberia.</p></div><div class="careers-hero-mark">${Ue()}<span>People who care, working together.</span></div></div></section>
    <section class="careers-list-section"><div class="container"><div class="careers-section-heading"><div><span class="careers-eyebrow">Open roles</span><h2>Find your place on the team.</h2></div><p>Published roles show the Department, Job Role, Qualification, Years of Experience, and Job Location. If no role is shown, please check back later or email HR.</p></div><div class="careers-job-list" data-careers-job-list aria-live="polite" aria-busy="${!t}">${i}</div></div></section>
    <div class="container careers-apply-mount" data-careers-apply-mount>${_e(a,o,t?e.mailReady!==!1:!0)}</div>
    <section class="careers-contact-band"><div class="container careers-contact-grid"><div><span class="careers-eyebrow">Stay connected</span><h2>Questions about working at GIMS?</h2><p>Reach HR directly at <a href="mailto:${D}">${D}</a>.</p></div><div class="careers-social-links"><a href="${Q.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${Q.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${Q.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a><a href="mailto:${D}">Email HR ↗</a></div></div></section>
  </main>`}function M(e,t,a=""){var i;const o=e.querySelector("[data-careers-form-status]");o&&(o.className=`careers-form-status${a?` careers-form-status--${a}`:""}`,o.textContent=t,t&&((i=o.focus)==null||i.call(o)))}function Te(e,t,a=!0){var r;const o=e.querySelector("[data-careers-job-select]");if(!o)return;const i=[...o.options].find(n=>n.value===String(t));i&&(o.value=i.value,(r=e.querySelector("#careers-apply"))==null||r.scrollIntoView({behavior:"smooth",block:"start"}),a&&window.setTimeout(()=>o.focus(),0))}function Mt(e,t,a){const o=e.querySelector("[data-careers-job-list]");if(o){o.setAttribute("aria-busy","false");const n=t.filter(j);o.innerHTML=n.length?n.map(l=>Se(l)).join(""):'<div class="careers-empty-state"><strong>No current opportunities are published.</strong><span>Please check back later or email HR for general career enquiries.</span></div>'}const i=Fe().get("job")||"",r=e.querySelector("[data-careers-apply-mount]");r&&(r.innerHTML=_e(t,i,a))}async function Ct(e,t,a){var d,u;if(!a||!t.reportValidity())return;t.querySelector("[data-careers-form-status]");const o=t.querySelector("[data-careers-submit]"),i=new FormData(t),r=i.get("cv"),n=String(i.get("jobId")||"");if(!n)return M(e,"Choose a Job Role before submitting.","error");if(!(r instanceof File)||!r.name)return M(e,"Upload your resume or CV before submitting.","error");if(!/\.(pdf|doc|docx)$/i.test(r.name))return M(e,"Upload a PDF, DOC, or DOCX file.","error");if(r.size>St)return M(e,"Your resume or CV must be 5 MiB or smaller.","error");if(String(i.get("website")||"").trim())return M(e,"We could not submit this application. Please try again.","error");const l=String(i.get("submissionId")||crypto.randomUUID());t.querySelector("[data-careers-submission-id]").value=l,i.set("submissionId",l),o.disabled=!0,t.setAttribute("aria-busy","true"),M(e,"Submitting your application…");try{const c=await De(i,"cv",m=>M(e,m)),p=await C("/api/careers/applications",{method:"POST",headers:{"X-GIMS-Request":"1",...c.headers},body:c.body});M(e,`Application received. Reference: ${p.reference||"received"}. Email status: ${we(p.emailStatus)}.`,"success"),t.reset(),t.querySelector("[data-careers-submission-id]").value="",t.querySelector("[data-careers-job-select]").value=n,(u=(d=e.querySelector("#careers-apply-heading"))==null?void 0:d.focus)==null||u.call(d)}catch(c){M(e,`We could not submit your application: ${c.message}. Check the form and try again.`,"error")}finally{o.disabled=!1,t.removeAttribute("aria-busy")}}function We(e=document){var l;const t=ve(e,"[data-careers-root]");if(!t)return;const a=++Ne,o=new AbortController;(l=t._careersAbortController)==null||l.abort(),t._careersAbortController=o;const i=Fe().get("job")||"",r=async()=>{try{const d=t.dataset.initialJobs,u=d?{jobs:JSON.parse(d),mailReady:t.dataset.mailReady==="true"}:await C("/api/careers/jobs",{signal:o.signal});if(delete t.dataset.initialJobs,delete t.dataset.mailReady,!F(t,a,"public"))return;const c=Array.isArray(u==null?void 0:u.jobs)?u.jobs:[];t._careersJobs=c,Mt(t,c,(u==null?void 0:u.mailReady)!==!1),i&&Te(t,i,!1)}catch(d){if(d.name==="AbortError"||!F(t,a,"public"))return;const u=t.querySelector("[data-careers-job-list]");u&&(u.setAttribute("aria-busy","false"),u.innerHTML=`<div class="careers-error-state" role="alert"><strong>We couldn’t load current opportunities.</strong><span>${v(d.message,"Please refresh and try again, or email HR directly.")}</span><button class="button button-small" type="button" data-careers-retry>Try again</button></div>`)}};t.addEventListener("click",d=>{var p;const u=d.target.closest("[data-apply-job]");if(u&&t.contains(u)){Te(t,u.dataset.applyJob);return}const c=d.target.closest("[data-share-job]");if(c&&t.contains(c)){const m=c.closest("[data-job-id]"),s=(p=t._careersJobs)==null?void 0:p.find(f=>String(f.id)===String(m==null?void 0:m.dataset.jobId));if(s)try{Oe(s)}catch(f){M(t,`Poster sharing is unavailable: ${f.message}`,"error")}return}d.target.closest("[data-careers-retry]")&&r()}),t.addEventListener("submit",d=>{var c;const u=d.target.closest("[data-careers-application-form]");u&&(d.preventDefault(),Ct(t,u,((c=u.querySelector("[data-careers-submit]"))==null?void 0:c.disabled)===!1))}),t._careersJobs=[],r().then(()=>{});const n=t.querySelector("[data-careers-job-list]");n&&(n.dataset.careersLoadStarted="true")}function re(){return`<section class="careers-auth-card"><span class="careers-eyebrow">GIMS staff workspace</span>
    <h1>Sign in to GIMS Admin.</h1>
    <p>Use your dedicated hospital Admin email and password. This is separate from Manus and GoDaddy.</p>
    <form data-gims-login-form method="post" action="/api/auth/login">
      <label>Admin Email<input name="email" type="email" required autocomplete="username" placeholder="Admin email address" /></label>
      <label>Password<span class="careers-password-field"><input name="password" type="password" required autocomplete="current-password" maxlength="128" /><button type="button" data-toggle-password aria-label="Show password">Show</button></span></label>
      <p class="careers-form-status" data-admin-login-status tabindex="-1" role="status" aria-live="polite"></p>
      <button class="button" type="submit">Sign in</button>
    </form>
    <a class="careers-back-link" href="#/careers">Return to public Careers</a>
    <a class="careers-back-link" href="/admin/careers.php" target="_blank" rel="noopener">Open sign-in in a new tab</a>
  </section>`}function It(){return`<main class="careers-admin-login-page" data-admin-login-root><div class="careers-admin-login-shell"><a class="careers-admin-brand" href="#/careers">${Ue()}<span>GIMS Careers</span></a><div data-admin-login-message>${re()}</div></div></main>`}function At(){return'<main class="careers-admin-page" data-admin-careers-root><section class="careers-admin-shell"><div class="container"><div class="careers-admin-loading" data-admin-loading role="status" aria-live="polite">Checking secure staff access…</div><div data-admin-careers-content hidden></div></div></section></main>'}function ne(e=document){var a;const t=ve(e,"[data-admin-login-root]")||((a=e==null?void 0:e.querySelector)!=null&&a.call(e,"[data-gims-login-form]")?e:null);t&&(t.addEventListener("click",o=>{const i=o.target.closest("[data-toggle-password]");if(!i)return;const r=i.parentElement.querySelector("input"),n=r.type==="password";r.type=n?"text":"password",i.textContent=n?"Hide":"Show",i.setAttribute("aria-label",n?"Hide password":"Show password")}),t.addEventListener("submit",async o=>{const i=o.target.closest("[data-gims-login-form]");if(!i||(o.preventDefault(),i.dataset.busy||!i.reportValidity()))return;const r=new FormData(i),n=i.querySelector('button[type="submit"]'),l=i.querySelector("[data-admin-login-status]");i.dataset.busy="1",n.disabled=!0,l.textContent="Signing in securely…";try{if(await C("/api/auth/login",{method:"POST",headers:{"X-GIMS-Request":"1"},body:be({email:String(r.get("email")||"").trim(),password:String(r.get("password")||"")})}),!(await oe()).authorized)throw new Error("Your browser did not keep the Admin session cookie. Open sign-in in a new tab and try again.");i.querySelector('input[name="password"]').value="",window.location.hash===B?window.dispatchEvent(new HashChangeEvent("hashchange")):window.location.hash=B}catch(d){l.textContent=d.message,l.focus()}finally{delete i.dataset.busy,n.disabled=!1}}),oe().then(o=>{if(t.isConnected){if(o.authorized)window.location.hash!==B&&(window.location.hash=B);else if(o.loginReady===!1){const i=t.querySelector("[data-admin-login-status]");i&&(i.textContent="Admin password setup is pending in the project’s secure configuration form.")}}}).catch(()=>{}))}function ze(e=null){const t=!!e;return`<form class="careers-admin-job-form" data-admin-job-form data-editing-id="${t?q(e.id):""}">
    <div class="careers-admin-form-heading"><div><span class="careers-eyebrow">${t?"Edit opportunity":"New opportunity"}</span><h2>${t?"Update this role.":"Add a current opening."}</h2></div>${t?'<button class="careers-text-button" type="button" data-admin-cancel-edit>Cancel</button>':""}</div>
    <div class="careers-form-grid">
      <label>Job Role<input name="jobRole" required value="${q((e==null?void 0:e.jobRole)||"")}" /></label>
      <label>Department<input name="department" required value="${q((e==null?void 0:e.department)||"")}" /></label>
      <label>Years of Experience<input name="yearsOfExperience" required value="${q((e==null?void 0:e.yearsOfExperience)||"")}" /></label>
      <label>Qualification<input name="qualification" required value="${q((e==null?void 0:e.qualification)||"")}" /></label>
      <label class="careers-field-full">Job Location<input name="jobLocation" required value="${q((e==null?void 0:e.jobLocation)||"")}" /></label>
      <label class="careers-field-full">Application Note<input value="${ge}" readonly aria-readonly="true" /></label>
    </div>
    <div class="careers-form-footer"><p class="careers-form-status" data-admin-job-status tabindex="-1" aria-live="polite"></p><button class="button" type="submit">${t?"Save changes":"Create job"}</button></div>
  </form>`}function Et(e=[]){return e.length?`<div class="careers-application-list">${e.map(t=>{const a=ye(t.emailStatus),o=a==="sending"&&t.emailLockedAt&&Date.now()-new Date(t.emailLockedAt).getTime()>10*60*1e3,i=a==="failed"||a==="pending"||a==="uncertain"||o?`<button class="careers-text-button" type="button" data-admin-retry-email="${q(t.id)}">${a==="uncertain"||o?"Review / retry email":"Retry email"}</button>`:"";return`<article class="careers-application-row"><div><span class="careers-application-ref">${v(t.reference)} · ${v(t.jobRole)}</span><h3>${v(t.fullName)}</h3><p>${v(t.email)} · ${v(t.contactNumber)} · ${v(t.currentLocation)}</p><small>Submitted ${He(t.createdAt)} · ${v(t.cvFilename)}${t.cvSize?` · ${v(t.cvSize)} bytes`:""}</small></div><div class="careers-application-actions"><span class="${Be(a)}">${we(a)}</span><a class="careers-text-button" href="/api/admin/applications/${encodeURIComponent(t.id)}/cv" target="_blank" rel="noreferrer">Download CV</a>${i}<small>${t.emailSentAt?`Email update ${He(t.emailSentAt)}`:"No email timestamp"}</small></div></article>`}).join("")}</div>`:'<div class="careers-empty-state careers-empty-state--compact"><strong>No applications found.</strong><span>Applications for the selected role will appear here.</span></div>'}function Ht(e,t,a,o){const i=e.filter(j);return`<div class="careers-admin-top"><div><span class="careers-eyebrow">GIMS / Staff Careers</span><h1>Careers management</h1><p>Signed in as ${v((o==null?void 0:o.name)||(o==null?void 0:o.email)||"authorized staff")}.</p></div><div class="careers-admin-top-actions"><a class="button careers-button-outline" href="#/admin">Patient enquiry dashboard</a><a class="button careers-button-outline" href="#/careers">Public Careers</a><button class="button careers-button-danger" type="button" data-admin-logout>Log out</button></div></div>
  ${a?"":'<div class="careers-unavailable careers-unavailable--admin" role="alert"><strong>HR email service is not ready.</strong><span>New applications are disabled until the mail provider is available. Existing records remain visible.</span></div>'}
  <div class="careers-admin-stats"><div><span>Active roles</span><strong>${i.length}</strong></div><div><span>Total roles</span><strong>${e.length}</strong></div><div><span>Applications shown</span><strong>${t.length}</strong></div><div><span>HR mail</span><strong>${a?"Ready":"Unavailable"}</strong></div></div>
  <div class="careers-admin-grid"><section class="careers-admin-panel">${ze()}<div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Published and archived</span><h2>Job opportunities</h2></div><span class="careers-count-badge">${e.length}</span></div><div class="careers-admin-job-list" data-admin-job-list>${e.length?e.map(r=>Se(r,"admin")).join(""):'<div class="careers-empty-state"><strong>No jobs have been created.</strong><span>Add the first role above when HR is ready.</span></div>'}</div></section>
  <section class="careers-admin-panel careers-admin-applications-panel"><div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Inbox</span><h2>Applications</h2></div><select class="careers-filter" data-admin-application-filter aria-label="Filter applications by job"><option value="">All roles</option>${e.map(r=>`<option value="${q(r.id)}">${v(r.jobRole)}${r.deletedAt?" (Archived)":""}</option>`).join("")}</select></div><div data-admin-applications>${Et(t)}</div></section></div>`}async function z(e,t,a,o,i=""){const r=i?`?jobId=${encodeURIComponent(i)}`:"",[n,l]=await Promise.all([C("/api/admin/jobs"),C(`/api/admin/applications${r}`)]);if(!F(e,t,"admin"))return;const d=Array.isArray(n==null?void 0:n.jobs)?n.jobs:[],u=Array.isArray(l==null?void 0:l.applications)?l.applications:[];e._adminState={jobs:d,applications:u,csrfToken:a,user:o,mailReady:(l==null?void 0:l.mailReady)!==!1};const c=e.querySelector("[data-admin-careers-content]");c&&(c.hidden=!1,c.innerHTML=Ht(d,u,(l==null?void 0:l.mailReady)!==!1,o))}function Ge(e,t=null){const a=e.querySelector("[data-admin-job-form]");a&&(a.outerHTML=ze(t))}async function Tt(e,t){const a=e._adminState;if(!(a!=null&&a.csrfToken))return;const o=Object.fromEntries(new FormData(t).entries()),i={jobRole:String(o.jobRole||"").trim(),department:String(o.department||"").trim(),yearsOfExperience:String(o.yearsOfExperience||"").trim(),qualification:String(o.qualification||"").trim(),jobLocation:String(o.jobLocation||"").trim()},r=t.querySelector("[data-admin-job-status]"),n=t.querySelector('button[type="submit"]');if(Object.values(i).some(d=>!d)){r&&(r.textContent="Complete every job field before saving.");return}n.disabled=!0,r&&(r.textContent="Saving job…");const l=t.dataset.editingId;try{await C(l?`/api/admin/jobs/${encodeURIComponent(l)}`:"/api/admin/jobs",{method:l?"PUT":"POST",headers:Z(a.csrfToken),body:be(i)}),await z(e,V,a.csrfToken,a.user)}catch(d){r&&(r.textContent=`Could not save job: ${d.message}`),n.disabled=!1}}async function Gt(e,t){var i;const a=e._adminState,o=(i=a==null?void 0:a.jobs)==null?void 0:i.find(r=>String(r.id)===String(t));if(!(!o||!window.confirm(`Delete “${o.jobRole||"this job"}” from current openings? Application history will be preserved.`)))try{await C(`/api/admin/jobs/${encodeURIComponent(t)}`,{method:"DELETE",headers:Z(a.csrfToken)}),await z(e,V,a.csrfToken,a.user)}catch(r){const n=e.querySelector("[data-admin-job-list]");n&&n.insertAdjacentHTML("afterbegin",`<div class="careers-inline-error" role="alert">Could not delete this job: ${v(r.message)}</div>`)}}async function Lt(e,t,a){const o=e._adminState,i=o.applications.find(n=>String(n.id)===String(t)),r=(i==null?void 0:i.emailStatus)==="uncertain"||(i==null?void 0:i.emailStatus)==="sending";if(!(r&&!window.confirm("The earlier email may have reached HR. Confirm you have checked hr@gimshealth.org and it was NOT received before retrying. This prevents duplicate notifications."))){a.disabled=!0,a.textContent="Retrying…";try{const n=await C(`/api/admin/applications/${encodeURIComponent(t)}/retry-email`,{method:"POST",headers:Z(o.csrfToken),body:be({confirmUncertain:r})}),l=o.applications.find(c=>String(c.id)===String(t));l&&(l.emailStatus=n==null?void 0:n.emailStatus);const d=a.closest(".careers-application-row"),u=d==null?void 0:d.querySelector(".careers-mail-status");u&&(u.className=Be(n==null?void 0:n.emailStatus),u.textContent=we(n==null?void 0:n.emailStatus)),a.textContent=(n==null?void 0:n.emailStatus)==="sent"?"Email sent":"Retry email",a.disabled=(n==null?void 0:n.emailStatus)==="sent"}catch(n){a.textContent=`Retry failed: ${n.message}`,a.disabled=!1}}}async function jt(e){const t=e._adminState,a=e.querySelector("[data-admin-logout]");a&&(a.disabled=!0);try{await C("/api/auth/logout",{method:"POST",headers:Z(t==null?void 0:t.csrfToken)}),window.location.assign("/#/admin/careers")}catch(o){a&&(a.disabled=!1,a.textContent=`Log out failed: ${o.message}`)}}function Rt(e=document){var n;const t=ve(e,"[data-admin-careers-root]");if(!t)return;const a=++V;(n=t._adminAbortController)==null||n.abort();const o=new AbortController;t._adminAbortController=o;const i=t.querySelector("[data-admin-loading]"),r=async()=>{try{const l=await oe();if(!F(t,a,"admin"))return;if(!(l!=null&&l.authenticated)){t.innerHTML=`<section class="careers-admin-shell"><div class="container">${re("logged-out")}</div></section>`,ne(t);return}if(!l.authorized){t.innerHTML=`<section class="careers-admin-shell"><div class="container">${re("unauthorized",l.user)}</div></section>`,ne(t);return}const d=t.querySelector("[data-admin-careers-content]");i&&i.remove(),d&&(d.hidden=!1),await z(t,a,l.csrfToken,l.user)}catch(l){if(l.name==="AbortError"||!F(t,a,"admin"))return;t.innerHTML=`<section class="careers-admin-shell"><div class="container careers-inline-error" role="alert"><strong>Secure Careers access could not be checked.</strong><span>${v(l.message)}</span><button class="button button-small" data-admin-reload>Reload page</button></div></section>`}};t.addEventListener("click",async l=>{var s,f,y,w,S;if(l.target.closest("[data-admin-reload]"))return window.location.reload();const d=l.target.closest("[data-admin-edit]");if(d){const g=(f=(s=t._adminState)==null?void 0:s.jobs)==null?void 0:f.find(b=>String(b.id)===String(d.dataset.adminEdit));g&&(Ge(t,g),(y=t.querySelector("[data-admin-job-form]"))==null||y.scrollIntoView({behavior:"smooth",block:"center"}));return}if(l.target.closest("[data-admin-cancel-edit]")){Ge(t);return}const c=l.target.closest("[data-admin-delete]");if(c){await Gt(t,c.dataset.adminDelete);return}const p=l.target.closest("[data-admin-retry-email]");if(p){await Lt(t,p.dataset.adminRetryEmail,p);return}l.target.closest("[data-admin-logout]")&&await jt(t);const m=l.target.closest("[data-share-job]");if(m){const g=(S=(w=t._adminState)==null?void 0:w.jobs)==null?void 0:S.find(b=>{var x;return String(b.id)===String((x=m.closest("[data-job-id]"))==null?void 0:x.dataset.jobId)});if(g)try{Oe(g)}catch(b){const x=t.querySelector("[data-admin-job-list]");x&&x.insertAdjacentHTML("afterbegin",`<div class="careers-inline-error" role="alert">Poster sharing is unavailable: ${v(b.message)}</div>`)}}}),t.addEventListener("submit",async l=>{const d=l.target.closest("[data-admin-job-form]");d&&(l.preventDefault(),await Tt(t,d))}),t.addEventListener("change",async l=>{const d=l.target.closest("[data-admin-application-filter]");if(!(!d||!t._adminState))try{await z(t,a,t._adminState.csrfToken,t._adminState.user,d.value)}catch(u){const c=t.querySelector("[data-admin-applications]");c&&(c.innerHTML=`<div class="careers-inline-error" role="alert">Could not load applications: ${v(u.message)}</div>`)}}),r()}const H=[["General Medicine","Everyday care, chronic condition support, and thoughtful diagnosis.","01"],["Cardiology","Heart health, ECG review, and ongoing cardiovascular care.","02"],["OB-GYN","Respectful maternity and women’s health care across every life stage.","03"],["Pediatrics","Gentle, family-focused care for children and adolescents.","04"],["Physiotherapy","Practical recovery plans that help you move with confidence.","05"],["Surgery","Modern surgical planning, theatre care, and recovery support.","06"],["Oncology","Compassionate cancer care, treatment guidance, and ongoing support.","07"],["Radiology","Diagnostic imaging that helps clinicians see the next step clearly.","08"],["Internist","Whole-person adult medical care for complex and ongoing conditions.","09"],["Orthopedic","Focused care for bones, joints, muscles, and everyday movement.","10"]],Je="admin@gimshealth.org",se="info@gimshealth.org",Pt=Object.freeze(["24/7 Walk-In & Emergency Inquiry","General Consultation","Diagnostics & Lab","International Insurance / Billing","Corporate Health Services","Other"]),k=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Ot(){return'<main><section class="admin-shell"><div class="container"><div class="admin-top"><div><div class="eyebrow">GIMS / Staff workspace</div><h1>Patient enquiries</h1><p>Review saved Contact, Doctor, Laboratory and Scan enquiries.</p></div><div class="staff-actions"><a class="button button-outline" href="/admin/careers">Careers management</a><button class="button button-outline" id="admin-logout">Log out</button></div></div><section class="admin-panel"><div class="panel-heading"><h2>Enquiry inbox</h2><button type="button" class="button button-outline" data-enquiries-refresh>Refresh</button></div><p data-enquiries-status role="status" aria-live="polite">Loading saved enquiries…</p><div data-enquiries-list></div><div class="staff-actions"><button type="button" class="button button-outline" data-enquiries-previous disabled>Previous</button><button type="button" class="button button-outline" data-enquiries-next disabled>Next</button></div></section></div></section></main>'}function Dt(){const e=document.querySelector("[data-enquiries-list]");if(!e)return;const t=document.querySelector("[data-enquiries-status]"),a=document.querySelector("[data-enquiries-previous]"),o=document.querySelector("[data-enquiries-next]");let i=0,r=null,n="",l=0;const d=async(c,p={})=>{const m=await fetch(c,{credentials:"same-origin",...p,headers:{"Content-Type":"application/json","X-CSRF-Token":n,...p.headers}}),s=await m.json();if(!m.ok)throw new Error(s.error||"The request could not be completed.");return s};async function u(){const c=++l;t.textContent="Loading saved enquiries…";try{const p=await d("/api/auth/me");if(!p.authorized)throw new Error("Your session expired. Please sign in again.");n=p.csrfToken;const m=await d(`/api/admin/enquiries?offset=${i}`);if(!e.isConnected||c!==l)return;r=m.nextOffset,a.disabled=i===0,o.disabled=r===null,e.innerHTML=m.enquiries.length?m.enquiries.map(s=>`<article class="staff-enquiry" data-enquiry-id="${k(s.id)}"><div class="staff-enquiry-heading"><div><span class="eyebrow">${k(s.type)} · ${k(s.reference)}</span><h3>${k(s.fullName)}</h3><p>${k(s.mobile)}${s.email?` · ${k(s.email)}`:""}</p></div><label>Status<select data-enquiry-status aria-label="Enquiry status for ${k(s.reference)}">${["New","Contacted","Scheduled","Closed"].map(f=>`<option${f===s.status?" selected":""}>${f}</option>`).join("")}</select></label></div><p>${k(s.service)}${s.preferredDate?` · ${k(s.preferredDate)} · ${k(s.timeSlot)}`:""}</p><details><summary>View private enquiry details</summary><dl>${[["Date of birth",s.dob],["WhatsApp",s.whatsapp],["Referral source",s.referralSource],["Referrer",s.referrerName],["Organisation",s.referrerOrganization],["Message",s.details],["Recorded",s.createdAt]].filter(([,f])=>f).map(([f,y])=>`<dt>${k(f)}</dt><dd>${k(y)}</dd>`).join("")}</dl></details><div class="staff-actions"><span>Email status: ${k(s.emailStatus)}</span>${s.documentFilename?`<a class="button button-outline" href="/api/admin/enquiries/${encodeURIComponent(s.id)}/document" target="_blank" rel="noreferrer">Download ${k(s.documentFilename)}</a>`:""}${s.emailStatus!=="sent"?`<button type="button" class="button button-outline" data-retry-enquiry data-uncertain="${["sending","uncertain"].includes(s.emailStatus)}">Review / retry notification</button>`:""}</div></article>`).join(""):"<p>No saved enquiries found.</p>",t.textContent=`${m.total} saved enquiries. Showing ${m.enquiries.length?i+1:0}–${i+m.enquiries.length}.`}catch(p){e.isConnected&&c===l&&(t.textContent=p.message)}}e.addEventListener("change",async c=>{if(!c.target.matches("[data-enquiry-status]"))return;const p=c.target,m=p.closest("[data-enquiry-id]").dataset.enquiryId;p.disabled=!0;try{await d(`/api/admin/enquiries/${encodeURIComponent(m)}`,{method:"PATCH",body:JSON.stringify({status:p.value})}),t.textContent="Enquiry status saved."}catch(s){t.textContent=s.message}finally{p.disabled=!1}}),e.addEventListener("click",async c=>{const p=c.target.closest("[data-retry-enquiry]");if(!p)return;const m=p.dataset.uncertain==="true";if(!(m&&!window.confirm("Check the intended mailboxes first. Confirm the earlier notification was NOT received before retrying; it may already have been delivered."))){p.disabled=!0;try{await d(`/api/admin/enquiries/${encodeURIComponent(p.closest("[data-enquiry-id]").dataset.enquiryId)}/retry-email`,{method:"POST",body:JSON.stringify({confirmUncertain:m})}),await u()}catch(s){t.textContent=s.message,p.disabled=!1}}}),a.addEventListener("click",()=>{i=Math.max(0,i-50),u()}),o.addEventListener("click",()=>{r!==null&&(i=r,u())}),document.querySelector("[data-enquiries-refresh]").addEventListener("click",u),u()}const A={phone:"+231 880 148 888",whatsapp:"+231 770 333 111",email:"info@gimshealth.org",address:"Sophie Community, Beachside, Congo Town, Monrovia, Liberia"},J=`${A.phone} · ${A.whatsapp}`,U={facebook:"https://www.facebook.com/p/GIMS-Hospital-100082754211650/",instagram:"https://www.instagram.com/gimshospitalliberia/",whatsapp:"https://wa.me/231770333111"},$e=[["Operation Theatre","Modern sterile surgical suites, anesthesia workstations, and continuous vital monitoring.","OT"],["ICU Beds","24/7 critical care monitoring and a team prepared for complex patient needs.","ICU"],["Private Rooms","Comfortable, calm en-suite rooms for focused recovery and family reassurance.","PR"],["General Wards","Clean, spacious, well-ventilated wards designed around patient dignity.","GW"],["Emergency & Trauma","Immediate stabilization and urgent care, day or night.","ER"],["In-house Pharmacy","Reliable access to essential medicines, open 24/7.","RX"],["Ambulance & Triage Bay","A clear handoff from first response to the right care team.","AM"],["Wellness Suite","Preventive screening that makes staying well more actionable.","WS"],["Insurance Lounge","Direct-billing support and medical coordination for partners.","IN"]],Nt=[...$e.slice(0,6),["Medical Insurance Desk","Support with insurance enquiries, direct billing, and care coordination.","IN"]],Y=["Biochemistry","Hematology","Immunology","Microbiology","Virology","Blood Banking","Pathology","Rapid tests","Preventive health panels"],Ye=["Ultrasound","Echocardiogram","Doppler Test"],E=()=>{var t;return((t=window.location.hash)!=null&&t.startsWith("#/")?window.location.hash.slice(1):window.location.pathname||"/").split("?")[0].replace(/\/+$/,"")||"/"},Ft=e=>{window.history.pushState({},"",e),N(),window.scrollTo(0,0)},h=e=>({arrow:"↗",phone:"⌕",whatsapp:"◌",clock:"◷",shield:"✦",pulse:"∿",menu:"☰",close:"×",check:"✓"})[e]||"•",Ve=()=>'<a class="brand" href="#/" aria-label="GIMS Hospital home"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="GIMS Hospital" /></a>',Bt=(e=A.phone)=>`<a href="tel:+231880148888">${e}</a>`,Ut=(e="WhatsApp")=>`<a href="https://wa.me/231770333111" target="_blank" rel="noreferrer">${e}</a>`,Ze=(e,t="")=>`<span class="pill ${t}">${e}</span>`,Le={"General Medicine":'<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6M18.1 16.8v4.2M16 18.9h4.2"/>',Cardiology:'<path class="icon-fill" d="M12 20.8S4.1 16 4.1 9.7A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.9 1.9c0 6.3-7.9 11.1-7.9 11.1Z"/><path class="icon-line ecg-path" d="M3 12h3.2l1.5-3.1 2.1 6.2 2.1-4.2 1.3 2.1H21"/>',"OB-GYN":'<path class="icon-fill" d="M12 4.1a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4ZM8.2 14.5a3.8 3.8 0 0 1 7.6 0v5.4H8.2v-5.4Z"/><path class="icon-line" d="M12 10.5v4.4M9.4 17.5h5.2M17.2 13.8h2.3M18.4 12.7v2.2"/>',Pediatrics:'<path class="icon-fill" d="M12 4.1a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6.2 20.4a5.8 5.8 0 0 1 11.6 0H6.2Z"/><path class="icon-line" d="M9.5 8.7h.1M14.4 8.7h.1M9.4 10.2c1.6 1.1 3.6 1.1 5.2 0M5 6.2l1.7 1.2M19 6.2l-1.7 1.2"/>',Physiotherapy:'<path class="icon-fill" d="M15.1 4.6a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0ZM8.2 10.2l4.3 1.8 3.8-2.3 1.2 2-4.1 3.1-2.2-.8-1.4 6.2H7.3l2-7.3-3.2-1.4 1-2.1 1.1.5Z"/><path class="icon-line" d="M15.3 15.4 20 19.8M13.1 14l-3.8 4.4M17.4 7.1l2.7-2.2"/>',Surgery:'<path class="icon-fill" d="m5.1 18.2 8.5-8.5 2.1 2.1-8.5 8.5H5.1v-2.1ZM14.8 8.5l1.7-1.7 2.8 2.8-1.7 1.7-2.8-2.8Z"/><path class="icon-line" d="M16.8 4.4v4.1M14.8 6.4h4M4 12.7h4M6 10.7v4"/>',Oncology:'<path class="icon-line" d="M8.1 4.2c4.2 1.5 3.6 4.3 0 5.8s-4.2 4.3 0 5.8 4.2 4.3 0 5.8M15.9 4.2c-4.2 1.5-3.6 4.3 0 5.8s4.2 4.3 0 5.8-4.2 4.3 0 5.8M8.3 6.2h7.4M7.1 9.1h9.8M7.1 14.9h9.8M8.3 17.8h7.4"/><path class="icon-fill ribbon-fill" d="m5.1 5.1 3.4 2.7-1.2 4.1-2.2-1.7-2.2 1.7-1.2-4.1 3.4-2.7Z"/> ',Radiology:'<path class="icon-fill" d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3.2a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Z"/><path class="icon-line" d="M12 6.7v10.6M6.7 12h10.6"/>',Internist:'<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6"/>',Orthopedic:'<path class="icon-fill" d="M8.2 5.2a2.7 2.7 0 1 0-3.8 3.8l7.6 7.6a2.7 2.7 0 1 0 3.8-3.8L8.2 5.2Z"/><path class="icon-line" d="m14.1 5.1 2.2-2.2M17.4 7.3l2.2-2.2M5.9 16.7l-2.2 2.2M9.2 18.9 7 21.1"/>'},_t=e=>`<svg class="department-icon-svg" viewBox="0 0 24 24" role="img" aria-label="${e} icon" focusable="false">${Le[e]||Le["General Medicine"]}</svg>`,Wt=([e,t,a])=>`<article class="department-detail department-card"><a href="#/enquiry/doctor?department=${encodeURIComponent(e)}"><div class="department-accent"></div><div class="department-card-top"><span class="department-number">${a}</span><span class="department-watermark" aria-hidden="true"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="" /></span></div><div class="department-icon-badge">${_t(e)}</div><div class="department-card-content"><h2>${e}</h2><p>${t}</p><span class="department-card-link">Learn more <span class="department-arrow" aria-hidden="true">→</span></span></div></a></article>`;function le(e=E()){return`<div class="topline"><div class="container topline-inner"><span><span class="live-dot"></span> Open 24/7, 365 days</span><span class="topline-note">Trusted care in Monrovia, Liberia</span><span class="topline-contact">Emergency: ${J}</span></div></div>
  <header class="site-header"><div class="container nav-wrap">${Ve()}<nav class="main-nav" aria-label="Primary navigation">${[["/","Home"],["/about","About Us"],["/departments","Departments"],["/diagnostics","Diagnostics"],["/insurance","Insurance Desk"],["/facility","Facility"],["/news","News"],["/careers","Careers"],["/contact","Contact"]].map(([t,a])=>`<a class="${e===t?"active":""}" href="#${t}">${a}</a>`).join("")}</nav><div class="nav-actions"><a class="icon-link" href="tel:+231880148888" title="Call GIMS">${h("phone")}</a><a class="icon-link" href="https://wa.me/231770333111" target="_blank" rel="noreferrer" title="WhatsApp GIMS">${h("whatsapp")}</a><a class="button button-small" href="#/enquiry/doctor">Send an enquiry ${h("arrow")}</a></div><button class="mobile-menu" aria-label="Open menu">${h("menu")}</button></div></header>`}function ce(){return`<footer class="site-footer"><div class="container footer-grid"><div><div class="footer-brand">${Ve()}<p>Compassionate care. Close to home.</p></div><p class="muted">Gomez Institute of Medical Sciences is building a more accessible standard of care for Monrovia and Liberia.</p></div><div><div class="footer-label">Explore</div><a href="#/about">About GIMS</a><a href="#/departments">Our departments</a><a href="#/diagnostics">Advanced diagnostics</a><a href="#/insurance">Insurance Desk</a><a href="#/facility">Our facility</a></div><div><div class="footer-label">Patient desk</div><a href="#/enquiry/doctor">Doctor enquiry</a><a href="#/enquiry/labs">Labs enquiry</a><a href="#/enquiry/scan">Scan enquiry</a><a href="#/contact">Contact us</a></div><div><div class="footer-label">Reach us</div><p>${A.address}</p><p>${Bt()}<br/>${Ut(A.whatsapp)}<br/><a href="mailto:${A.email}">${A.email}</a></p><p class="muted">Open 24/7, 365 days</p><div class="footer-social-block"><div class="footer-label">Follow GIMS</div><div class="footer-social-links"><a href="${U.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${U.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${U.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a></div></div></div></div><div class="container footer-bottom"><span>© 2026 GIMS Hospital. Built for better access to care.</span><a href="#/admin">Staff workspace ↗</a></div></footer><div class="floating-actions"><a class="float-button whatsapp" href="${U.whatsapp}" target="_blank" rel="noreferrer"><span>${h("whatsapp")}</span><small>WhatsApp</small></a><a class="float-button call" href="tel:+231880148888"><span>${h("phone")}</span><small>24/7 Call</small></a></div>`}function T(e,t,a,o=""){return`<section class="page-intro"><div class="container intro-grid"><div><div class="eyebrow">${e}</div><h1>${t}</h1><p class="lede">${a}</p>${o}</div><div class="intro-aside">${Ze("GIMS / MONROVIA","blue")}<div class="aside-line"></div><span>Modern healthcare, close to home.</span></div></div></section>`}function ee(e,t,a,o=""){return`<div class="section-head"><div><div class="eyebrow">${e}</div><h2>${t}</h2></div><div class="section-head-copy"><p>${a}</p>${o}</div></div>`}function I(e="#/enquiry/doctor",t="Send an enquiry"){return`<div class="cta-row"><a class="button" href="${e}">${t} ${h("arrow")}</a><a class="text-link" href="#/contact">Talk to the patient desk ${h("arrow")}</a></div>`}const de={doctor:{kicker:"01 / Doctor enquiry",title:`Care across ${H.length} departments.`,copy:"From everyday medicine and heart health to women’s health, children’s care, rehabilitation, oncology, and surgery. Choose your department in the enquiry form, or ask our patient desk to guide you.",tags:H.map(([e])=>e),catalogueLabel:"Explore all departments",catalogueRoute:"#/departments",action:"Send a doctor enquiry",route:"#/enquiry/doctor"},labs:{kicker:"02 / Laboratory enquiry",title:`${Y.length} laboratory service categories.`,copy:"From routine blood tests to specialist testing and preventive screening. Explore the categories below and tell us which test you need. All testing is at GIMS Hospital; home sample collection is not available.",tags:[...Y],catalogueLabel:"Explore laboratory services",catalogueRoute:"#/diagnostics",action:"Send a labs enquiry",route:"#/enquiry/labs"},scan:{kicker:"03 / Scan enquiry",title:"Plan your imaging visit.",copy:"Choose your scan and preferred visit window. Our team will follow up with availability and preparation guidance.",tags:["Ultrasound","Echocardiogram","Doppler"],action:"Send a scan enquiry",route:"#/enquiry/scan"}};function Xe(e){const t=de[e]||de.doctor,a=t.catalogueRoute?`<a class="choice-catalogue-link" href="${t.catalogueRoute}">${t.catalogueLabel} ${h("arrow")}</a>`:"";return`<span class="choice-kicker">${t.kicker}</span><h3>${t.title}</h3><p>${t.copy}</p><div class="choice-tags">${t.tags.map(o=>`<span>${o}</span>`).join("")}</div>${a}<a class="button button-light choice-action" href="${t.route}">${t.action} ${h("arrow")}</a>`}const _={small:"/manus-storage/public/gims-hospital-exterior-640_b8b72eb1.webp",medium:"/manus-storage/public/gims-hospital-exterior-1024_629d210b.webp",large:"/manus-storage/public/gims-hospital-exterior-1680_f582e3e0.webp"};function zt(){return`<main class="home-page">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="pulse-mini">${h("pulse")}</span> Modern healthcare in Monrovia</div>
          <h1 class="hero-tagline">Compassionate care. <em>Close to home.</em></h1>
          <p class="hero-lede">GIMS Hospital brings trusted doctors, advanced diagnostics, and 24/7 support together in Congo Town.</p>
          <div class="cta-row hero-actions">
            <a class="button" href="#/enquiry/doctor">Appointment enquiry ${h("arrow")}</a>
            <a class="button button-outline" href="tel:+231880148888">Call the patient desk ${h("phone")}</a>
          </div>
          <a class="hero-whatsapp text-link" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">Prefer to message? WhatsApp GIMS ${h("arrow")}</a>
        </div>
        <figure class="hospital-photo" aria-labelledby="hospital-photo-caption">
          <div class="hospital-photo-topline"><span class="eyebrow">GIMS Hospital / Monrovia</span><span class="photo-open"><span class="photo-live-dot" aria-hidden="true"></span>Open 24/7</span></div>
          <div class="hospital-photo-frame">
            <picture><img src="${_.large}" srcset="${_.small} 640w, ${_.medium} 1024w, ${_.large} 1680w" sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1280px) 52vw, 640px" alt="GIMS Hospital's blue exterior in Monrovia, showing the hospital sign and main entrance" width="1680" height="944" loading="eager" decoding="async" fetchpriority="high" /></picture>
          </div>
          <figcaption id="hospital-photo-caption"><div><strong>Your hospital. Close to home.</strong><span>Sophie Community · Beachside · Congo Town</span></div><a href="#/contact">Find GIMS ${h("arrow")}</a></figcaption>
        </figure>
      </div>
      <div class="container hero-lower-row">
        <div class="hero-quick-links" aria-label="Quick patient actions">
          <a class="hero-quick-link" href="#/enquiry/doctor"><span>01</span><strong>Plan a visit</strong><small>Doctor appointment enquiry</small></a>
          <a class="hero-quick-link" href="#/diagnostics"><span>02</span><strong>Find a service</strong><small>Explore diagnostics</small></a>
          <a class="hero-quick-link" href="#/contact"><span>03</span><strong>Find GIMS</strong><small>Congo Town, Monrovia</small></a>
        </div>
        <div class="hero-footnote"><span>${h("shield")}</span><span>Patient-first care, every hour of every day.</span></div>
      </div>
    </section>
    <section class="section home-care-section" aria-labelledby="home-care-title">
      <div class="container">
        <aside class="hero-panel care-selector" aria-label="Choose a care service">
          <div class="care-selector-heading">
            <div class="hero-panel-top"><span class="eyebrow">Your care, coordinated</span>${Ze("24/7 EMERGENCY","coral")}</div>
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
            <div id="care-choice" class="care-choice" aria-live="polite" aria-atomic="true">${Xe("doctor")}</div>
            <div class="hero-panel-bottom"><div><strong>${J}</strong><span>24/7 emergency & patient desk</span></div><a href="tel:+231880148888" class="circle-arrow" aria-label="Call GIMS emergency contacts">${h("arrow")}</a></div>
          </div>
        </aside>
      </div>
    </section>
    <section class="trust-strip"><div class="container trust-items">${[["24/7","Emergency access"],[String($e.length),"Facility services"],[String(H.length),"Focused departments"],["Monrovia","Congo Town, Liberia"]].map(([e,t])=>`<div class="trust-item"><strong>${e}</strong><span>${t}</span></div>`).join("")}</div></section>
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
        ${ee("Why GIMS","Care that feels easier to navigate.","A connected hospital experience, shaped around clarity, access, and the person in front of us.")}
        <div class="value-grid home-value-grid">
          ${[["01","Patient-first care","Clear information and a welcoming team before, during, and after your visit."],["02","24/7 accessibility","A responsive hospital team when care cannot wait."],["03","Advanced diagnostics","Laboratory and imaging services that help care move forward."],["04","Compassionate team","Thoughtful clinical practice with dignity at every step."]].map(([e,t,a])=>`<div class="value-card"><span>${e}</span><h3>${t}</h3><p>${a}</p></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        ${ee("Our departments","Specialist care, with a human rhythm.","Explore focused departments and take the next step with the right team.",'<a class="text-link" href="#/departments">See all departments '+h("arrow")+"</a>")}
        <div class="department-grid home-departments">${H.map(([e,t,a])=>`<a class="department-card" href="#/enquiry/doctor?department=${encodeURIComponent(e)}"><span>${a}</span><strong>${e}</strong><p>${t}</p><span class="card-link">Doctor enquiry ${h("arrow")}</span></a>`).join("")}<a class="department-card" href="#/diagnostics"><span>LAB / SCAN</span><strong>Diagnostics</strong><p>Hospital-based laboratory testing and imaging for your next step in care.</p><span class="card-link">Explore diagnostics ${h("arrow")}</span></a></div>
      </div>
    </section>
    <section class="section soft"><div class="container split-section"><div>${ee("Care coordinates","More capability. Less distance.","From emergency stabilization to preventive screening, GIMS is designed to make the care journey feel more connected.")}${I("#/facility","Explore our facility")}</div><div class="coordinates-card"><div class="coordinate-header"><span class="eyebrow">At a glance</span><span class="status-chip"><span class="live-dot"></span> Ready</span></div><div class="coordinate-list">${Nt.map(([e,t,a])=>`<div class="coordinate-row"><span class="code">${a}</span><div><strong>${e}</strong><span>${t}</span></div>${h("arrow")}</div>`).join("")}</div></div></div></section>
    <section class="section diagnostics-band"><div class="container diagnostics-grid"><div><div class="eyebrow">Advanced diagnostics</div><h2>Answers that help care move forward.</h2><p>On-site laboratory and imaging services designed to support a clearer clinical picture.</p>${I("#/diagnostics","Explore diagnostics")}</div><div class="diag-list"><div><span>01 / Laboratory</span><strong>Biochemistry · Hematology · Pathology</strong></div><div><span>02 / Imaging</span><strong>Ultrasound · Echo · Doppler</strong></div></div></div></section>
    <section class="section"><div class="container split-section insurance-section"><div><div class="eyebrow">Insurance & corporate desk</div><h2>Care coordination that respects your cover.</h2><p>Our team supports direct billing and medical coordination for local and international partners.</p><a class="text-link" href="#/insurance">Talk to our insurance desk ${h("arrow")}</a></div><div class="insurance-list">${ae.map(e=>`<span>${e}</span>`).join("")}</div></div></section>
    <section class="section soft faq-section">
      <div class="container faq-layout">
        <div class="faq-intro"><div class="eyebrow">Before you visit</div><h2>A little clarity goes a long way.</h2><p>Helpful answers for planning your first visit.</p><a class="text-link" href="#/contact">Ask the patient desk ${h("arrow")}</a></div>
        <div class="faq-list">
          <details class="faq-item"><summary>Is an enquiry a confirmed appointment?<span class="faq-plus" aria-hidden="true">+</span></summary><p>No. An enquiry shares your preferred service, date, and time with GIMS. Our team follows up to coordinate your visit; your appointment is not confirmed by submitting the form.</p></details>
          <details class="faq-item"><summary>Where are lab tests conducted?<span class="faq-plus" aria-hidden="true">+</span></summary><p>All laboratory tests are conducted at GIMS Hospital in Sophie Community, Beachside, Congo Town. Home sample collection is not available.</p></details>
          <details class="faq-item"><summary>How do I contact GIMS for urgent care?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Use either emergency contact number: <a href="tel:+231880148888">+231 880 148 888</a> or <a href="tel:+231770333111">+231 770 333 111</a>. Do not wait for an online enquiry response for urgent care.</p></details>
          <details class="faq-item"><summary>Can you help with insurance?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Contact our insurance and corporate desk before your visit to discuss your cover and direct-billing coordination. Benefits and eligibility should be confirmed with your insurer.</p></details>
        </div>
      </div>
    </section>
    <section class="location-banner"><div class="container location-inner"><div><div class="eyebrow">Find your way to care</div><h2>Sophie Community, Beachside, Congo Town.</h2><p>${A.address}</p></div><div class="location-actions"><a class="button button-light" href="tel:+231880148888">Call ${h("arrow")}</a><a class="button button-ghost-light" href="https://wa.me/231770333111" target="_blank" rel="noreferrer">WhatsApp ${h("arrow")}</a><a class="button button-ghost-light" href="https://maps.google.com/?q=Sophie+Community+Beachside+Congo+Town+Monrovia+Liberia" target="_blank" rel="noreferrer">Directions ${h("arrow")}</a></div></div></section>
    <nav class="mobile-care-bar" aria-label="Quick patient contact"><a class="mobile-enquiry" href="#/enquiry/doctor"><span aria-hidden="true">${h("arrow")}</span>Enquire</a><a class="mobile-call" href="tel:+231880148888"><span aria-hidden="true">${h("phone")}</span>Call</a><a class="mobile-whatsapp" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${h("whatsapp")}</span>WhatsApp</a></nav>
  </main>`}function Jt(){return`<main class="about-page">
    ${T("About GIMS Hospital",'<span class="about-title-welcome">Welcome to </span><span class="about-title-hospital">GIMS Hospital</span><span class="about-title-promise"><span class="about-title-separator" aria-hidden="true"> - </span>Your Health, <em>Our Priority</em></span>',"At GIMS Hospital, we believe that exceptional healthcare is a fundamental right for everyone.",I("#/contact","Contact GIMS Hospital"))}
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
          <a class="button" href="#/contact">Contact GIMS Hospital ${h("arrow")}</a>
        </div>
      </div>
    </section>
  </main>`}function Yt(){return`<main>${T("Our departments","Focused expertise. One connected team.",`Explore the ${H.length} departments at GIMS Hospital and find the right care team for your next visit.`,I("#/enquiry/doctor","Doctor appointment enquiry"))}<section class="section departments-section"><div class="container"><div class="departments-section-intro"><div><div class="eyebrow">Our departments</div><h2>Care designed around the whole patient.</h2></div><p>From everyday care to specialist treatment, each GIMS department brings clinical focus and a human welcome.</p></div><div class="department-page-grid">${H.map(Wt).join("")}</div></div></section></main>`}function Vt(){return`<main>${T("Advanced diagnostics","Clearer answers, closer to home.","Our diagnostic services help doctors and patients make informed next steps, with testing conducted at GIMS Hospital.",I("#/enquiry/labs","Labs appointment enquiry"))}<section class="section"><div class="container diagnostics-detail"><div class="diagnostic-panel blue-panel"><div class="eyebrow">Part A / Laboratory services</div><h2>Laboratory Services</h2><p>From routine screening to specialist support, our laboratory team is here for hospital-based testing and dependable turnaround.</p><div class="tag-cloud">${Y.map(e=>`<span>${e}</span>`).join("")}</div><a class="button button-light" href="#/enquiry/labs">Labs appointment enquiry ${h("arrow")}</a></div><div class="diagnostic-panel slate-panel"><div class="eyebrow">Part B / Medical imaging</div><h2>Imaging & scans</h2><p>Plan your visit for ultrasound, echocardiogram, or Doppler testing. Our team will share preparation guidance after your enquiry.</p><div class="scan-list">${Ye.map((e,t)=>`<div><span>0${t+1}</span><strong>${e}</strong><small>Hospital visit · preparation shared by team</small></div>`).join("")}</div><a class="button" href="#/enquiry/scan">Scan appointment enquiry ${h("arrow")}</a></div></div></section><section class="section soft"><div class="container callout"><div><div class="eyebrow">Before your visit</div><h2>No home sample collection.</h2><p>All laboratory tests are conducted at GIMS Hospital, Sophie Community, Beachside, Congo Town, Monrovia. Send an enquiry and our team will help you prepare.</p></div><a class="text-link" href="#/contact">Ask the patient desk ${h("arrow")}</a></div></section></main>`}function Zt(){return`<main>${T("Our facility","Space designed for steady care.","A modern hospital environment for urgent moments, planned visits, recovery, and the everyday work of getting well.",I("#/contact","Ask about a facility service"))}<section class="section"><div class="container facility-grid">${$e.map(([e,t,a],o)=>`<article class="facility-card ${o<2?"featured":""}"><div class="facility-meta"><span>${a}</span><span>0${o+1}</span></div><h2>${e}</h2><p>${t}</p></article>`).join("")}</div></section></main>`}function Xt(){const e=[["Community health outreach","A closer look at how GIMS is working with communities around Monrovia to make preventive care more practical.","Community"],["Know your numbers","Small, consistent checks can make a meaningful difference. Explore our preventive wellness approach.","Awareness"],["Inside GIMS","A behind-the-scenes look at the people and systems preparing our hospital for the next patient.","Hospital life"]];return`<main>${T("News & updates","Useful news for healthier days.","Hospital updates, community outreach, and practical health awareness from the GIMS team.",I("#/contact","Talk to GIMS"))}<section class="section"><div class="container news-grid">${e.map(([t,a,o],i)=>`<article class="news-card"><div class="news-tag">${o} · 0${i+1}</div><h2>${t}</h2><p>${a}</p><a class="text-link" href="#/contact">Ask us about this ${h("arrow")}</a></article>`).join("")}</div></section></main>`}function Kt(){return qt()}function Qt(){const e="https://www.google.com/maps/dir/?api=1&destination=GIMS+Hospital+Sophie+Community+Beachside+Monrovia";return`<main>
    ${T("Contact GIMS Hospital","We’re Here When You Need Us","Reach out to GIMS Hospital for appointments, international insurance inquiries, corporate health services, or 24/7 Walk-In & Emergency Reception in Monrovia.",I("#/contact","Send a message"))}
    <section class="section contact-main-section">
      <div class="container contact-layout contact-layout-new">
        <div class="contact-details">
          <div class="contact-card contact-reception-card">
            <span class="contact-status"><span class="live-dot"></span> Open 24/7</span>
            <div class="eyebrow">Walk-in care</div>
            <h2>24/7 Walk-In & Emergency Reception</h2>
            <p>Our reception team is ready around the clock for walk-in care, outpatient support, diagnostics, and inpatient coordination.</p>
            <div class="contact-detail-list">
              <a class="contact-detail-row" href="tel:+231880148888"><span class="contact-detail-icon">⌕</span><span><small>Emergency contact numbers</small><strong>${J}</strong></span></a>
              <a class="contact-detail-row" href="https://wa.me/231770333111" target="_blank" rel="noreferrer"><span class="contact-detail-icon">◌</span><span><small>Emergency contact numbers</small><strong>${J}</strong></span></a>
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
          <div class="contact-map-actions"><a class="button" href="${e}" target="_blank" rel="noreferrer">Get Directions in Google Maps ${h("arrow")}</a><a class="button button-outline" href="https://wa.me/?text=Here%20is%20the%20Google%20Maps%20location%20for%20GIMS%20Hospital%20in%20Sophie%20Community%2C%20Beachside%2C%20Monrovia%3A%20https%3A%2F%2Fwww.google.com%2Fmaps%2Fsearch%2F%3Fapi%3D1%26query%3DGIMS%2BHospital%2BSophie%2BCommunity%2BBeachside%2BMonrovia" target="_blank" rel="noreferrer">Share Location via WhatsApp ${h("arrow")}</a></div>
          <div class="landmark-note"><span class="map-pin">+</span><div><strong>Landmark & Access Note</strong><p>Located in Sophie Community along the Beachside road in Congo Town. From Tubman Boulevard, turn toward the beachside at the Sophie junction and follow the signs to GIMS Hospital.</p></div></div>
        </div>
      </div>
    </section>
    <section class="section soft contact-inquiry-section"><div class="container contact-inquiry-wrap">
      <div class="contact-inquiry-intro"><div class="eyebrow">Quick inquiry</div><h2>Tell us how we can help.</h2>
        <p>Your enquiry will be recorded securely and its notification sent to ${Je}, with ${se} copied.</p>
        <p>For urgent care, call the hospital. Do not wait for an online enquiry response.</p>
      </div>
      <form class="contact-inquiry-form" id="contact-form" method="post" action="/api/contact/enquiries" enctype="multipart/form-data">
        <label>Full Name<input name="name" required maxlength="160" placeholder="Your full name" /></label>
        <label>Phone / WhatsApp Number<input name="phone" type="tel" required maxlength="60" placeholder="+231 77 033 3111" /></label>
        <label>Department / Inquiry Type<select name="service" required><option value="">Choose an inquiry type</option>${Pt.map(o=>`<option>${o}</option>`).join("")}</select></label>
        <label>Message<textarea name="message" maxlength="4000" placeholder="Tell us what you need"></textarea></label>
        <button class="button" type="submit">Send Message ${h("arrow")}</button><div class="form-status" aria-live="polite"></div>
      </form>
    </div></section>
    <nav class="contact-mobile-bar" aria-label="Quick contact actions"><a href="tel:+231770333111"><span>⌕</span>Call 24/7 Desk</a><a href="${e}" target="_blank" rel="noreferrer"><span>↗</span>Google Maps Directions</a></nav>
  </main>`}function te(e){const t={doctor:{title:"Doctor appointment enquiry",kicker:"Patient desk / Doctor",copy:"Tell us about the care you are looking for. This is an enquiry, not an instant confirmed booking.",field:`<label>Department<select name="service" required><option value="">Choose a department</option>${H.map(([r])=>`<option>${r}</option>`).join("")}</select></label>`,notes:"Enquiry details / symptoms (optional)",cta:"Send doctor enquiry"},labs:{title:"Labs appointment enquiry",kicker:"Patient desk / Laboratory",copy:"Plan your hospital laboratory visit. Attach a prescription or referral document if you have one, and our team will respond accordingly.",field:`<label>Lab service / category<select name="service" required><option value="">Choose a service</option>${Y.map(r=>`<option>${r}</option>`).join("")}</select></label>`,notes:"Additional notes (optional)",cta:"Send labs enquiry"},scan:{title:"Scan appointment enquiry",kicker:"Patient desk / Imaging",copy:"Choose your scan type and a preferred visit window. Attach a prescription or referral document if available, and our team will share preparation guidance.",field:`<label>Scan type<select name="service" required><option value="">Choose a scan</option>${Ye.map(r=>`<option>${r}</option>`).join("")}</select></label>`,notes:"Referring doctor / clinical notes (optional)",cta:"Send scan enquiry"}}[e],a=e!=="doctor",o=a?'<label>How were you referred?<select name="referralSource" required><option value="">Choose one</option><option>Doctor</option><option>Hospital</option><option>Clinic</option><option>Self-referred</option><option>Other</option></select></label><div class="referral-details full" hidden><label>Referring doctor / contact person<input name="referrerName" placeholder="Name, if applicable" /></label><label>Hospital / clinic name<input name="referrerOrganization" placeholder="Organization, if applicable" /></label></div>':"",i=a?'<label class="full">Upload prescription / referral document <input name="prescription" type="file" accept=".pdf,.jpg,.jpeg,.png" /><span class="field-help">Optional · PDF, JPG, JPEG, or PNG · max 8 MB</span></label>':"";return`<main><section class="form-page"><div class="container form-layout"><div class="form-aside"><div class="eyebrow">${t.kicker}</div><h1>${t.title}</h1><p>${t.copy}</p><div class="form-aside-note"><span>${h("shield")}</span><span>Your details stay with the GIMS patient desk. ${a?"Laboratory and Scans enquiries, including optional documents, are sent to admin@gimshealth.org.":"New Doctor enquiries are recorded securely on the server and notified to admin@gimshealth.org."}</span></div><a class="text-link" href="#/contact">Need help first? Talk to us ${h("arrow")}</a></div><form class="enquiry-form" id="enquiry-form" data-type="${e}" method="post" action="${a?"/api/diagnostics/enquiries":"/api/enquiries"}" enctype="multipart/form-data"><div class="form-header"><span>Step 1 / Your details</span><strong>Required fields are marked by the form.</strong></div><div class="form-grid"><label>Full name<input name="name" required placeholder="Your full name" /></label><label>Email ID<input name="email" type="email" required placeholder="you@example.com" /></label><label>Mobile number<div class="phone-input"><span>+231</span><input name="mobile" type="tel" required placeholder="880 148 888" /></div></label><label>WhatsApp number<div class="phone-input"><span>+231</span><input name="whatsapp" type="tel" required placeholder="770 333 111" /></div><span class="checkbox-row"><input id="same-whatsapp" type="checkbox" /> <span>Same as mobile number</span></span></label><label>Date of birth<input name="dob" type="date" required /></label>${t.field}<label>Preferred hospital visit date<input name="preferredDate" type="date" required /></label><label>Preferred time slot<select name="timeSlot" required><option value="">Choose a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>${o}${i}<label class="full">${t.notes}<textarea name="details" placeholder="Share any helpful context"></textarea></label></div><div class="form-footer"><span>This enquiry will be recorded securely and its notification sent to admin@gimshealth.org.</span><button class="button" type="submit">${t.cta} ${h("arrow")}</button></div><div class="form-status" aria-live="polite"></div></form></div></section></main>`}function je(e,t,a={}){const o=f=>String(f??"").replace(/[&<>"']/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[y]),i=(a==null?void 0:a.emailStatus)==="sent",r=t.type==="contact",n=r?Je:"admin@gimshealth.org",l=r?`${n}, with ${se} copied`:n,d={sent:"Email notification accepted by the mail provider. Inbox delivery is not confirmed here.",partial:"The mail provider accepted only part of the notification; delivery to both email addresses is not confirmed.",failed:"Email notification failed. Please contact the patient desk with your reference ID.",pending:"Email notification pending. Please contact the patient desk with your reference ID.",sending:"Email notification is in progress; delivery is not yet confirmed.",uncertain:"Email notification is unconfirmed. Please contact the patient desk with your reference ID."},u=d[a==null?void 0:a.emailStatus]||d.uncertain,c=i?`Your enquiry has been recorded. The mail provider accepted its notification for ${l}. Keep this reference ID for follow-up.`:r&&(a==null?void 0:a.emailStatus)==="partial"?`Your enquiry has been recorded, but the mail provider accepted only part of its notification. Notification to ${l} is not confirmed for both recipients. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.`:`Your enquiry has been recorded, but its email notification to ${l} is not confirmed. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.`,p=encodeURIComponent(`Hello GIMS Hospital, please help me follow up on my recorded enquiry. Reference: ${e}.`),m=`mailto:${n}?${r?`cc=${encodeURIComponent(se)}&`:""}subject=${encodeURIComponent(`GIMS enquiry ${e}`)}&body=${encodeURIComponent(`Please help me follow up on my recorded enquiry. Reference: ${e}.`)}`,s=String(t.name||"there").trim().split(/\s+/)[0]||"there";return`<main><section class="confirmation-page"><div class="container confirmation-card"><div class="success-mark">${h("check")}</div><div class="eyebrow">Enquiry recorded</div><h1>Thank you, ${o(s)}.</h1><p>${c}</p><div class="reference"><span>Reference ID</span><strong>${o(e)}</strong></div><div class="confirmation-actions"><a class="button" href="https://wa.me/231770333111?text=${p}" target="_blank" rel="noreferrer">Send via WhatsApp now ${h("arrow")}</a><a class="text-link" href="${o(m)}">Email the patient desk ${h("arrow")}</a><a class="text-link" href="#/">Back to GIMS home ${h("arrow")}</a></div><div class="small-note" role="status">${u} Opening Email or WhatsApp does not send a message; press Send in that app.</div></div></section></main>`}let L=!1,Re=0;function ea(){return L?Ot():It()}function pe(e){return e.replace(/href="#(\/[^"]*)"/g,'href="$1"')}function ta(e=!1){return`<main>${T(e?"Please try again":"Page not found",e?"Current opportunities are temporarily unavailable.":"We couldn’t find that page.",e?"Please try again later or email hr@gimshealth.org for careers enquiries.":"This address or job opening may have changed. Explore our services or contact the patient desk.",I("#/","Back to GIMS home"))}</main>`}function ue(e,t={}){const a=rt(e,t);document.title=a.title,document.head&&(document.head.querySelectorAll('meta[name="description"], meta[name="robots"], meta[name="keywords"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], title').forEach(o=>o.remove()),document.head.insertAdjacentHTML("beforeend",nt(a)))}async function N(){var o;const e=E(),t=++Re;if(L=!1,e==="/admin"){document.querySelector("#app").innerHTML='<main class="admin-login"><div class="admin-login-card"><p role="status">Checking staff access…</p></div></main>';try{const i=await fetch("/api/auth/me",{credentials:"same-origin"}),r=await i.json();L=!!(i.ok&&r.authorized)}catch{L=!1}if(t!==Re||E()!==e)return}let a=e==="/"?zt():e==="/about"?Jt():e==="/departments"?Yt():e==="/diagnostics"?Vt():e==="/insurance"?et():e==="/facility"?Zt():e==="/news"?Xt():e==="/careers"?Kt():e==="/contact"?Qt():e==="/enquiry/doctor"?te("doctor"):e==="/enquiry/labs"?te("labs"):e==="/enquiry/scan"?te("scan"):e==="/admin/careers"?At():e==="/admin"?ea():ta();document.querySelector("#app").innerHTML=e.startsWith("/admin")?a:pe(`${le()}${a}${ce()}`),ue(e),e==="/insurance"&&window.scrollTo(0,0),Ke(),e==="/careers"&&We(),e==="/admin/careers"&&Rt(),e==="/admin"&&!L&&ne(),e==="/admin"&&L&&(Dt(),(o=document.querySelector("#admin-logout"))==null||o.addEventListener("click",async()=>{try{const i=await(await fetch("/api/auth/me",{credentials:"same-origin"})).json();if(!(await fetch("/api/auth/logout",{method:"POST",headers:{"X-CSRF-Token":i.csrfToken},credentials:"same-origin"})).ok)throw new Error("Logout failed");N()}catch{window.alert("Unable to sign out. Reload the page and try again.")}}))}let G;function aa(){const e=document.querySelector(".home-page");document.body.classList.toggle("home-view",!!e),G==null||G.disconnect(),e&&(e.querySelectorAll("[data-care-type]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.careType;Object.hasOwn(de,a)&&(e.querySelectorAll("[data-care-type]").forEach(o=>{o.setAttribute("aria-pressed",String(o===t))}),e.querySelector("#care-choice").innerHTML=Xe(a))})}),!(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window))&&(G=new IntersectionObserver(t=>{t.forEach(a=>{a.isIntersecting&&(a.target.classList.add("is-visible"),G.unobserve(a.target))})},{threshold:.08}),e.querySelectorAll(".section > .container, .location-banner > .container").forEach(t=>{t.classList.add("reveal","reveal-pending"),G.observe(t)})))}function Ke(){var p;aa();const e=new URLSearchParams((p=window.location.hash)!=null&&p.startsWith("#/")?window.location.hash.split("?")[1]||"":window.location.search||"").get("department"),t=document.querySelector('#enquiry-form[data-type="doctor"] select[name="service"]');t&&H.some(([m])=>m===e)&&(t.value=e),document.querySelectorAll(".mobile-menu").forEach(m=>m.addEventListener("click",()=>{var s;return(s=document.querySelector(".main-nav"))==null?void 0:s.classList.toggle("open")})),document.querySelectorAll(".main-nav a").forEach(m=>m.addEventListener("click",()=>{var s;return(s=document.querySelector(".main-nav"))==null?void 0:s.classList.remove("open")}));const a=document.querySelector("#same-whatsapp"),o=document.querySelector('input[name="mobile"]'),i=document.querySelector('input[name="whatsapp"]');a&&o&&i&&a.addEventListener("change",()=>{i.value=a.checked?o.value:"",a.checked&&o.addEventListener("input",()=>{a.checked&&(i.value=o.value)})});const r=document.querySelector("#enquiry-form"),n=r==null?void 0:r.querySelector('select[name="referralSource"]'),l=r==null?void 0:r.querySelector(".referral-details"),d=()=>{if(!n||!l)return;const m=["Doctor","Hospital","Clinic"].includes(n.value);l.hidden=!m,l.querySelectorAll("input").forEach(s=>{s.required=m&&s.name==="referrerOrganization"})};n==null||n.addEventListener("change",d),d(),r&&r.addEventListener("submit",async m=>{var g,b;m.preventDefault();const s=r.dataset.type,f=r.querySelector(".form-status"),y=r.querySelector('button[type="submit"]'),w=Object.fromEntries(new FormData(r).entries());(g=r.dataset).submissionId||(g.submissionId=crypto.randomUUID());const S=new FormData(r);S.set("type",s),S.set("submissionId",r.dataset.submissionId),S.set("mobile",`+231 ${w.mobile||""}`.trim()),S.set("whatsapp",`+231 ${w.whatsapp||""}`.trim()),y.disabled=!0,f.className="form-status",f.textContent="Sending securely to the GIMS patient desk…";try{const x=s==="doctor"?"/api/enquiries":"/api/diagnostics/enquiries",xe=(b=S.get("prescription"))!=null&&b.size?await De(S,"prescription",Qe=>{f.textContent=Qe}):{body:S,headers:{}},ke=await fetch(x,{method:"POST",headers:{"X-GIMS-Request":"1",...xe.headers},body:xe.body,credentials:"same-origin"}),X=await ke.json();if(!ke.ok)throw new Error(X.error||"The enquiry could not be sent.");document.querySelector("#app").innerHTML=pe(`${le()}${je(X.reference,{...w,type:s},{emailStatus:X.emailStatus})}${ce()}`),ue(E(),{confirmation:!0}),window.scrollTo(0,0)}catch(x){f.className="form-status error",f.textContent=x.message||"The enquiry could not be sent. Please try again.",y.disabled=!1}});const u=document.querySelector("#general-form");u&&u.addEventListener("submit",m=>{m.preventDefault();const s=u.querySelector(".form-status");s.className="form-status success",s.textContent="Thanks — the patient desk will be in touch shortly.",u.reset()});const c=document.querySelector("#contact-form");c&&c.addEventListener("submit",async m=>{var S;m.preventDefault();const s=c.querySelector(".form-status"),f=c.querySelector('button[type="submit"]'),y=Object.fromEntries(new FormData(c).entries());(S=c.dataset).submissionId||(S.submissionId=crypto.randomUUID());const w=new FormData(c);w.set("type","contact"),w.set("submissionId",c.dataset.submissionId),f.disabled=!0,s.className="form-status",s.textContent="Sending securely to the GIMS patient desk…";try{const g=await fetch("/api/contact/enquiries",{method:"POST",headers:{"X-GIMS-Request":"1"},body:w,credentials:"same-origin"}),b=await g.json();if(!g.ok||typeof(b==null?void 0:b.reference)!="string"||!b.reference.trim())throw new Error((b==null?void 0:b.error)||"The enquiry could not be confirmed. Try again with this form; its submission reference is retained.");document.querySelector("#app").innerHTML=pe(`${le()}${je(b.reference,{...y,type:"contact"},{emailStatus:b.emailStatus})}${ce()}`),ue(E(),{confirmation:!0}),window.scrollTo(0,0)}catch(g){s.className="form-status error",s.textContent=g.message||"The enquiry could not be confirmed. Try again with this form; its submission reference is retained.",f.disabled=!1}}),document.querySelectorAll(".status-select").forEach(m=>m.addEventListener("change",()=>{const s=JSON.parse(localStorage.getItem("gimsEnquiries")||"[]");s[Number(m.dataset.enquiryIndex)].status=m.value,localStorage.setItem("gimsEnquiries",JSON.stringify(s))}))}if(typeof window<"u"){const e=()=>window.location.hash.startsWith("#/")?(window.history.replaceState({},"",window.location.hash.slice(1)),!0):!1;window.addEventListener("hashchange",()=>{e(),N()}),window.addEventListener("popstate",()=>{e(),N()}),document.addEventListener("click",a=>{if(a.defaultPrevented||a.button!==0||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey)return;const o=a.target.closest("a[href]");if(!o||o.target||o.hasAttribute("download"))return;const i=new URL(o.href,window.location.href);if(i.origin!==window.location.origin||!["http:","https:"].includes(i.protocol))return;const r=i.hash.startsWith("#/")?i.hash.slice(1).split("?")[0]:i.pathname;r!=="/careers"&&["/","/about","/departments","/diagnostics","/insurance","/facility","/news","/contact","/enquiry/doctor","/enquiry/labs","/enquiry/scan","/admin","/admin/careers"].includes(r)&&(i.hash&&!i.hash.startsWith("#/")||(a.preventDefault(),Ft(i.hash.startsWith("#/")?i.hash.slice(1):`${i.pathname}${i.search}`)))});const t=e();t&&E()==="/careers"?window.location.reload():!t&&!E().startsWith("/admin")&&document.querySelector("#app main")?(Ke(),E()==="/careers"&&We()):N()}
