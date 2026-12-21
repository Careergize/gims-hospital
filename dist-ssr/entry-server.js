const approvedInsuranceProviders = Object.freeze([
  "Cigna Global",
  "Omega",
  "Activa",
  "Medicare",
  "ICA",
  "AXA",
  "Henner",
  "NICOL"
]);
function insuranceDeskPage() {
  return `<main class="insurance-page">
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
          <div class="insurance-provider-count"><strong>${approvedInsuranceProviders.length}</strong><span>Approved medical<br/>insurance providers</span></div>
          <p>Confirm your specific policy and planned services with the desk before your visit.</p>
          <a class="text-link" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">Message GIMS on WhatsApp ↗</a>
        </aside>
      </div>
    </section>

    <section class="section insurance-providers" aria-labelledby="insurance-providers-title">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">Our approved providers</div><h2 id="insurance-providers-title">Approved medical insurance providers</h2></div><div class="section-head-copy"><p>GIMS Hospital works with the following approved providers. Coverage is policy-specific; our desk can help you check the arrangements for your planned care.</p></div></div>
        <div class="insurance-provider-grid">
          ${approvedInsuranceProviders.map((name) => `<article class="insurance-provider"><div class="insurance-provider-top"><span class="insurance-provider-mark" aria-hidden="true">✓</span><span class="insurance-provider-status">Approved provider</span></div><h3>${name}</h3></article>`).join("")}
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
  </main>`;
}
const SITE_ORIGIN = "https://www.gimshealth.org";
const SITE_NAME = "GIMS Hospital";
const SOCIAL_IMAGE = `${SITE_ORIGIN}/gims-social-preview-v1.png`;
const PUBLIC_PAGES = Object.freeze({
  "/": { title: "GIMS Hospital | 24/7 Healthcare in Monrovia, Liberia", description: "Visit GIMS Hospital in Congo Town, Monrovia for doctor consultations, laboratory tests, imaging and 24/7 emergency care. Contact our patient desk." },
  "/about": { title: "About GIMS Hospital | Patient-First Care in Monrovia", description: "Learn about GIMS Hospital, established in 2022 in Monrovia, Liberia. Meet our leadership and discover our commitment to compassionate, patient-first care." },
  "/departments": { title: "Medical Departments in Monrovia | GIMS Hospital", description: "Explore GIMS Hospital departments in Monrovia, including general medicine, cardiology, pediatrics, surgery and more. Ask our patient desk about your visit." },
  "/diagnostics": { title: "Laboratory Tests & Imaging in Monrovia | GIMS Hospital", description: "Find hospital-based laboratory tests, ultrasound, echocardiogram and Doppler services at GIMS Hospital in Monrovia. Enquire about preparation and availability." },
  "/insurance": { title: "Insurance Desk | GIMS Hospital", description: "Contact the GIMS Hospital Insurance Desk in Monrovia for help with cover checks, authorisation and billing enquiries. Coverage depends on your policy." },
  "/facility": { title: "Hospital Facilities & Emergency Care | GIMS Hospital", description: "Explore GIMS Hospital facilities in Monrovia, including surgical suites, ICU beds, private rooms, emergency care and an in-house pharmacy. Ask our team." },
  "/news": { title: "Hospital News & Community Updates | GIMS Hospital", description: "Read GIMS Hospital updates from Monrovia, Liberia, including community outreach, preventive health awareness and hospital life. Contact us to learn more." },
  "/careers": { title: "Healthcare Careers in Monrovia | GIMS Hospital", description: "Explore current healthcare job opportunities at GIMS Hospital in Monrovia, Liberia. View role requirements and contact our HR team at hr@gimshealth.org." },
  "/contact": { title: "Contact GIMS Hospital | Congo Town, Monrovia, Liberia", description: "Call GIMS Hospital on +231 880 148 888 or message +231 770 333 111. Find us in Sophie Community, Beachside, Congo Town, Monrovia. Open 24/7." },
  "/enquiry/doctor": { title: "Doctor Appointment Enquiry in Monrovia | GIMS Hospital", description: "Send a doctor appointment enquiry to GIMS Hospital in Monrovia. Choose a department and preferred visit time. Our team follows up; this is not a booking." },
  "/enquiry/labs": { title: "Laboratory Test Enquiry in Monrovia | GIMS Hospital", description: "Enquire about laboratory testing at GIMS Hospital in Congo Town, Monrovia. Share your preferred visit details. All tests take place at the hospital." },
  "/enquiry/scan": { title: "Ultrasound & Scan Enquiry in Monrovia | GIMS Hospital", description: "Enquire about ultrasound, echocardiogram or Doppler testing at GIMS Hospital in Monrovia. Our team follows up with availability and preparation guidance." }
});
const normalizePath = (path) => String(path || "/").replace(/\/+$/, "") || "/";
const escapeHtml$2 = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
function pageMetadata(path, { job, notFound = false, unavailable = false, confirmation: confirmation2 = false } = {}) {
  path = normalizePath(path);
  const privatePage = path === "/admin" || path.startsWith("/admin/");
  const page = PUBLIC_PAGES[path];
  const missing = notFound || !page && !privatePage;
  let title = (page == null ? void 0 : page.title) || "Staff Sign-In | GIMS Hospital";
  let description = (page == null ? void 0 : page.description) || "Secure staff access for GIMS Hospital.";
  let canonical = page ? `${SITE_ORIGIN}${path === "/" ? "/" : path}` : null;
  if (job && path === "/careers") {
    const role = String(job.jobRole || "Healthcare role").trim();
    title = `${role} | Careers at GIMS Hospital`;
    description = `Apply for ${role}${job.department ? ` in ${job.department}` : ""} at GIMS Hospital${job.jobLocation ? `, ${job.jobLocation}` : ", Monrovia, Liberia"}. View the requirements and contact HR at hr@gimshealth.org.`.slice(0, 160);
    canonical += `?job=${encodeURIComponent(job.id)}`;
  }
  if (missing) {
    title = "Page Not Found | GIMS Hospital";
    description = "This page or job opening is no longer available. Explore GIMS Hospital services or contact our patient desk for help.";
  }
  if (unavailable) {
    title = "Careers Temporarily Unavailable | GIMS Hospital";
    description = "Current job opportunities could not be loaded. Please try again later or contact the GIMS Hospital HR team at hr@gimshealth.org.";
  }
  if (confirmation2) {
    title = "Enquiry Recorded | GIMS Hospital";
    description = "Your enquiry has been recorded. Contact the GIMS patient desk for follow-up.";
  }
  if (privatePage || missing || unavailable || confirmation2) canonical = null;
  return { title, description, canonical, robots: privatePage || missing || unavailable || confirmation2 ? "noindex, nofollow" : "index, follow, max-image-preview:large", image: SOCIAL_IMAGE, siteName: SITE_NAME, type: "website" };
}
function renderHead(metadata) {
  const meta = (attribute, name, value) => `<meta ${attribute}="${name}" content="${escapeHtml$2(value)}" />`;
  return [
    `<title>${escapeHtml$2(metadata.title)}</title>`,
    meta("name", "description", metadata.description),
    meta("name", "robots", metadata.robots),
    meta("name", "keywords", "GIMS Hospital, Monrovia hospital, healthcare Liberia, Congo Town, medical services"),
    metadata.canonical ? `<link rel="canonical" href="${escapeHtml$2(metadata.canonical)}" />` : "",
    meta("property", "og:type", metadata.type),
    meta("property", "og:site_name", metadata.siteName),
    meta("property", "og:title", metadata.title),
    meta("property", "og:description", metadata.description),
    metadata.canonical ? meta("property", "og:url", metadata.canonical) : "",
    meta("property", "og:image", metadata.image),
    meta("property", "og:image:type", "image/png"),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", "GIMS Hospital — Gomez Institute of Medical Sciences"),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", metadata.title),
    meta("name", "twitter:description", metadata.description),
    meta("name", "twitter:image", metadata.image),
    meta("name", "twitter:image:alt", "GIMS Hospital — Gomez Institute of Medical Sciences")
  ].filter(Boolean).join("\n    ");
}
const LOGO_SRC = "/gims-logo.png";
const HR_EMAIL$1 = "hr@gimshealth.org";
const BRAND_DEEP = "#0B63A7";
const BRAND_CORAL = "#E85D56";
const STYLE_ID = "gims-job-poster-styles";
let activePoster = null;
const posterStyles = `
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
`;
function ensureStyles() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = posterStyles;
  document.head.appendChild(style);
}
function escapeHtml$1(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function asJob(job = {}) {
  return {
    id: String(job.id ?? ""),
    jobRole: String(job.jobRole ?? ""),
    department: String(job.department ?? ""),
    yearsOfExperience: String(job.yearsOfExperience ?? ""),
    qualification: String(job.qualification ?? ""),
    jobLocation: String(job.jobLocation ?? ""),
    applicationNote: String(job.applicationNote ?? "")
  };
}
function publicJobUrl(job) {
  return `${SITE_ORIGIN}/careers?job=${encodeURIComponent(job.id)}`;
}
function posterFileName(job) {
  const slug = job.id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "opening";
  return `gims-job-${slug}.png`;
}
function shareText(job, jobUrl) {
  return [
    "GIMS Hospital / We're hiring",
    `Job Role: ${job.jobRole}`,
    `Department: ${job.department}`,
    `Years of Experience: ${job.yearsOfExperience}`,
    `Qualification: ${job.qualification}`,
    `Job Location: ${job.jobLocation}`,
    `Application Note: ${job.applicationNote}`,
    `Apply: ${HR_EMAIL$1}`,
    `View this public job: ${jobUrl}`
  ].join("\n");
}
function posterMarkup(job, jobUrl) {
  const fields = [
    ["Job Role", job.jobRole, ""],
    ["Department", job.department, ""],
    ["Years of Experience", job.yearsOfExperience, ""],
    ["Qualification", job.qualification, ""],
    ["Job Location", job.jobLocation, ""],
    ["Application Note", job.applicationNote, "poster-field--wide"]
  ];
  return `<div class="gims-job-poster-export" aria-hidden="true">
    <div class="poster-top">
      <img class="poster-logo" src="${escapeHtml$1(LOGO_SRC)}" alt="GIMS Hospital" />
      <div class="poster-kicker">Careers at GIMS Hospital</div>
    </div>
    <div class="poster-content">
      <p class="poster-heading-label">GIMS Hospital</p>
      <h1>We're hiring</h1>
      <div class="poster-rule" aria-hidden="true"></div>
      <div class="poster-fields">
        ${fields.map(([label, value, className]) => `<div class="poster-field ${className}">
          <span class="poster-field-label">${escapeHtml$1(label)}</span>
          <span class="poster-field-value">${escapeHtml$1(value)}</span>
        </div>`).join("")}
      </div>
    </div>
    <div class="poster-footer">
      <div>
        <span class="poster-cta-label">Apply by email</span>
        <span class="poster-email">${escapeHtml$1(HR_EMAIL$1)}</span>
      </div>
      <div>
        <span class="poster-url-label">Public job listing</span>
        <span class="poster-url">${escapeHtml$1(jobUrl)}</span>
      </div>
    </div>
  </div>`;
}
function waitForImageDecode(image) {
  if (!image) return Promise.resolve(false);
  const waitForLoad = image.complete && image.naturalWidth > 0 ? Promise.resolve(true) : new Promise((resolve) => {
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      image.removeEventListener("load", onLoad);
      image.removeEventListener("error", onError);
      resolve(ok);
    };
    const onLoad = () => finish(true);
    const onError = () => finish(false);
    image.addEventListener("load", onLoad, { once: true });
    image.addEventListener("error", onError, { once: true });
  });
  return waitForLoad.then(async (loaded) => {
    if (!loaded || typeof image.decode !== "function") return loaded;
    try {
      await image.decode();
      return true;
    } catch {
      return image.naturalWidth > 0;
    }
  });
}
async function renderPng(exportNode) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas export is unavailable.");
  const fields = [...exportNode.querySelectorAll(".poster-field")].map((field) => ({
    label: field.querySelector(".poster-field-label").textContent,
    value: field.querySelector(".poster-field-value").textContent
  }));
  const wrap = (value, width, font) => {
    ctx.font = font;
    const lines = [];
    for (const paragraph of String(value).split(/\r?\n/)) {
      let line = "";
      for (const word of paragraph.split(/\s+/).filter(Boolean)) {
        if (ctx.measureText(word).width > width) {
          if (line) {
            lines.push(line);
            line = "";
          }
          for (const character of word) {
            if (line && ctx.measureText(line + character).width > width) {
              lines.push(line);
              line = "";
            }
            line += character;
          }
        } else if (line && ctx.measureText(line + " " + word).width > width) {
          lines.push(line);
          line = word;
        } else line += (line ? " " : "") + word;
      }
      lines.push(line);
    }
    return lines;
  };
  const plans = [];
  const plan = (field, x, y2, width, size = 30) => {
    const font = `${field.label === "Job Role" ? "700" : "400"} ${size}px Arial, Helvetica, sans-serif`;
    const lines = wrap(field.value, width, font);
    const lineHeight = Math.ceil(size * 1.38);
    plans.push({ ...field, x, y: y2, width, font, lines, lineHeight });
    return y2 + 35 + lines.length * lineHeight;
  };
  let y = plan(fields[0], 84, 360, 912, 54) + 46;
  y = Math.max(plan(fields[1], 84, y, 425), plan(fields[2], 570, y, 426)) + 42;
  y = plan(fields[3], 84, y, 912, 28) + 42;
  y = plan(fields[4], 84, y, 912) + 42;
  y = plan(fields[5], 84, y, 912, 26) + 60;
  const url = exportNode.querySelector(".poster-url").textContent;
  const urlLines = wrap(url, 912, "20px Arial, Helvetica, sans-serif");
  const footerHeight = 110 + urlLines.length * 28;
  canvas.height = Math.max(1350, y + footerHeight + 86);
  const footerY = Math.max(y, canvas.height - footerHeight - 70);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 1080, canvas.height);
  ctx.fillStyle = BRAND_DEEP;
  ctx.fillRect(0, 0, 760, 18);
  ctx.fillStyle = BRAND_CORAL;
  ctx.fillRect(760, 0, 320, 18);
  const logo2 = exportNode.querySelector(".poster-logo");
  if (!logo2.naturalWidth) throw new Error("The GIMS logo could not be loaded.");
  ctx.drawImage(logo2, 84, 70, 390, 390 * logo2.naturalHeight / logo2.naturalWidth);
  ctx.textBaseline = "top";
  ctx.fillStyle = "#627083";
  ctx.font = "700 17px Arial, Helvetica, sans-serif";
  ctx.fillText("CAREERS AT GIMS HOSPITAL", 84, 244);
  ctx.fillStyle = BRAND_DEEP;
  ctx.font = "700 76px Arial, Helvetica, sans-serif";
  ctx.fillText("WE'RE HIRING", 84, 278);
  for (const field of plans) {
    ctx.fillStyle = "#627083";
    ctx.font = "700 17px Arial, Helvetica, sans-serif";
    ctx.fillText(field.label.toUpperCase(), field.x, field.y);
    ctx.fillStyle = field.label === "Job Role" ? BRAND_DEEP : "#1E293B";
    ctx.font = field.font;
    field.lines.forEach((line, i) => ctx.fillText(line, field.x, field.y + 34 + i * field.lineHeight));
  }
  ctx.strokeStyle = "#D4E7EE";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, footerY - 24);
  ctx.lineTo(996, footerY - 24);
  ctx.stroke();
  ctx.fillStyle = "#627083";
  ctx.font = "700 17px Arial, Helvetica, sans-serif";
  ctx.fillText("APPLY ONLINE OR SEND YOUR CV TO", 84, footerY);
  ctx.fillStyle = BRAND_DEEP;
  ctx.font = "700 38px Arial, Helvetica, sans-serif";
  ctx.fillText(HR_EMAIL$1, 84, footerY + 30);
  ctx.fillStyle = "#31566C";
  ctx.font = "20px Arial, Helvetica, sans-serif";
  urlLines.forEach((line, i) => ctx.fillText(line, 84, footerY + 92 + i * 28));
  ctx.fillStyle = BRAND_DEEP;
  ctx.fillRect(0, canvas.height - 14, 760, 14);
  ctx.fillStyle = BRAND_CORAL;
  ctx.fillRect(760, canvas.height - 14, 320, 14);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("PNG export failed.")), "image/png"));
}
function canShareFile(file) {
  if (!file || typeof navigator === "undefined" || typeof navigator.share !== "function" || typeof navigator.canShare !== "function") return false;
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}
function setStatus(state, message, type = "info") {
  if (!state.statusNode || state.closed) return;
  state.statusNode.textContent = message;
  state.statusNode.dataset.state = type;
}
function downloadPoster(state) {
  if (!state.objectUrl || !state.file) {
    setStatus(state, "The poster is still preparing. Please try again when the preview is ready.", "error");
    return false;
  }
  try {
    const link = document.createElement("a");
    link.href = state.objectUrl;
    link.download = state.file.name || posterFileName(state.job);
    link.rel = "noopener";
    link.click();
    return true;
  } catch {
    setStatus(state, "Your browser could not start the download. Use the preview menu to save the image instead.", "error");
    return false;
  }
}
function copyText(text2) {
  if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    return navigator.clipboard.writeText(text2).catch(() => copyTextWithExecCommand(text2));
  }
  return copyTextWithExecCommand(text2);
}
function copyTextWithExecCommand(text2) {
  return new Promise((resolve, reject) => {
    const textarea = document.createElement("textarea");
    textarea.value = text2;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-10000px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      if (!document.execCommand("copy")) throw new Error("copy-command-failed");
      resolve();
    } catch (error) {
      reject(error);
    } finally {
      textarea.remove();
    }
  });
}
function openOutbound(state, url, name) {
  try {
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (opened) {
      setStatus(state, `Opened ${name}. Review the details before sharing; nothing was posted automatically.`);
      return;
    }
  } catch {
  }
  setStatus(state, `Your browser blocked ${name}. Use Download PNG or Copy caption + link, then open ${name} manually.`, "error");
}
function shareFile(state, { fallbackMessage, title = "Share poster" } = {}) {
  if (!state.file) {
    setStatus(state, "The poster is still preparing. Please try again when the preview is ready.", "error");
    return;
  }
  if (!canShareFile(state.file)) {
    downloadPoster(state);
    setStatus(state, fallbackMessage || "Native file sharing is unavailable here. The poster was downloaded; open your preferred app manually.", "info");
    return;
  }
  try {
    const result = navigator.share({
      files: [state.file],
      title,
      text: shareText(state.job, state.jobUrl)
    });
    Promise.resolve(result).then(() => {
      setStatus(state, "Opened sharing options. Choose an installed app; no post or delivery is automatic.");
    }).catch((error) => {
      if (error && error.name === "AbortError") {
        setStatus(state, "Sharing canceled.");
        return;
      }
      downloadPoster(state);
      setStatus(state, "Native sharing was unavailable in this frame. The poster was downloaded; open your preferred app manually.", "error");
    });
  } catch {
    downloadPoster(state);
    setStatus(state, "Native sharing is blocked by this browser or frame. The poster was downloaded; open your preferred app manually.", "error");
  }
}
function closePoster(state) {
  var _a, _b, _c;
  if (!state || state.closed) return;
  state.closed = true;
  document.removeEventListener("keydown", state.onKeyDown, true);
  (_a = state.backdrop) == null ? void 0 : _a.removeEventListener("click", state.onBackdropClick);
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  state.objectUrl = "";
  state.file = null;
  (_b = state.exportNode) == null ? void 0 : _b.remove();
  (_c = state.backdrop) == null ? void 0 : _c.remove();
  if (state.previousBodyOverflow !== null) document.body.style.overflow = state.previousBodyOverflow;
  if (activePoster === state) activePoster = null;
  if (state.returnFocus && typeof state.returnFocus.focus === "function" && document.contains(state.returnFocus)) {
    state.returnFocus.focus({ preventScroll: true });
  }
}
function focusableNodes(dialog) {
  return [...dialog.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
}
function createDialog(state) {
  const backdrop = document.createElement("div");
  backdrop.className = "gims-poster-backdrop";
  backdrop.dataset.gimsJobPoster = "true";
  backdrop.innerHTML = `<section class="gims-poster-dialog" role="dialog" aria-modal="true" aria-labelledby="gims-poster-title" aria-describedby="gims-poster-description" tabindex="-1">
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
  </section>`;
  const dialog = backdrop.querySelector(".gims-poster-dialog");
  const previewWrap = backdrop.querySelector(".gims-poster-preview-wrap");
  const preview = backdrop.querySelector(".gims-poster-preview");
  const previewStatus = backdrop.querySelector(".gims-poster-preview-status");
  const status = backdrop.querySelector(".gims-poster-status");
  const closeButton = backdrop.querySelector(".gims-poster-close");
  const buttons = [...backdrop.querySelectorAll("[data-poster-action]")];
  state.backdrop = backdrop;
  state.dialog = dialog;
  state.preview = preview;
  state.previewWrap = previewWrap;
  state.previewStatus = previewStatus;
  state.statusNode = status;
  const close = () => closePoster(state);
  closeButton.addEventListener("click", close);
  state.onBackdropClick = (event) => {
    if (event.target === backdrop) close();
  };
  backdrop.addEventListener("click", state.onBackdropClick);
  state.onKeyDown = (event) => {
    if (state.closed) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const focusables = focusableNodes(dialog);
    if (!focusables.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  document.addEventListener("keydown", state.onKeyDown, true);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.posterAction;
      if (action === "download") {
        if (downloadPoster(state)) setStatus(state, "Download started.");
        return;
      }
      if (action === "share") {
        shareFile(state);
        return;
      }
      if (action === "copy") {
        copyText(shareText(state.job, state.jobUrl)).then(() => {
          setStatus(state, "Caption and public job link copied.");
        }).catch(() => {
          setStatus(state, "Copy is unavailable in this browser. Select the public job link from the poster or use Download PNG.", "error");
        });
        return;
      }
      if (action === "whatsapp") {
        openOutbound(state, `https://wa.me/?text=${encodeURIComponent(state.shareText)}`, "WhatsApp");
        return;
      }
      if (action === "facebook") {
        openOutbound(state, `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(state.jobUrl)}`, "Facebook");
        return;
      }
      if (action === "instagram") {
        shareFile(state, {
          title: "GIMS Hospital job poster",
          fallbackMessage: "Instagram sharing is not available in this browser. The poster was downloaded; open Instagram manually and add the PNG to your post or story."
        });
      }
    });
  });
  state.returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  document.body.appendChild(backdrop);
  document.body.style.overflow = "hidden";
  closeButton.focus({ preventScroll: true });
}
async function preparePoster(state) {
  var _a;
  const exportNode = document.createElement("div");
  exportNode.innerHTML = posterMarkup(state.job, state.jobUrl);
  state.exportNode = exportNode.firstElementChild;
  document.body.appendChild(state.exportNode);
  const logoReady = await waitForImageDecode(state.exportNode.querySelector(".poster-logo"));
  if (state.closed) {
    state.exportNode.remove();
    return;
  }
  if (!logoReady) setStatus(state, "The logo could not be decoded, but the poster is still being prepared.", "error");
  try {
    const blob = await renderPng(state.exportNode);
    if (state.closed) return;
    if (!blob) throw new Error("png-render-empty");
    const fileName = posterFileName(state.job);
    state.file = typeof File === "function" ? new File([blob], fileName, { type: "image/png", lastModified: Date.now() }) : blob;
    state.objectUrl = URL.createObjectURL(blob);
    state.preview.src = state.objectUrl;
    state.preview.alt = `GIMS Hospital job poster for ${state.job.jobRole || "this opening"}`;
    state.preview.hidden = false;
    state.previewStatus.hidden = true;
    state.previewWrap.setAttribute("aria-busy", "false");
    state.buttons.forEach((button) => {
      button.disabled = false;
    });
    setStatus(state, "Poster ready. Choose Download PNG or a sharing option.");
  } catch {
    if (state.closed) return;
    state.previewWrap.setAttribute("aria-busy", "false");
    state.previewStatus.textContent = "The poster could not be rendered in this browser. Try reloading, then use the job link or contact the site administrator.";
    state.previewStatus.dataset.state = "error";
    setStatus(state, "PNG generation is unavailable here. The external link buttons remain available.", "error");
  } finally {
    (_a = state.exportNode) == null ? void 0 : _a.remove();
    state.exportNode = null;
  }
}
function openJobPoster(job) {
  if (typeof document === "undefined" || typeof window === "undefined") return null;
  if (activePoster) closePoster(activePoster);
  ensureStyles();
  const normalizedJob = asJob(job);
  const state = {
    job: normalizedJob,
    jobUrl: publicJobUrl(normalizedJob),
    shareText: "",
    backdrop: null,
    dialog: null,
    preview: null,
    previewWrap: null,
    previewStatus: null,
    statusNode: null,
    exportNode: null,
    file: null,
    objectUrl: "",
    returnFocus: null,
    previousBodyOverflow: document.body.style.overflow,
    closed: false,
    buttons: [],
    onKeyDown: null,
    onBackdropClick: null
  };
  state.shareText = shareText(normalizedJob, state.jobUrl);
  activePoster = state;
  createDialog(state);
  state.buttons = [...state.backdrop.querySelectorAll("[data-poster-action]")];
  state.ready = preparePoster(state);
  return { close: () => closePoster(state), ready: state.ready };
}
let backendPromise;
async function usesChunkedUploads() {
  backendPromise || (backendPromise = fetch("/api/backend", { credentials: "same-origin" }).then(async (response) => {
    if (!response.ok) return false;
    return (await response.json()).chunkedUploads === true;
  }));
  return backendPromise;
}
async function prepareSubmission(formData, kind, onProgress = () => {
}) {
  const key = kind === "cv" ? "cv" : "prescription";
  const file = formData.get(key);
  if (!(file instanceof File) || !file.size || !await usesChunkedUploads()) return { body: formData, headers: {} };
  const maximum = kind === "cv" ? 5 * 1024 * 1024 : 8 * 1024 * 1024;
  if (file.size > maximum) throw new Error(`The file must be ${kind === "cv" ? 5 : 8} MiB or smaller.`);
  const request = async (path, options) => {
    const response = await fetch(path, { credentials: "same-origin", ...options, headers: { "X-GIMS-Request": "1", ...options.headers } });
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("The upload service did not respond correctly. Please try again.");
    }
    if (!response.ok) throw new Error(result.error || "The private upload could not be completed.");
    return result;
  };
  onProgress("Preparing private upload…");
  const { token, chunkBytes } = await request("/api/uploads/start", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, filename: file.name, size: file.size })
  });
  if (!/^[a-f0-9]{64}$/.test(token || "") || chunkBytes !== 512 * 1024) throw new Error("Invalid upload service response.");
  for (let index = 0, offset = 0; offset < file.size; index++, offset += chunkBytes) {
    onProgress(`Uploading private file… ${Math.round(offset / file.size * 100)}%`);
    const chunk = file.slice(offset, offset + chunkBytes);
    try {
      await request(`/api/uploads/${token}/chunks/${index}`, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: chunk });
    } catch {
      await request(`/api/uploads/${token}/chunks/${index}`, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: chunk });
    }
  }
  const fields = Object.fromEntries([...formData.entries()].filter(([, value]) => typeof value === "string"));
  fields.uploadToken = token;
  onProgress("Recording your submission…");
  return { body: JSON.stringify(fields), headers: { "Content-Type": "application/json" } };
}
const HR_EMAIL = "hr@gimshealth.org";
const FIXED_APPLICATION_NOTE = "CVs can also be sent to hr@gimshealth.org";
const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/p/GIMS-Hospital-100082754211650/",
  instagram: "https://www.instagram.com/gimshospitalliberia/",
  whatsapp: "https://wa.me/231770333111"
};
const MAX_CV_SIZE = 5 * 1024 * 1024;
const CV_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const PUBLIC_RETURN_PATH = "#/admin/careers";
let publicMountToken = 0;
let adminMountToken = 0;
const escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const text = (value, fallback = "—") => {
  const clean = String(value ?? "").trim();
  return escapeHtml(clean || fallback);
};
const api = async (path, options = {}) => {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  const response = await fetch(path, { credentials: "same-origin", ...options, headers });
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  if (!response.ok) {
    const message = (payload == null ? void 0 : payload.message) || (payload == null ? void 0 : payload.error) || `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    error.payload = payload;
    throw error;
  }
  return payload;
};
const authMe = () => api("/api/auth/me");
const jsonBody = (value) => JSON.stringify(value);
const csrfHeaders = (csrfToken) => ({ "X-CSRF-Token": csrfToken || "" });
const currentHash = () => {
  var _a;
  return ((_a = window.location.hash) == null ? void 0 : _a.startsWith("#/")) ? window.location.hash.slice(1) : `${window.location.pathname || "/"}${window.location.search || ""}`;
};
const hashQuery = () => {
  const raw = currentHash().split("?")[1] || "";
  return new URLSearchParams(raw);
};
const isCurrent = (root, token, namespace = "public") => {
  const expectedToken = namespace === "admin" ? adminMountToken : publicMountToken;
  return token === expectedToken && Boolean(root && (root.isConnected || root === document || root === document.body));
};
const rootElement = (root, selector) => {
  var _a;
  if (root instanceof Element && root.matches(selector)) return root;
  return ((_a = root == null ? void 0 : root.querySelector) == null ? void 0 : _a.call(root, selector)) || null;
};
const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return text(value);
  return escapeHtml(new Intl.DateTimeFormat(void 0, { dateStyle: "medium" }).format(date));
};
const normalizeMailStatus = (status) => status === "accepted" ? "sent" : String(status || "").toLowerCase();
const mailStatusLabel = (status) => {
  const normalized = normalizeMailStatus(status);
  return normalized === "sent" ? "Sent" : normalized === "pending" ? "Pending" : normalized === "failed" ? "Failed" : normalized === "sending" ? "Sending" : normalized === "uncertain" ? "Check HR mailbox" : "Not confirmed";
};
const mailStatusClass = (status) => `careers-mail-status careers-mail-status--${normalizeMailStatus(status) || "unknown"}`;
const isActiveJob = (job) => Boolean(job && !job.deletedAt);
function logoMarkup() {
  return '<img class="careers-logo" src="/gims-logo.png" alt="GIMS Hospital" />';
}
function jobCard(job, context = "public") {
  const id = escapeHtml(job.id);
  const active = isActiveJob(job);
  const adminActions = context === "admin" ? `<div class="careers-job-actions">
    ${active ? `<button class="button button-small careers-button-outline" type="button" data-admin-edit="${id}">Edit</button><button class="button button-small careers-button-danger" type="button" data-admin-delete="${id}">Delete</button><button class="button button-small careers-button-outline" type="button" data-share-job="${id}">Share as Poster</button>` : '<span class="careers-archived-label">Archived</span>'}
  </div>` : "";
  const publicActions = context === "public" && active ? `<div class="careers-job-actions">
    <button class="button button-small" type="button" data-apply-job="${id}">Apply Now</button>
    <button class="button button-small careers-button-outline" type="button" data-share-job="${id}">Share as Poster</button>
  </div>` : "";
  return `<article class="careers-job-card${active ? "" : " careers-job-card--archived"}" data-job-id="${id}">
    <div class="careers-job-card-top"><span class="careers-job-index">${text(job.department || "GIMS")}</span>${active ? '<span class="careers-active-badge">Open</span>' : '<span class="careers-archived-badge">Archived</span>'}</div>
    <h3>${text(job.jobRole, "Role")}</h3>
    <dl class="careers-job-meta">
      <div><dt>Department</dt><dd>${text(job.department)}</dd></div>
      <div><dt>Years of Experience</dt><dd>${text(job.yearsOfExperience)}</dd></div>
      <div><dt>Qualification</dt><dd>${text(job.qualification)}</dd></div>
      <div><dt>Job Location</dt><dd>${text(job.jobLocation)}</dd></div>
    </dl>
    <p class="careers-job-note">${text(FIXED_APPLICATION_NOTE)}</p>
    ${adminActions}${publicActions}
  </article>`;
}
function publicJobOptions(jobs, selectedId = "") {
  const activeJobs = (jobs || []).filter(isActiveJob);
  return `<option value="">Select a role</option>${activeJobs.map((job) => `<option value="${escapeHtml(job.id)}" ${String(job.id) === String(selectedId) ? "selected" : ""}>${text(job.jobRole)}${job.department ? ` · ${text(job.department)}` : ""}</option>`).join("")}`;
}
function publicApplyForm(jobs = [], selectedId = "", mailReady = true) {
  const activeJobs = jobs.filter(isActiveJob);
  const disabled = !mailReady || !activeJobs.length;
  const availability = !mailReady ? `<div class="careers-unavailable" role="status"><strong>Applications are temporarily unavailable online.</strong><span>Please email <a href="mailto:${HR_EMAIL}">${HR_EMAIL}</a> with your CV while HR email service is being restored.</span></div>` : "";
  return `<section class="careers-apply-section" id="careers-apply" aria-labelledby="careers-apply-heading">
    <div class="careers-apply-intro"><span class="careers-eyebrow">Apply securely</span><h2 id="careers-apply-heading" tabindex="-1">Take the next step with GIMS.</h2><p>Complete the required fields and attach one PDF, DOC, or DOCX resume up to 5 MiB. Your application is sent securely to the GIMS HR team.</p>${availability}<p class="careers-apply-note">${FIXED_APPLICATION_NOTE}</p></div>
    <form class="careers-application-form" data-careers-application-form method="post" action="/api/careers/applications" enctype="multipart/form-data" novalidate>
      <div class="careers-form-grid">
        <label>Job Role<select name="jobId" required ${disabled ? "disabled" : ""} data-careers-job-select>${publicJobOptions(jobs, selectedId)}</select></label>
        <label>Full Name<input name="fullName" type="text" required autocomplete="name" ${disabled ? "disabled" : ""} /></label>
        <label>Email ID<input name="email" type="email" required autocomplete="email" ${disabled ? "disabled" : ""} /></label>
        <label>Contact Number<input name="contactNumber" type="tel" required autocomplete="tel" ${disabled ? "disabled" : ""} /></label>
        <label>Current Location<input name="currentLocation" type="text" required autocomplete="address-level2" ${disabled ? "disabled" : ""} /></label>
        <label class="careers-field-full">Upload Resume / CV<input name="cv" type="file" accept="${CV_ACCEPT}" required ${disabled ? "disabled" : ""} /><span class="careers-field-help">PDF, DOC, or DOCX · max 5 MiB</span></label>
        <label class="careers-honeypot" aria-hidden="true">Website<input name="website" type="text" tabindex="-1" autocomplete="off" /></label>
      </div>
      <input type="hidden" name="submissionId" value="" data-careers-submission-id />
      <div class="careers-form-footer"><p class="careers-form-status" data-careers-form-status tabindex="-1" aria-live="polite" aria-atomic="true"></p><button class="button" type="submit" ${disabled ? "disabled" : ""} data-careers-submit>${mailReady ? "Submit application" : "Online applications unavailable"}</button></div>
    </form>
  </section>`;
}
function careersPage(initialData) {
  var _a;
  const loaded = Array.isArray(initialData == null ? void 0 : initialData.jobs);
  const jobs = loaded ? initialData.jobs.filter(isActiveJob) : [];
  const selected = ((_a = initialData == null ? void 0 : initialData.job) == null ? void 0 : _a.id) || "";
  const listing = loaded ? jobs.length ? jobs.map((job) => jobCard(job)).join("") : '<div class="careers-empty-state"><strong>No current opportunities are listed.</strong><p>Please check back later or email hr@gimshealth.org.</p></div>' : '<div class="careers-loading" role="status">Loading current opportunities…</div>';
  return `<main class="careers-page" data-careers-root${loaded ? ` data-initial-jobs="${escapeHtml(JSON.stringify(jobs))}" data-mail-ready="${initialData.mailReady !== false}"` : ""}>
    <section class="careers-public-hero"><div class="container careers-public-hero-inner"><div><span class="careers-eyebrow">Careers at GIMS Hospital</span><h1>${(initialData == null ? void 0 : initialData.job) ? `${text(initialData.job.jobRole)} at GIMS Hospital` : "Current Opportunities at GIMS Hospital"}</h1><p>Join a thoughtful healthcare team helping make trusted care more accessible in Liberia.</p></div><div class="careers-hero-mark">${logoMarkup()}<span>People who care, working together.</span></div></div></section>
    <section class="careers-list-section"><div class="container"><div class="careers-section-heading"><div><span class="careers-eyebrow">Open roles</span><h2>Find your place on the team.</h2></div><p>Published roles show the Department, Job Role, Qualification, Years of Experience, and Job Location. If no role is shown, please check back later or email HR.</p></div><div class="careers-job-list" data-careers-job-list aria-live="polite" aria-busy="${!loaded}">${listing}</div></div></section>
    <div class="container careers-apply-mount" data-careers-apply-mount>${publicApplyForm(jobs, selected, loaded ? initialData.mailReady !== false : true)}</div>
    <section class="careers-contact-band"><div class="container careers-contact-grid"><div><span class="careers-eyebrow">Stay connected</span><h2>Questions about working at GIMS?</h2><p>Reach HR directly at <a href="mailto:${HR_EMAIL}">${HR_EMAIL}</a>.</p></div><div class="careers-social-links"><a href="${SOCIAL_LINKS.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${SOCIAL_LINKS.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a><a href="mailto:${HR_EMAIL}">Email HR ↗</a></div></div></section>
  </main>`;
}
function setPublicStatus(root, message, tone = "") {
  var _a;
  const status = root.querySelector("[data-careers-form-status]");
  if (!status) return;
  status.className = `careers-form-status${tone ? ` careers-form-status--${tone}` : ""}`;
  status.textContent = message;
  if (message) (_a = status.focus) == null ? void 0 : _a.call(status);
}
function setSelectedPublicJob(root, jobId, shouldFocus = true) {
  var _a;
  const select = root.querySelector("[data-careers-job-select]");
  if (!select) return;
  const option = [...select.options].find((item) => item.value === String(jobId));
  if (!option) return;
  select.value = option.value;
  (_a = root.querySelector("#careers-apply")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
  if (shouldFocus) window.setTimeout(() => select.focus(), 0);
}
function renderPublicJobs(root, jobs, mailReady) {
  const list = root.querySelector("[data-careers-job-list]");
  if (list) {
    list.setAttribute("aria-busy", "false");
    const activeJobs = jobs.filter(isActiveJob);
    list.innerHTML = activeJobs.length ? activeJobs.map((job) => jobCard(job)).join("") : '<div class="careers-empty-state"><strong>No current opportunities are published.</strong><span>Please check back later or email HR for general career enquiries.</span></div>';
  }
  const selected = hashQuery().get("job") || "";
  const applyMount = root.querySelector("[data-careers-apply-mount]");
  if (applyMount) applyMount.innerHTML = publicApplyForm(jobs, selected, mailReady);
}
async function submitApplication(root, form, mailReady) {
  var _a, _b;
  if (!mailReady) return;
  if (!form.reportValidity()) return;
  form.querySelector("[data-careers-form-status]");
  const submit = form.querySelector("[data-careers-submit]");
  const data = new FormData(form);
  const file = data.get("cv");
  const jobId = String(data.get("jobId") || "");
  if (!jobId) return setPublicStatus(root, "Choose a Job Role before submitting.", "error");
  if (!(file instanceof File) || !file.name) return setPublicStatus(root, "Upload your resume or CV before submitting.", "error");
  if (!/\.(pdf|doc|docx)$/i.test(file.name)) return setPublicStatus(root, "Upload a PDF, DOC, or DOCX file.", "error");
  if (file.size > MAX_CV_SIZE) return setPublicStatus(root, "Your resume or CV must be 5 MiB or smaller.", "error");
  if (String(data.get("website") || "").trim()) return setPublicStatus(root, "We could not submit this application. Please try again.", "error");
  const submissionId = String(data.get("submissionId") || crypto.randomUUID());
  form.querySelector("[data-careers-submission-id]").value = submissionId;
  data.set("submissionId", submissionId);
  submit.disabled = true;
  form.setAttribute("aria-busy", "true");
  setPublicStatus(root, "Submitting your application…");
  try {
    const prepared = await prepareSubmission(data, "cv", (message) => setPublicStatus(root, message));
    const response = await api("/api/careers/applications", { method: "POST", headers: { "X-GIMS-Request": "1", ...prepared.headers }, body: prepared.body });
    setPublicStatus(root, `Application received. Reference: ${response.reference || "received"}. Email status: ${mailStatusLabel(response.emailStatus)}.`, "success");
    form.reset();
    form.querySelector("[data-careers-submission-id]").value = "";
    form.querySelector("[data-careers-job-select]").value = jobId;
    (_b = (_a = root.querySelector("#careers-apply-heading")) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
  } catch (error) {
    setPublicStatus(root, `We could not submit your application: ${error.message}. Check the form and try again.`, "error");
  } finally {
    submit.disabled = false;
    form.removeAttribute("aria-busy");
  }
}
function bindCareersPage(root = document) {
  var _a;
  const mount = rootElement(root, "[data-careers-root]");
  if (!mount) return;
  const token = ++publicMountToken;
  const controller = new AbortController();
  (_a = mount._careersAbortController) == null ? void 0 : _a.abort();
  mount._careersAbortController = controller;
  const initialQueryJob = hashQuery().get("job") || "";
  const load = async () => {
    try {
      const initialJobs = mount.dataset.initialJobs;
      const payload = initialJobs ? { jobs: JSON.parse(initialJobs), mailReady: mount.dataset.mailReady === "true" } : await api("/api/careers/jobs", { signal: controller.signal });
      delete mount.dataset.initialJobs;
      delete mount.dataset.mailReady;
      if (!isCurrent(mount, token, "public")) return;
      const jobs = Array.isArray(payload == null ? void 0 : payload.jobs) ? payload.jobs : [];
      mount._careersJobs = jobs;
      renderPublicJobs(mount, jobs, (payload == null ? void 0 : payload.mailReady) !== false);
      if (initialQueryJob) setSelectedPublicJob(mount, initialQueryJob, false);
    } catch (error) {
      if (error.name === "AbortError" || !isCurrent(mount, token, "public")) return;
      const list = mount.querySelector("[data-careers-job-list]");
      if (list) {
        list.setAttribute("aria-busy", "false");
        list.innerHTML = `<div class="careers-error-state" role="alert"><strong>We couldn’t load current opportunities.</strong><span>${text(error.message, "Please refresh and try again, or email HR directly.")}</span><button class="button button-small" type="button" data-careers-retry>Try again</button></div>`;
      }
    }
  };
  mount.addEventListener("click", (event) => {
    var _a2;
    const apply = event.target.closest("[data-apply-job]");
    if (apply && mount.contains(apply)) {
      setSelectedPublicJob(mount, apply.dataset.applyJob);
      return;
    }
    const share = event.target.closest("[data-share-job]");
    if (share && mount.contains(share)) {
      const card = share.closest("[data-job-id]");
      const job = (_a2 = mount._careersJobs) == null ? void 0 : _a2.find((item) => String(item.id) === String(card == null ? void 0 : card.dataset.jobId));
      if (job) {
        try {
          openJobPoster(job);
        } catch (error) {
          setPublicStatus(mount, `Poster sharing is unavailable: ${error.message}`, "error");
        }
      }
      return;
    }
    if (event.target.closest("[data-careers-retry]")) load();
  });
  mount.addEventListener("submit", (event) => {
    var _a2;
    const form = event.target.closest("[data-careers-application-form]");
    if (!form) return;
    event.preventDefault();
    submitApplication(mount, form, ((_a2 = form.querySelector("[data-careers-submit]")) == null ? void 0 : _a2.disabled) === false);
  });
  mount._careersJobs = [];
  load().then(() => {
  });
  const originalInner = mount.querySelector("[data-careers-job-list]");
  if (originalInner) originalInner.dataset.careersLoadStarted = "true";
}
function authMessageCard() {
  return `<section class="careers-auth-card"><span class="careers-eyebrow">GIMS staff workspace</span>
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
  </section>`;
}
function adminLoginPage() {
  return `<main class="careers-admin-login-page" data-admin-login-root><div class="careers-admin-login-shell"><a class="careers-admin-brand" href="#/careers">${logoMarkup()}<span>GIMS Careers</span></a><div data-admin-login-message>${authMessageCard()}</div></div></main>`;
}
function adminCareersPage() {
  return `<main class="careers-admin-page" data-admin-careers-root><section class="careers-admin-shell"><div class="container"><div class="careers-admin-loading" data-admin-loading role="status" aria-live="polite">Checking secure staff access…</div><div data-admin-careers-content hidden></div></div></section></main>`;
}
function bindAdminLoginPage(root = document) {
  var _a;
  const mount = rootElement(root, "[data-admin-login-root]") || (((_a = root == null ? void 0 : root.querySelector) == null ? void 0 : _a.call(root, "[data-gims-login-form]")) ? root : null);
  if (!mount) return;
  mount.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-toggle-password]");
    if (!toggle) return;
    const input = toggle.parentElement.querySelector("input");
    const showing = input.type === "password";
    input.type = showing ? "text" : "password";
    toggle.textContent = showing ? "Hide" : "Show";
    toggle.setAttribute("aria-label", showing ? "Hide password" : "Show password");
  });
  mount.addEventListener("submit", async (event) => {
    const form = event.target.closest("[data-gims-login-form]");
    if (!form) return;
    event.preventDefault();
    if (form.dataset.busy || !form.reportValidity()) return;
    const values = new FormData(form), button = form.querySelector('button[type="submit"]'), status = form.querySelector("[data-admin-login-status]");
    form.dataset.busy = "1";
    button.disabled = true;
    status.textContent = "Signing in securely…";
    try {
      await api("/api/auth/login", { method: "POST", headers: { "X-GIMS-Request": "1" }, body: jsonBody({ email: String(values.get("email") || "").trim(), password: String(values.get("password") || "") }) });
      const me = await authMe();
      if (!me.authorized) throw new Error("Your browser did not keep the Admin session cookie. Open sign-in in a new tab and try again.");
      form.querySelector('input[name="password"]').value = "";
      if (window.location.hash === PUBLIC_RETURN_PATH) window.dispatchEvent(new HashChangeEvent("hashchange"));
      else window.location.hash = PUBLIC_RETURN_PATH;
    } catch (error) {
      status.textContent = error.message;
      status.focus();
    } finally {
      delete form.dataset.busy;
      button.disabled = false;
    }
  });
  authMe().then((me) => {
    if (!mount.isConnected) return;
    if (me.authorized) {
      if (window.location.hash !== PUBLIC_RETURN_PATH) window.location.hash = PUBLIC_RETURN_PATH;
    } else if (me.loginReady === false) {
      const status = mount.querySelector("[data-admin-login-status]");
      if (status) status.textContent = "Admin password setup is pending in the project’s secure configuration form.";
    }
  }).catch(() => {
  });
}
function adminJobForm(job = null) {
  const editing = Boolean(job);
  return `<form class="careers-admin-job-form" data-admin-job-form data-editing-id="${editing ? escapeHtml(job.id) : ""}">
    <div class="careers-admin-form-heading"><div><span class="careers-eyebrow">${editing ? "Edit opportunity" : "New opportunity"}</span><h2>${editing ? "Update this role." : "Add a current opening."}</h2></div>${editing ? '<button class="careers-text-button" type="button" data-admin-cancel-edit>Cancel</button>' : ""}</div>
    <div class="careers-form-grid">
      <label>Job Role<input name="jobRole" required value="${escapeHtml((job == null ? void 0 : job.jobRole) || "")}" /></label>
      <label>Department<input name="department" required value="${escapeHtml((job == null ? void 0 : job.department) || "")}" /></label>
      <label>Years of Experience<input name="yearsOfExperience" required value="${escapeHtml((job == null ? void 0 : job.yearsOfExperience) || "")}" /></label>
      <label>Qualification<input name="qualification" required value="${escapeHtml((job == null ? void 0 : job.qualification) || "")}" /></label>
      <label class="careers-field-full">Job Location<input name="jobLocation" required value="${escapeHtml((job == null ? void 0 : job.jobLocation) || "")}" /></label>
      <label class="careers-field-full">Application Note<input value="${FIXED_APPLICATION_NOTE}" readonly aria-readonly="true" /></label>
    </div>
    <div class="careers-form-footer"><p class="careers-form-status" data-admin-job-status tabindex="-1" aria-live="polite"></p><button class="button" type="submit">${editing ? "Save changes" : "Create job"}</button></div>
  </form>`;
}
function applicationsMarkup(applications = []) {
  if (!applications.length) return '<div class="careers-empty-state careers-empty-state--compact"><strong>No applications found.</strong><span>Applications for the selected role will appear here.</span></div>';
  return `<div class="careers-application-list">${applications.map((application) => {
    const status = normalizeMailStatus(application.emailStatus);
    const stale = status === "sending" && application.emailLockedAt && Date.now() - new Date(application.emailLockedAt).getTime() > 10 * 60 * 1e3;
    const retry = status === "failed" || status === "pending" || status === "uncertain" || stale ? `<button class="careers-text-button" type="button" data-admin-retry-email="${escapeHtml(application.id)}">${status === "uncertain" || stale ? "Review / retry email" : "Retry email"}</button>` : "";
    return `<article class="careers-application-row"><div><span class="careers-application-ref">${text(application.reference)} · ${text(application.jobRole)}</span><h3>${text(application.fullName)}</h3><p>${text(application.email)} · ${text(application.contactNumber)} · ${text(application.currentLocation)}</p><small>Submitted ${formatDate(application.createdAt)} · ${text(application.cvFilename)}${application.cvSize ? ` · ${text(application.cvSize)} bytes` : ""}</small></div><div class="careers-application-actions"><span class="${mailStatusClass(status)}">${mailStatusLabel(status)}</span><a class="careers-text-button" href="/api/admin/applications/${encodeURIComponent(application.id)}/cv" target="_blank" rel="noreferrer">Download CV</a>${retry}<small>${application.emailSentAt ? `Email update ${formatDate(application.emailSentAt)}` : "No email timestamp"}</small></div></article>`;
  }).join("")}</div>`;
}
function adminContentMarkup(jobs, applications, mailReady, user) {
  const activeJobs = jobs.filter(isActiveJob);
  return `<div class="careers-admin-top"><div><span class="careers-eyebrow">GIMS / Staff Careers</span><h1>Careers management</h1><p>Signed in as ${text((user == null ? void 0 : user.name) || (user == null ? void 0 : user.email) || "authorized staff")}.</p></div><div class="careers-admin-top-actions"><a class="button careers-button-outline" href="#/admin">Patient enquiry dashboard</a><a class="button careers-button-outline" href="#/careers">Public Careers</a><button class="button careers-button-danger" type="button" data-admin-logout>Log out</button></div></div>
  ${mailReady ? "" : `<div class="careers-unavailable careers-unavailable--admin" role="alert"><strong>HR email service is not ready.</strong><span>New applications are disabled until the mail provider is available. Existing records remain visible.</span></div>`}
  <div class="careers-admin-stats"><div><span>Active roles</span><strong>${activeJobs.length}</strong></div><div><span>Total roles</span><strong>${jobs.length}</strong></div><div><span>Applications shown</span><strong>${applications.length}</strong></div><div><span>HR mail</span><strong>${mailReady ? "Ready" : "Unavailable"}</strong></div></div>
  <div class="careers-admin-grid"><section class="careers-admin-panel">${adminJobForm()}<div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Published and archived</span><h2>Job opportunities</h2></div><span class="careers-count-badge">${jobs.length}</span></div><div class="careers-admin-job-list" data-admin-job-list>${jobs.length ? jobs.map((job) => jobCard(job, "admin")).join("") : '<div class="careers-empty-state"><strong>No jobs have been created.</strong><span>Add the first role above when HR is ready.</span></div>'}</div></section>
  <section class="careers-admin-panel careers-admin-applications-panel"><div class="careers-admin-panel-heading"><div><span class="careers-eyebrow">Inbox</span><h2>Applications</h2></div><select class="careers-filter" data-admin-application-filter aria-label="Filter applications by job"><option value="">All roles</option>${jobs.map((job) => `<option value="${escapeHtml(job.id)}">${text(job.jobRole)}${job.deletedAt ? " (Archived)" : ""}</option>`).join("")}</select></div><div data-admin-applications>${applicationsMarkup(applications)}</div></section></div>`;
}
async function loadAdminRecords(mount, token, csrfToken, user, jobId = "") {
  const query = jobId ? `?jobId=${encodeURIComponent(jobId)}` : "";
  const [jobsPayload, applicationsPayload] = await Promise.all([
    api("/api/admin/jobs"),
    api(`/api/admin/applications${query}`)
  ]);
  if (!isCurrent(mount, token, "admin")) return;
  const jobs = Array.isArray(jobsPayload == null ? void 0 : jobsPayload.jobs) ? jobsPayload.jobs : [];
  const applications = Array.isArray(applicationsPayload == null ? void 0 : applicationsPayload.applications) ? applicationsPayload.applications : [];
  mount._adminState = { jobs, applications, csrfToken, user, mailReady: (applicationsPayload == null ? void 0 : applicationsPayload.mailReady) !== false };
  const content = mount.querySelector("[data-admin-careers-content]");
  if (!content) return;
  content.hidden = false;
  content.innerHTML = adminContentMarkup(jobs, applications, (applicationsPayload == null ? void 0 : applicationsPayload.mailReady) !== false, user);
}
function replaceAdminForm(mount, job = null) {
  const form = mount.querySelector("[data-admin-job-form]");
  if (form) form.outerHTML = adminJobForm(job);
}
async function saveAdminJob(mount, form) {
  const state = mount._adminState;
  if (!(state == null ? void 0 : state.csrfToken)) return;
  const values = Object.fromEntries(new FormData(form).entries());
  const payload = {
    jobRole: String(values.jobRole || "").trim(),
    department: String(values.department || "").trim(),
    yearsOfExperience: String(values.yearsOfExperience || "").trim(),
    qualification: String(values.qualification || "").trim(),
    jobLocation: String(values.jobLocation || "").trim()
  };
  const status = form.querySelector("[data-admin-job-status]");
  const button = form.querySelector('button[type="submit"]');
  if (Object.values(payload).some((value) => !value)) {
    if (status) status.textContent = "Complete every job field before saving.";
    return;
  }
  button.disabled = true;
  if (status) status.textContent = "Saving job…";
  const id = form.dataset.editingId;
  try {
    await api(id ? `/api/admin/jobs/${encodeURIComponent(id)}` : "/api/admin/jobs", { method: id ? "PUT" : "POST", headers: csrfHeaders(state.csrfToken), body: jsonBody(payload) });
    await loadAdminRecords(mount, adminMountToken, state.csrfToken, state.user);
  } catch (error) {
    if (status) status.textContent = `Could not save job: ${error.message}`;
    button.disabled = false;
  }
}
async function archiveAdminJob(mount, id) {
  var _a;
  const state = mount._adminState;
  const job = (_a = state == null ? void 0 : state.jobs) == null ? void 0 : _a.find((item) => String(item.id) === String(id));
  if (!job || !window.confirm(`Delete “${job.jobRole || "this job"}” from current openings? Application history will be preserved.`)) return;
  try {
    await api(`/api/admin/jobs/${encodeURIComponent(id)}`, { method: "DELETE", headers: csrfHeaders(state.csrfToken) });
    await loadAdminRecords(mount, adminMountToken, state.csrfToken, state.user);
  } catch (error) {
    const list = mount.querySelector("[data-admin-job-list]");
    if (list) list.insertAdjacentHTML("afterbegin", `<div class="careers-inline-error" role="alert">Could not delete this job: ${text(error.message)}</div>`);
  }
}
async function retryEmail(mount, id, button) {
  const state = mount._adminState;
  const previous = state.applications.find((item) => String(item.id) === String(id));
  const uncertain = (previous == null ? void 0 : previous.emailStatus) === "uncertain" || (previous == null ? void 0 : previous.emailStatus) === "sending";
  if (uncertain && !window.confirm("The earlier email may have reached HR. Confirm you have checked hr@gimshealth.org and it was NOT received before retrying. This prevents duplicate notifications.")) return;
  button.disabled = true;
  button.textContent = "Retrying…";
  try {
    const payload = await api(`/api/admin/applications/${encodeURIComponent(id)}/retry-email`, { method: "POST", headers: csrfHeaders(state.csrfToken), body: jsonBody({ confirmUncertain: uncertain }) });
    const application = state.applications.find((item) => String(item.id) === String(id));
    if (application) application.emailStatus = payload == null ? void 0 : payload.emailStatus;
    const row = button.closest(".careers-application-row");
    const status = row == null ? void 0 : row.querySelector(".careers-mail-status");
    if (status) {
      status.className = mailStatusClass(payload == null ? void 0 : payload.emailStatus);
      status.textContent = mailStatusLabel(payload == null ? void 0 : payload.emailStatus);
    }
    button.textContent = (payload == null ? void 0 : payload.emailStatus) === "sent" ? "Email sent" : "Retry email";
    button.disabled = (payload == null ? void 0 : payload.emailStatus) === "sent";
  } catch (error) {
    button.textContent = `Retry failed: ${error.message}`;
    button.disabled = false;
  }
}
async function logoutAdmin(mount) {
  const state = mount._adminState;
  const button = mount.querySelector("[data-admin-logout]");
  if (button) button.disabled = true;
  try {
    await api("/api/auth/logout", { method: "POST", headers: csrfHeaders(state == null ? void 0 : state.csrfToken) });
    window.location.assign("/#/admin/careers");
  } catch (error) {
    if (button) {
      button.disabled = false;
      button.textContent = `Log out failed: ${error.message}`;
    }
  }
}
function bindAdminCareersPage(root = document) {
  var _a;
  const mount = rootElement(root, "[data-admin-careers-root]");
  if (!mount) return;
  const token = ++adminMountToken;
  (_a = mount._adminAbortController) == null ? void 0 : _a.abort();
  const controller = new AbortController();
  mount._adminAbortController = controller;
  const loading = mount.querySelector("[data-admin-loading]");
  const check = async () => {
    try {
      const me = await authMe();
      if (!isCurrent(mount, token, "admin")) return;
      if (!(me == null ? void 0 : me.authenticated)) {
        mount.innerHTML = `<section class="careers-admin-shell"><div class="container">${""}${authMessageCard("logged-out")}</div></section>`;
        bindAdminLoginPage(mount);
        return;
      }
      if (!me.authorized) {
        mount.innerHTML = `<section class="careers-admin-shell"><div class="container">${authMessageCard("unauthorized", me.user)}</div></section>`;
        bindAdminLoginPage(mount);
        return;
      }
      const content = mount.querySelector("[data-admin-careers-content]");
      if (loading) loading.remove();
      if (content) content.hidden = false;
      await loadAdminRecords(mount, token, me.csrfToken, me.user);
    } catch (error) {
      if (error.name === "AbortError" || !isCurrent(mount, token, "admin")) return;
      mount.innerHTML = `<section class="careers-admin-shell"><div class="container careers-inline-error" role="alert"><strong>Secure Careers access could not be checked.</strong><span>${text(error.message)}</span><button class="button button-small" data-admin-reload>Reload page</button></div></section>`;
    }
  };
  mount.addEventListener("click", async (event) => {
    var _a2, _b, _c, _d, _e;
    if (event.target.closest("[data-admin-reload]")) return window.location.reload();
    const edit = event.target.closest("[data-admin-edit]");
    if (edit) {
      const job = (_b = (_a2 = mount._adminState) == null ? void 0 : _a2.jobs) == null ? void 0 : _b.find((item) => String(item.id) === String(edit.dataset.adminEdit));
      if (job) {
        replaceAdminForm(mount, job);
        (_c = mount.querySelector("[data-admin-job-form]")) == null ? void 0 : _c.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    const cancel = event.target.closest("[data-admin-cancel-edit]");
    if (cancel) {
      replaceAdminForm(mount);
      return;
    }
    const archive = event.target.closest("[data-admin-delete]");
    if (archive) {
      await archiveAdminJob(mount, archive.dataset.adminDelete);
      return;
    }
    const retry = event.target.closest("[data-admin-retry-email]");
    if (retry) {
      await retryEmail(mount, retry.dataset.adminRetryEmail, retry);
      return;
    }
    if (event.target.closest("[data-admin-logout]")) await logoutAdmin(mount);
    const share = event.target.closest("[data-share-job]");
    if (share) {
      const job = (_e = (_d = mount._adminState) == null ? void 0 : _d.jobs) == null ? void 0 : _e.find((item) => {
        var _a3;
        return String(item.id) === String((_a3 = share.closest("[data-job-id]")) == null ? void 0 : _a3.dataset.jobId);
      });
      if (job) {
        try {
          openJobPoster(job);
        } catch (error) {
          const list = mount.querySelector("[data-admin-job-list]");
          if (list) list.insertAdjacentHTML("afterbegin", `<div class="careers-inline-error" role="alert">Poster sharing is unavailable: ${text(error.message)}</div>`);
        }
      }
    }
  });
  mount.addEventListener("submit", async (event) => {
    const form = event.target.closest("[data-admin-job-form]");
    if (!form) return;
    event.preventDefault();
    await saveAdminJob(mount, form);
  });
  mount.addEventListener("change", async (event) => {
    const filter = event.target.closest("[data-admin-application-filter]");
    if (!filter || !mount._adminState) return;
    try {
      await loadAdminRecords(mount, token, mount._adminState.csrfToken, mount._adminState.user, filter.value);
    } catch (error) {
      const target = mount.querySelector("[data-admin-applications]");
      if (target) target.innerHTML = `<div class="careers-inline-error" role="alert">Could not load applications: ${text(error.message)}</div>`;
    }
  });
  check();
}
const departments = [
  ["General Medicine", "Everyday care, chronic condition support, and thoughtful diagnosis.", "01"],
  ["Cardiology", "Heart health, ECG review, and ongoing cardiovascular care.", "02"],
  ["OB-GYN", "Respectful maternity and women’s health care across every life stage.", "03"],
  ["Pediatrics", "Gentle, family-focused care for children and adolescents.", "04"],
  ["Physiotherapy", "Practical recovery plans that help you move with confidence.", "05"],
  ["Surgery", "Modern surgical planning, theatre care, and recovery support.", "06"],
  ["Oncology", "Compassionate cancer care, treatment guidance, and ongoing support.", "07"],
  ["Radiology", "Diagnostic imaging that helps clinicians see the next step clearly.", "08"],
  ["Internist", "Whole-person adult medical care for complex and ongoing conditions.", "09"],
  ["Orthopedic", "Focused care for bones, joints, muscles, and everyday movement.", "10"]
];
const CONTACT_PRIMARY_EMAIL = "admin@gimshealth.org";
const CONTACT_COPY_EMAIL = "info@gimshealth.org";
const contactServices = Object.freeze([
  "24/7 Walk-In & Emergency Inquiry",
  "General Consultation",
  "Diagnostics & Lab",
  "International Insurance / Billing",
  "Corporate Health Services",
  "Other"
]);
const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
function enquiriesDashboard() {
  return `<main><section class="admin-shell"><div class="container"><div class="admin-top"><div><div class="eyebrow">GIMS / Staff workspace</div><h1>Patient enquiries</h1><p>Review saved Contact, Doctor, Laboratory and Scan enquiries.</p></div><div class="staff-actions"><a class="button button-outline" href="/admin/careers">Careers management</a><button class="button button-outline" id="admin-logout">Log out</button></div></div><section class="admin-panel"><div class="panel-heading"><h2>Enquiry inbox</h2><button type="button" class="button button-outline" data-enquiries-refresh>Refresh</button></div><p data-enquiries-status role="status" aria-live="polite">Loading saved enquiries…</p><div data-enquiries-list></div><div class="staff-actions"><button type="button" class="button button-outline" data-enquiries-previous disabled>Previous</button><button type="button" class="button button-outline" data-enquiries-next disabled>Next</button></div></section></div></section></main>`;
}
function bindEnquiriesDashboard() {
  const root = document.querySelector("[data-enquiries-list]");
  if (!root) return;
  const status = document.querySelector("[data-enquiries-status]");
  const previous = document.querySelector("[data-enquiries-previous]"), next = document.querySelector("[data-enquiries-next]");
  let offset = 0, nextOffset = null, csrfToken = "", sequence = 0;
  const request = async (path, options = {}) => {
    const response = await fetch(path, { credentials: "same-origin", ...options, headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken, ...options.headers } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "The request could not be completed.");
    return data;
  };
  async function load() {
    const current = ++sequence;
    status.textContent = "Loading saved enquiries…";
    try {
      const auth = await request("/api/auth/me");
      if (!auth.authorized) throw new Error("Your session expired. Please sign in again.");
      csrfToken = auth.csrfToken;
      const data = await request(`/api/admin/enquiries?offset=${offset}`);
      if (!root.isConnected || current !== sequence) return;
      nextOffset = data.nextOffset;
      previous.disabled = offset === 0;
      next.disabled = nextOffset === null;
      root.innerHTML = data.enquiries.length ? data.enquiries.map((item) => `<article class="staff-enquiry" data-enquiry-id="${escape(item.id)}"><div class="staff-enquiry-heading"><div><span class="eyebrow">${escape(item.type)} · ${escape(item.reference)}</span><h3>${escape(item.fullName)}</h3><p>${escape(item.mobile)}${item.email ? ` · ${escape(item.email)}` : ""}</p></div><label>Status<select data-enquiry-status aria-label="Enquiry status for ${escape(item.reference)}">${["New", "Contacted", "Scheduled", "Closed"].map((value) => `<option${value === item.status ? " selected" : ""}>${value}</option>`).join("")}</select></label></div><p>${escape(item.service)}${item.preferredDate ? ` · ${escape(item.preferredDate)} · ${escape(item.timeSlot)}` : ""}</p><details><summary>View private enquiry details</summary><dl>${[["Date of birth", item.dob], ["WhatsApp", item.whatsapp], ["Referral source", item.referralSource], ["Referrer", item.referrerName], ["Organisation", item.referrerOrganization], ["Message", item.details], ["Recorded", item.createdAt]].filter(([, value]) => value).map(([label, value]) => `<dt>${escape(label)}</dt><dd>${escape(value)}</dd>`).join("")}</dl></details><div class="staff-actions"><span>Email status: ${escape(item.emailStatus)}</span>${item.documentFilename ? `<a class="button button-outline" href="/api/admin/enquiries/${encodeURIComponent(item.id)}/document" target="_blank" rel="noreferrer">Download ${escape(item.documentFilename)}</a>` : ""}${item.emailStatus !== "sent" ? `<button type="button" class="button button-outline" data-retry-enquiry data-uncertain="${["sending", "uncertain"].includes(item.emailStatus)}">Review / retry notification</button>` : ""}</div></article>`).join("") : "<p>No saved enquiries found.</p>";
      status.textContent = `${data.total} saved enquiries. Showing ${data.enquiries.length ? offset + 1 : 0}–${offset + data.enquiries.length}.`;
    } catch (error) {
      if (root.isConnected && current === sequence) status.textContent = error.message;
    }
  }
  root.addEventListener("change", async (event) => {
    if (!event.target.matches("[data-enquiry-status]")) return;
    const control = event.target, id = control.closest("[data-enquiry-id]").dataset.enquiryId;
    control.disabled = true;
    try {
      await request(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ status: control.value }) });
      status.textContent = "Enquiry status saved.";
    } catch (error) {
      status.textContent = error.message;
    } finally {
      control.disabled = false;
    }
  });
  root.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-retry-enquiry]");
    if (!button) return;
    const uncertain = button.dataset.uncertain === "true";
    if (uncertain && !window.confirm("Check the intended mailboxes first. Confirm the earlier notification was NOT received before retrying; it may already have been delivered.")) return;
    button.disabled = true;
    try {
      await request(`/api/admin/enquiries/${encodeURIComponent(button.closest("[data-enquiry-id]").dataset.enquiryId)}/retry-email`, { method: "POST", body: JSON.stringify({ confirmUncertain: uncertain }) });
      await load();
    } catch (error) {
      status.textContent = error.message;
      button.disabled = false;
    }
  });
  previous.addEventListener("click", () => {
    offset = Math.max(0, offset - 50);
    load();
  });
  next.addEventListener("click", () => {
    if (nextOffset !== null) {
      offset = nextOffset;
      load();
    }
  });
  document.querySelector("[data-enquiries-refresh]").addEventListener("click", load);
  load();
}
const BRAND = {
  phone: "+231 880 148 888",
  whatsapp: "+231 770 333 111",
  email: "info@gimshealth.org",
  address: "Sophie Community, Beachside, Congo Town, Monrovia, Liberia"
};
const emergencyNumbers = `${BRAND.phone} · ${BRAND.whatsapp}`;
const SOCIALS = {
  facebook: "https://www.facebook.com/p/GIMS-Hospital-100082754211650/",
  instagram: "https://www.instagram.com/gimshospitalliberia/",
  whatsapp: "https://wa.me/231770333111"
};
const facilities = [
  ["Operation Theatre", "Modern sterile surgical suites, anesthesia workstations, and continuous vital monitoring.", "OT"],
  ["ICU Beds", "24/7 critical care monitoring and a team prepared for complex patient needs.", "ICU"],
  ["Private Rooms", "Comfortable, calm en-suite rooms for focused recovery and family reassurance.", "PR"],
  ["General Wards", "Clean, spacious, well-ventilated wards designed around patient dignity.", "GW"],
  ["Emergency & Trauma", "Immediate stabilization and urgent care, day or night.", "ER"],
  ["In-house Pharmacy", "Reliable access to essential medicines, open 24/7.", "RX"],
  ["Ambulance & Triage Bay", "A clear handoff from first response to the right care team.", "AM"],
  ["Wellness Suite", "Preventive screening that makes staying well more actionable.", "WS"],
  ["Insurance Lounge", "Direct-billing support and medical coordination for partners.", "IN"]
];
const careCoordinates = [
  ...facilities.slice(0, 6),
  ["Medical Insurance Desk", "Support with insurance enquiries, direct billing, and care coordination.", "IN"]
];
const labServices = ["Biochemistry", "Hematology", "Immunology", "Microbiology", "Virology", "Blood Banking", "Pathology", "Rapid tests", "Preventive health panels"];
const scanServices = ["Ultrasound", "Echocardiogram", "Doppler Test"];
const getPath = () => {
  var _a;
  const raw = ((_a = window.location.hash) == null ? void 0 : _a.startsWith("#/")) ? window.location.hash.slice(1) : window.location.pathname || "/";
  return raw.split("?")[0].replace(/\/+$/, "") || "/";
};
const navigate = (path) => {
  window.history.pushState({}, "", path);
  render();
  window.scrollTo(0, 0);
};
const icon = (name) => ({ arrow: "↗", phone: "⌕", whatsapp: "◌", clock: "◷", shield: "✦", pulse: "∿", menu: "☰", close: "×", check: "✓" })[name] || "•";
const logo = () => `<a class="brand" href="#/" aria-label="GIMS Hospital home"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="GIMS Hospital" /></a>`;
const phoneLink = (label = BRAND.phone) => `<a href="tel:+231880148888">${label}</a>`;
const whatsappLink = (label = "WhatsApp") => `<a href="https://wa.me/231770333111" target="_blank" rel="noreferrer">${label}</a>`;
const pill = (text2, tone = "") => `<span class="pill ${tone}">${text2}</span>`;
const departmentIcons = {
  "General Medicine": '<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6M18.1 16.8v4.2M16 18.9h4.2"/>',
  Cardiology: '<path class="icon-fill" d="M12 20.8S4.1 16 4.1 9.7A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.9 1.9c0 6.3-7.9 11.1-7.9 11.1Z"/><path class="icon-line ecg-path" d="M3 12h3.2l1.5-3.1 2.1 6.2 2.1-4.2 1.3 2.1H21"/>',
  "OB-GYN": '<path class="icon-fill" d="M12 4.1a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4ZM8.2 14.5a3.8 3.8 0 0 1 7.6 0v5.4H8.2v-5.4Z"/><path class="icon-line" d="M12 10.5v4.4M9.4 17.5h5.2M17.2 13.8h2.3M18.4 12.7v2.2"/>',
  Pediatrics: '<path class="icon-fill" d="M12 4.1a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM6.2 20.4a5.8 5.8 0 0 1 11.6 0H6.2Z"/><path class="icon-line" d="M9.5 8.7h.1M14.4 8.7h.1M9.4 10.2c1.6 1.1 3.6 1.1 5.2 0M5 6.2l1.7 1.2M19 6.2l-1.7 1.2"/>',
  Physiotherapy: '<path class="icon-fill" d="M15.1 4.6a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0ZM8.2 10.2l4.3 1.8 3.8-2.3 1.2 2-4.1 3.1-2.2-.8-1.4 6.2H7.3l2-7.3-3.2-1.4 1-2.1 1.1.5Z"/><path class="icon-line" d="M15.3 15.4 20 19.8M13.1 14l-3.8 4.4M17.4 7.1l2.7-2.2"/>',
  Surgery: '<path class="icon-fill" d="m5.1 18.2 8.5-8.5 2.1 2.1-8.5 8.5H5.1v-2.1ZM14.8 8.5l1.7-1.7 2.8 2.8-1.7 1.7-2.8-2.8Z"/><path class="icon-line" d="M16.8 4.4v4.1M14.8 6.4h4M4 12.7h4M6 10.7v4"/>',
  Oncology: '<path class="icon-line" d="M8.1 4.2c4.2 1.5 3.6 4.3 0 5.8s-4.2 4.3 0 5.8 4.2 4.3 0 5.8M15.9 4.2c-4.2 1.5-3.6 4.3 0 5.8s4.2 4.3 0 5.8-4.2 4.3 0 5.8M8.3 6.2h7.4M7.1 9.1h9.8M7.1 14.9h9.8M8.3 17.8h7.4"/><path class="icon-fill ribbon-fill" d="m5.1 5.1 3.4 2.7-1.2 4.1-2.2-1.7-2.2 1.7-1.2-4.1 3.4-2.7Z"/> ',
  Radiology: '<path class="icon-fill" d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3.2a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Z"/><path class="icon-line" d="M12 6.7v10.6M6.7 12h10.6"/>',
  Internist: '<path class="icon-fill" d="M12 3.5a3.5 3.5 0 0 1 3.5 3.5v1.2a4.6 4.6 0 0 1-9.2 0V7A3.5 3.5 0 0 1 12 3.5Z"/><path class="icon-line" d="M8.2 8.2H6.8a2.8 2.8 0 0 0-2.8 2.8v1.5M15.8 8.2h1.4a2.8 2.8 0 0 1 2.8 2.8v1.5M9.4 12.8v3.1a2.6 2.6 0 0 0 5.2 0v-3.1M12 18.5v2.7M9.2 21.2h5.6"/>',
  Orthopedic: '<path class="icon-fill" d="M8.2 5.2a2.7 2.7 0 1 0-3.8 3.8l7.6 7.6a2.7 2.7 0 1 0 3.8-3.8L8.2 5.2Z"/><path class="icon-line" d="m14.1 5.1 2.2-2.2M17.4 7.3l2.2-2.2M5.9 16.7l-2.2 2.2M9.2 18.9 7 21.1"/>'
};
const departmentIcon = (name) => `<svg class="department-icon-svg" viewBox="0 0 24 24" role="img" aria-label="${name} icon" focusable="false">${departmentIcons[name] || departmentIcons["General Medicine"]}</svg>`;
const departmentCard = ([name, copy, number]) => `<article class="department-detail department-card"><a href="#/enquiry/doctor?department=${encodeURIComponent(name)}"><div class="department-accent"></div><div class="department-card-top"><span class="department-number">${number}</span><span class="department-watermark" aria-hidden="true"><img src="/manus-storage/gims-logo_d8429eb3.png" alt="" /></span></div><div class="department-icon-badge">${departmentIcon(name)}</div><div class="department-card-content"><h2>${name}</h2><p>${copy}</p><span class="department-card-link">Learn more <span class="department-arrow" aria-hidden="true">→</span></span></div></a></article>`;
function header(path = getPath()) {
  return `<div class="topline"><div class="container topline-inner"><span><span class="live-dot"></span> Open 24/7, 365 days</span><span class="topline-note">Trusted care in Monrovia, Liberia</span><span class="topline-contact">Emergency: ${emergencyNumbers}</span></div></div>
  <header class="site-header"><div class="container nav-wrap">${logo()}<nav class="main-nav" aria-label="Primary navigation">${[["/", "Home"], ["/about", "About Us"], ["/departments", "Departments"], ["/diagnostics", "Diagnostics"], ["/insurance", "Insurance Desk"], ["/facility", "Facility"], ["/news", "News"], ["/careers", "Careers"], ["/contact", "Contact"]].map(([href, label]) => `<a class="${path === href ? "active" : ""}" href="#${href}">${label}</a>`).join("")}</nav><div class="nav-actions"><a class="icon-link" href="tel:+231880148888" title="Call GIMS">${icon("phone")}</a><a class="icon-link" href="https://wa.me/231770333111" target="_blank" rel="noreferrer" title="WhatsApp GIMS">${icon("whatsapp")}</a><a class="button button-small" href="#/enquiry/doctor">Send an enquiry ${icon("arrow")}</a></div><button class="mobile-menu" aria-label="Open menu">${icon("menu")}</button></div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="container footer-grid"><div><div class="footer-brand">${logo()}<p>Compassionate care. Close to home.</p></div><p class="muted">Gomez Institute of Medical Sciences is building a more accessible standard of care for Monrovia and Liberia.</p></div><div><div class="footer-label">Explore</div><a href="#/about">About GIMS</a><a href="#/departments">Our departments</a><a href="#/diagnostics">Advanced diagnostics</a><a href="#/insurance">Insurance Desk</a><a href="#/facility">Our facility</a></div><div><div class="footer-label">Patient desk</div><a href="#/enquiry/doctor">Doctor enquiry</a><a href="#/enquiry/labs">Labs enquiry</a><a href="#/enquiry/scan">Scan enquiry</a><a href="#/contact">Contact us</a></div><div><div class="footer-label">Reach us</div><p>${BRAND.address}</p><p>${phoneLink()}<br/>${whatsappLink(BRAND.whatsapp)}<br/><a href="mailto:${BRAND.email}">${BRAND.email}</a></p><p class="muted">Open 24/7, 365 days</p><div class="footer-social-block"><div class="footer-label">Follow GIMS</div><div class="footer-social-links"><a href="${SOCIALS.facebook}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Facebook">Facebook ↗</a><a href="${SOCIALS.instagram}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on Instagram">Instagram ↗</a><a href="${SOCIALS.whatsapp}" target="_blank" rel="noreferrer" aria-label="Follow GIMS Hospital on WhatsApp">WhatsApp ↗</a></div></div></div></div><div class="container footer-bottom"><span>© 2026 GIMS Hospital. Built for better access to care.</span><a href="#/admin">Staff workspace ↗</a></div></footer><div class="floating-actions"><a class="float-button whatsapp" href="${SOCIALS.whatsapp}" target="_blank" rel="noreferrer"><span>${icon("whatsapp")}</span><small>WhatsApp</small></a><a class="float-button call" href="tel:+231880148888"><span>${icon("phone")}</span><small>24/7 Call</small></a></div>`;
}
function pageIntro(kicker, title, copy, action = "") {
  return `<section class="page-intro"><div class="container intro-grid"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="lede">${copy}</p>${action}</div><div class="intro-aside">${pill("GIMS / MONROVIA", "blue")}<div class="aside-line"></div><span>Modern healthcare, close to home.</span></div></div></section>`;
}
function sectionHead(kicker, title, copy, action = "") {
  return `<div class="section-head"><div><div class="eyebrow">${kicker}</div><h2>${title}</h2></div><div class="section-head-copy"><p>${copy}</p>${action}</div></div>`;
}
function ctaRow(primary = "#/enquiry/doctor", label = "Send an enquiry") {
  return `<div class="cta-row"><a class="button" href="${primary}">${label} ${icon("arrow")}</a><a class="text-link" href="#/contact">Talk to the patient desk ${icon("arrow")}</a></div>`;
}
const careChoices = {
  doctor: {
    kicker: "01 / Doctor enquiry",
    title: `Care across ${departments.length} departments.`,
    copy: "From everyday medicine and heart health to women’s health, children’s care, rehabilitation, oncology, and surgery. Choose your department in the enquiry form, or ask our patient desk to guide you.",
    tags: departments.map(([name]) => name),
    catalogueLabel: "Explore all departments",
    catalogueRoute: "#/departments",
    action: "Send a doctor enquiry",
    route: "#/enquiry/doctor"
  },
  labs: {
    kicker: "02 / Laboratory enquiry",
    title: `${labServices.length} laboratory service categories.`,
    copy: "From routine blood tests to specialist testing and preventive screening. Explore the categories below and tell us which test you need. All testing is at GIMS Hospital; home sample collection is not available.",
    tags: [...labServices],
    catalogueLabel: "Explore laboratory services",
    catalogueRoute: "#/diagnostics",
    action: "Send a labs enquiry",
    route: "#/enquiry/labs"
  },
  scan: { kicker: "03 / Scan enquiry", title: "Plan your imaging visit.", copy: "Choose your scan and preferred visit window. Our team will follow up with availability and preparation guidance.", tags: ["Ultrasound", "Echocardiogram", "Doppler"], action: "Send a scan enquiry", route: "#/enquiry/scan" }
};
function careChoice(type) {
  const choice = careChoices[type] || careChoices.doctor;
  const catalogueLink = choice.catalogueRoute ? `<a class="choice-catalogue-link" href="${choice.catalogueRoute}">${choice.catalogueLabel} ${icon("arrow")}</a>` : "";
  return `<span class="choice-kicker">${choice.kicker}</span><h3>${choice.title}</h3><p>${choice.copy}</p><div class="choice-tags">${choice.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>${catalogueLink}<a class="button button-light choice-action" href="${choice.route}">${choice.action} ${icon("arrow")}</a>`;
}
const HOSPITAL_PHOTO = {
  small: "/manus-storage/public/gims-hospital-exterior-640_b8b72eb1.webp",
  medium: "/manus-storage/public/gims-hospital-exterior-1024_629d210b.webp",
  large: "/manus-storage/public/gims-hospital-exterior-1680_f582e3e0.webp"
};
function home() {
  return `<main class="home-page">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="pulse-mini">${icon("pulse")}</span> Modern healthcare in Monrovia</div>
          <h1 class="hero-tagline">Compassionate care. <em>Close to home.</em></h1>
          <p class="hero-lede">GIMS Hospital brings trusted doctors, advanced diagnostics, and 24/7 support together in Congo Town.</p>
          <div class="cta-row hero-actions">
            <a class="button" href="#/enquiry/doctor">Appointment enquiry ${icon("arrow")}</a>
            <a class="button button-outline" href="tel:+231880148888">Call the patient desk ${icon("phone")}</a>
          </div>
          <a class="hero-whatsapp text-link" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer">Prefer to message? WhatsApp GIMS ${icon("arrow")}</a>
        </div>
        <figure class="hospital-photo" aria-labelledby="hospital-photo-caption">
          <div class="hospital-photo-topline"><span class="eyebrow">GIMS Hospital / Monrovia</span><span class="photo-open"><span class="photo-live-dot" aria-hidden="true"></span>Open 24/7</span></div>
          <div class="hospital-photo-frame">
            <picture><img src="${HOSPITAL_PHOTO.large}" srcset="${HOSPITAL_PHOTO.small} 640w, ${HOSPITAL_PHOTO.medium} 1024w, ${HOSPITAL_PHOTO.large} 1680w" sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1280px) 52vw, 640px" alt="GIMS Hospital's blue exterior in Monrovia, showing the hospital sign and main entrance" width="1680" height="944" loading="eager" decoding="async" fetchpriority="high" /></picture>
          </div>
          <figcaption id="hospital-photo-caption"><div><strong>Your hospital. Close to home.</strong><span>Sophie Community · Beachside · Congo Town</span></div><a href="#/contact">Find GIMS ${icon("arrow")}</a></figcaption>
        </figure>
      </div>
      <div class="container hero-lower-row">
        <div class="hero-quick-links" aria-label="Quick patient actions">
          <a class="hero-quick-link" href="#/enquiry/doctor"><span>01</span><strong>Plan a visit</strong><small>Doctor appointment enquiry</small></a>
          <a class="hero-quick-link" href="#/diagnostics"><span>02</span><strong>Find a service</strong><small>Explore diagnostics</small></a>
          <a class="hero-quick-link" href="#/contact"><span>03</span><strong>Find GIMS</strong><small>Congo Town, Monrovia</small></a>
        </div>
        <div class="hero-footnote"><span>${icon("shield")}</span><span>Patient-first care, every hour of every day.</span></div>
      </div>
    </section>
    <section class="section home-care-section" aria-labelledby="home-care-title">
      <div class="container">
        <aside class="hero-panel care-selector" aria-label="Choose a care service">
          <div class="care-selector-heading">
            <div class="hero-panel-top"><span class="eyebrow">Your care, coordinated</span>${pill("24/7 EMERGENCY", "coral")}</div>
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
            <div id="care-choice" class="care-choice" aria-live="polite" aria-atomic="true">${careChoice("doctor")}</div>
            <div class="hero-panel-bottom"><div><strong>${emergencyNumbers}</strong><span>24/7 emergency & patient desk</span></div><a href="tel:+231880148888" class="circle-arrow" aria-label="Call GIMS emergency contacts">${icon("arrow")}</a></div>
          </div>
        </aside>
      </div>
    </section>
    <section class="trust-strip"><div class="container trust-items">${[["24/7", "Emergency access"], [String(facilities.length), "Facility services"], [String(departments.length), "Focused departments"], ["Monrovia", "Congo Town, Liberia"]].map(([num, label]) => `<div class="trust-item"><strong>${num}</strong><span>${label}</span></div>`).join("")}</div></section>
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
        ${sectionHead("Why GIMS", "Care that feels easier to navigate.", "A connected hospital experience, shaped around clarity, access, and the person in front of us.")}
        <div class="value-grid home-value-grid">
          ${[["01", "Patient-first care", "Clear information and a welcoming team before, during, and after your visit."], ["02", "24/7 accessibility", "A responsive hospital team when care cannot wait."], ["03", "Advanced diagnostics", "Laboratory and imaging services that help care move forward."], ["04", "Compassionate team", "Thoughtful clinical practice with dignity at every step."]].map(([n, title, copy]) => `<div class="value-card"><span>${n}</span><h3>${title}</h3><p>${copy}</p></div>`).join("")}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        ${sectionHead("Our departments", "Specialist care, with a human rhythm.", "Explore focused departments and take the next step with the right team.", '<a class="text-link" href="#/departments">See all departments ' + icon("arrow") + "</a>")}
        <div class="department-grid home-departments">${departments.map(([name, copy, n]) => `<a class="department-card" href="#/enquiry/doctor?department=${encodeURIComponent(name)}"><span>${n}</span><strong>${name}</strong><p>${copy}</p><span class="card-link">Doctor enquiry ${icon("arrow")}</span></a>`).join("")}<a class="department-card" href="#/diagnostics"><span>LAB / SCAN</span><strong>Diagnostics</strong><p>Hospital-based laboratory testing and imaging for your next step in care.</p><span class="card-link">Explore diagnostics ${icon("arrow")}</span></a></div>
      </div>
    </section>
    <section class="section soft"><div class="container split-section"><div>${sectionHead("Care coordinates", "More capability. Less distance.", "From emergency stabilization to preventive screening, GIMS is designed to make the care journey feel more connected.")}${ctaRow("#/facility", "Explore our facility")}</div><div class="coordinates-card"><div class="coordinate-header"><span class="eyebrow">At a glance</span><span class="status-chip"><span class="live-dot"></span> Ready</span></div><div class="coordinate-list">${careCoordinates.map(([title, copy, code]) => `<div class="coordinate-row"><span class="code">${code}</span><div><strong>${title}</strong><span>${copy}</span></div>${icon("arrow")}</div>`).join("")}</div></div></div></section>
    <section class="section diagnostics-band"><div class="container diagnostics-grid"><div><div class="eyebrow">Advanced diagnostics</div><h2>Answers that help care move forward.</h2><p>On-site laboratory and imaging services designed to support a clearer clinical picture.</p>${ctaRow("#/diagnostics", "Explore diagnostics")}</div><div class="diag-list"><div><span>01 / Laboratory</span><strong>Biochemistry · Hematology · Pathology</strong></div><div><span>02 / Imaging</span><strong>Ultrasound · Echo · Doppler</strong></div></div></div></section>
    <section class="section"><div class="container split-section insurance-section"><div><div class="eyebrow">Insurance & corporate desk</div><h2>Care coordination that respects your cover.</h2><p>Our team supports direct billing and medical coordination for local and international partners.</p><a class="text-link" href="#/insurance">Talk to our insurance desk ${icon("arrow")}</a></div><div class="insurance-list">${approvedInsuranceProviders.map((name) => `<span>${name}</span>`).join("")}</div></div></section>
    <section class="section soft faq-section">
      <div class="container faq-layout">
        <div class="faq-intro"><div class="eyebrow">Before you visit</div><h2>A little clarity goes a long way.</h2><p>Helpful answers for planning your first visit.</p><a class="text-link" href="#/contact">Ask the patient desk ${icon("arrow")}</a></div>
        <div class="faq-list">
          <details class="faq-item"><summary>Is an enquiry a confirmed appointment?<span class="faq-plus" aria-hidden="true">+</span></summary><p>No. An enquiry shares your preferred service, date, and time with GIMS. Our team follows up to coordinate your visit; your appointment is not confirmed by submitting the form.</p></details>
          <details class="faq-item"><summary>Where are lab tests conducted?<span class="faq-plus" aria-hidden="true">+</span></summary><p>All laboratory tests are conducted at GIMS Hospital in Sophie Community, Beachside, Congo Town. Home sample collection is not available.</p></details>
          <details class="faq-item"><summary>How do I contact GIMS for urgent care?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Use either emergency contact number: <a href="tel:+231880148888">+231 880 148 888</a> or <a href="tel:+231770333111">+231 770 333 111</a>. Do not wait for an online enquiry response for urgent care.</p></details>
          <details class="faq-item"><summary>Can you help with insurance?<span class="faq-plus" aria-hidden="true">+</span></summary><p>Contact our insurance and corporate desk before your visit to discuss your cover and direct-billing coordination. Benefits and eligibility should be confirmed with your insurer.</p></details>
        </div>
      </div>
    </section>
    <section class="location-banner"><div class="container location-inner"><div><div class="eyebrow">Find your way to care</div><h2>Sophie Community, Beachside, Congo Town.</h2><p>${BRAND.address}</p></div><div class="location-actions"><a class="button button-light" href="tel:+231880148888">Call ${icon("arrow")}</a><a class="button button-ghost-light" href="https://wa.me/231770333111" target="_blank" rel="noreferrer">WhatsApp ${icon("arrow")}</a><a class="button button-ghost-light" href="https://maps.google.com/?q=Sophie+Community+Beachside+Congo+Town+Monrovia+Liberia" target="_blank" rel="noreferrer">Directions ${icon("arrow")}</a></div></div></section>
    <nav class="mobile-care-bar" aria-label="Quick patient contact"><a class="mobile-enquiry" href="#/enquiry/doctor"><span aria-hidden="true">${icon("arrow")}</span>Enquire</a><a class="mobile-call" href="tel:+231880148888"><span aria-hidden="true">${icon("phone")}</span>Call</a><a class="mobile-whatsapp" href="https://wa.me/231770333111" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${icon("whatsapp")}</span>WhatsApp</a></nav>
  </main>`;
}
function about() {
  return `<main class="about-page">
    ${pageIntro("About GIMS Hospital", '<span class="about-title-welcome">Welcome to </span><span class="about-title-hospital">GIMS Hospital</span><span class="about-title-promise"><span class="about-title-separator" aria-hidden="true"> - </span>Your Health, <em>Our Priority</em></span>', "At GIMS Hospital, we believe that exceptional healthcare is a fundamental right for everyone.", ctaRow("#/contact", "Contact GIMS Hospital"))}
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
          <a class="button" href="#/contact">Contact GIMS Hospital ${icon("arrow")}</a>
        </div>
      </div>
    </section>
  </main>`;
}
function departmentsPage() {
  return `<main>${pageIntro("Our departments", "Focused expertise. One connected team.", `Explore the ${departments.length} departments at GIMS Hospital and find the right care team for your next visit.`, ctaRow("#/enquiry/doctor", "Doctor appointment enquiry"))}<section class="section departments-section"><div class="container"><div class="departments-section-intro"><div><div class="eyebrow">Our departments</div><h2>Care designed around the whole patient.</h2></div><p>From everyday care to specialist treatment, each GIMS department brings clinical focus and a human welcome.</p></div><div class="department-page-grid">${departments.map(departmentCard).join("")}</div></div></section></main>`;
}
function diagnostics() {
  return `<main>${pageIntro("Advanced diagnostics", "Clearer answers, closer to home.", "Our diagnostic services help doctors and patients make informed next steps, with testing conducted at GIMS Hospital.", ctaRow("#/enquiry/labs", "Labs appointment enquiry"))}<section class="section"><div class="container diagnostics-detail"><div class="diagnostic-panel blue-panel"><div class="eyebrow">Part A / Laboratory services</div><h2>Laboratory Services</h2><p>From routine screening to specialist support, our laboratory team is here for hospital-based testing and dependable turnaround.</p><div class="tag-cloud">${labServices.map((service) => `<span>${service}</span>`).join("")}</div><a class="button button-light" href="#/enquiry/labs">Labs appointment enquiry ${icon("arrow")}</a></div><div class="diagnostic-panel slate-panel"><div class="eyebrow">Part B / Medical imaging</div><h2>Imaging & scans</h2><p>Plan your visit for ultrasound, echocardiogram, or Doppler testing. Our team will share preparation guidance after your enquiry.</p><div class="scan-list">${scanServices.map((service, i) => `<div><span>0${i + 1}</span><strong>${service}</strong><small>Hospital visit · preparation shared by team</small></div>`).join("")}</div><a class="button" href="#/enquiry/scan">Scan appointment enquiry ${icon("arrow")}</a></div></div></section><section class="section soft"><div class="container callout"><div><div class="eyebrow">Before your visit</div><h2>No home sample collection.</h2><p>All laboratory tests are conducted at GIMS Hospital, Sophie Community, Beachside, Congo Town, Monrovia. Send an enquiry and our team will help you prepare.</p></div><a class="text-link" href="#/contact">Ask the patient desk ${icon("arrow")}</a></div></section></main>`;
}
function facility() {
  return `<main>${pageIntro("Our facility", "Space designed for steady care.", "A modern hospital environment for urgent moments, planned visits, recovery, and the everyday work of getting well.", ctaRow("#/contact", "Ask about a facility service"))}<section class="section"><div class="container facility-grid">${facilities.map(([title, copy, code], i) => `<article class="facility-card ${i < 2 ? "featured" : ""}"><div class="facility-meta"><span>${code}</span><span>0${i + 1}</span></div><h2>${title}</h2><p>${copy}</p></article>`).join("")}</div></section></main>`;
}
function news() {
  const posts = [["Community health outreach", "A closer look at how GIMS is working with communities around Monrovia to make preventive care more practical.", "Community"], ["Know your numbers", "Small, consistent checks can make a meaningful difference. Explore our preventive wellness approach.", "Awareness"], ["Inside GIMS", "A behind-the-scenes look at the people and systems preparing our hospital for the next patient.", "Hospital life"]];
  return `<main>${pageIntro("News & updates", "Useful news for healthier days.", "Hospital updates, community outreach, and practical health awareness from the GIMS team.", ctaRow("#/contact", "Talk to GIMS"))}<section class="section"><div class="container news-grid">${posts.map(([title, copy, tag], i) => `<article class="news-card"><div class="news-tag">${tag} · 0${i + 1}</div><h2>${title}</h2><p>${copy}</p><a class="text-link" href="#/contact">Ask us about this ${icon("arrow")}</a></article>`).join("")}</div></section></main>`;
}
function careers() {
  return careersPage();
}
function contact() {
  const directions = "https://www.google.com/maps/dir/?api=1&destination=GIMS+Hospital+Sophie+Community+Beachside+Monrovia";
  const shareLocation = "https://wa.me/?text=Here%20is%20the%20Google%20Maps%20location%20for%20GIMS%20Hospital%20in%20Sophie%20Community%2C%20Beachside%2C%20Monrovia%3A%20https%3A%2F%2Fwww.google.com%2Fmaps%2Fsearch%2F%3Fapi%3D1%26query%3DGIMS%2BHospital%2BSophie%2BCommunity%2BBeachside%2BMonrovia";
  const mapEmbed = "https://www.google.com/maps?q=GIMS+Hospital+Sophie+Community+Beachside+Congo+Town+Monrovia&output=embed";
  return `<main>
    ${pageIntro("Contact GIMS Hospital", "We’re Here When You Need Us", "Reach out to GIMS Hospital for appointments, international insurance inquiries, corporate health services, or 24/7 Walk-In & Emergency Reception in Monrovia.", ctaRow("#/contact", "Send a message"))}
    <section class="section contact-main-section">
      <div class="container contact-layout contact-layout-new">
        <div class="contact-details">
          <div class="contact-card contact-reception-card">
            <span class="contact-status"><span class="live-dot"></span> Open 24/7</span>
            <div class="eyebrow">Walk-in care</div>
            <h2>24/7 Walk-In & Emergency Reception</h2>
            <p>Our reception team is ready around the clock for walk-in care, outpatient support, diagnostics, and inpatient coordination.</p>
            <div class="contact-detail-list">
              <a class="contact-detail-row" href="tel:+231880148888"><span class="contact-detail-icon">⌕</span><span><small>Emergency contact numbers</small><strong>${emergencyNumbers}</strong></span></a>
              <a class="contact-detail-row" href="https://wa.me/231770333111" target="_blank" rel="noreferrer"><span class="contact-detail-icon">◌</span><span><small>Emergency contact numbers</small><strong>${emergencyNumbers}</strong></span></a>
              <a class="contact-detail-row" href="mailto:info@gimshealth.org"><span class="contact-detail-icon">@</span><span><small>Email</small><strong>info@gimshealth.org</strong></span></a>
            </div>
          </div>
          <div class="contact-card contact-info-card">
            <div class="contact-info-item"><span class="eyebrow">Operating hours</span><strong>Open 24 Hours, 7 Days a Week</strong><p>Walk-in & Emergency Reception, Outpatient, Diagnostics & Inpatient Care</p></div>
            <div class="contact-info-item"><span class="eyebrow">Find GIMS</span><strong>Sophie Community, Beachside, Congo Town</strong><p>Monrovia 1000, Liberia</p></div>
          </div>
        </div>
        <div class="contact-map-card">
          <div class="contact-map-frame"><iframe title="GIMS Hospital location map" src="${mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
          <div class="contact-map-actions"><a class="button" href="${directions}" target="_blank" rel="noreferrer">Get Directions in Google Maps ${icon("arrow")}</a><a class="button button-outline" href="${shareLocation}" target="_blank" rel="noreferrer">Share Location via WhatsApp ${icon("arrow")}</a></div>
          <div class="landmark-note"><span class="map-pin">+</span><div><strong>Landmark & Access Note</strong><p>Located in Sophie Community along the Beachside road in Congo Town. From Tubman Boulevard, turn toward the beachside at the Sophie junction and follow the signs to GIMS Hospital.</p></div></div>
        </div>
      </div>
    </section>
    <section class="section soft contact-inquiry-section"><div class="container contact-inquiry-wrap">
      <div class="contact-inquiry-intro"><div class="eyebrow">Quick inquiry</div><h2>Tell us how we can help.</h2>
        <p>Your enquiry will be recorded securely and its notification sent to ${CONTACT_PRIMARY_EMAIL}, with ${CONTACT_COPY_EMAIL} copied.</p>
        <p>For urgent care, call the hospital. Do not wait for an online enquiry response.</p>
      </div>
      <form class="contact-inquiry-form" id="contact-form" method="post" action="/api/contact/enquiries" enctype="multipart/form-data">
        <label>Full Name<input name="name" required maxlength="160" placeholder="Your full name" /></label>
        <label>Phone / WhatsApp Number<input name="phone" type="tel" required maxlength="60" placeholder="+231 77 033 3111" /></label>
        <label>Department / Inquiry Type<select name="service" required><option value="">Choose an inquiry type</option>${contactServices.map((service) => `<option>${service}</option>`).join("")}</select></label>
        <label>Message<textarea name="message" maxlength="4000" placeholder="Tell us what you need"></textarea></label>
        <button class="button" type="submit">Send Message ${icon("arrow")}</button><div class="form-status" aria-live="polite"></div>
      </form>
    </div></section>
    <nav class="contact-mobile-bar" aria-label="Quick contact actions"><a href="tel:+231770333111"><span>⌕</span>Call 24/7 Desk</a><a href="${directions}" target="_blank" rel="noreferrer"><span>↗</span>Google Maps Directions</a></nav>
  </main>`;
}
function enquiry(type) {
  const config = {
    doctor: { title: "Doctor appointment enquiry", kicker: "Patient desk / Doctor", copy: "Tell us about the care you are looking for. This is an enquiry, not an instant confirmed booking.", field: `<label>Department<select name="service" required><option value="">Choose a department</option>${departments.map(([name]) => `<option>${name}</option>`).join("")}</select></label>`, notes: "Enquiry details / symptoms (optional)", cta: "Send doctor enquiry" },
    labs: { title: "Labs appointment enquiry", kicker: "Patient desk / Laboratory", copy: "Plan your hospital laboratory visit. Attach a prescription or referral document if you have one, and our team will respond accordingly.", field: `<label>Lab service / category<select name="service" required><option value="">Choose a service</option>${labServices.map((name) => `<option>${name}</option>`).join("")}</select></label>`, notes: "Additional notes (optional)", cta: "Send labs enquiry" },
    scan: { title: "Scan appointment enquiry", kicker: "Patient desk / Imaging", copy: "Choose your scan type and a preferred visit window. Attach a prescription or referral document if available, and our team will share preparation guidance.", field: `<label>Scan type<select name="service" required><option value="">Choose a scan</option>${scanServices.map((name) => `<option>${name}</option>`).join("")}</select></label>`, notes: "Referring doctor / clinical notes (optional)", cta: "Send scan enquiry" }
  }[type];
  const diagnostic = type !== "doctor";
  const referral = diagnostic ? `<label>How were you referred?<select name="referralSource" required><option value="">Choose one</option><option>Doctor</option><option>Hospital</option><option>Clinic</option><option>Self-referred</option><option>Other</option></select></label><div class="referral-details full" hidden><label>Referring doctor / contact person<input name="referrerName" placeholder="Name, if applicable" /></label><label>Hospital / clinic name<input name="referrerOrganization" placeholder="Organization, if applicable" /></label></div>` : "";
  const upload = diagnostic ? `<label class="full">Upload prescription / referral document <input name="prescription" type="file" accept=".pdf,.jpg,.jpeg,.png" /><span class="field-help">Optional · PDF, JPG, JPEG, or PNG · max 8 MB</span></label>` : "";
  return `<main><section class="form-page"><div class="container form-layout"><div class="form-aside"><div class="eyebrow">${config.kicker}</div><h1>${config.title}</h1><p>${config.copy}</p><div class="form-aside-note"><span>${icon("shield")}</span><span>Your details stay with the GIMS patient desk. ${diagnostic ? "Laboratory and Scans enquiries, including optional documents, are sent to admin@gimshealth.org." : "New Doctor enquiries are recorded securely on the server and notified to admin@gimshealth.org."}</span></div><a class="text-link" href="#/contact">Need help first? Talk to us ${icon("arrow")}</a></div><form class="enquiry-form" id="enquiry-form" data-type="${type}" method="post" action="${diagnostic ? "/api/diagnostics/enquiries" : "/api/enquiries"}" enctype="multipart/form-data"><div class="form-header"><span>Step 1 / Your details</span><strong>Required fields are marked by the form.</strong></div><div class="form-grid"><label>Full name<input name="name" required placeholder="Your full name" /></label><label>Email ID<input name="email" type="email" required placeholder="you@example.com" /></label><label>Mobile number<div class="phone-input"><span>+231</span><input name="mobile" type="tel" required placeholder="880 148 888" /></div></label><label>WhatsApp number<div class="phone-input"><span>+231</span><input name="whatsapp" type="tel" required placeholder="770 333 111" /></div><span class="checkbox-row"><input id="same-whatsapp" type="checkbox" /> <span>Same as mobile number</span></span></label><label>Date of birth<input name="dob" type="date" required /></label>${config.field}<label>Preferred hospital visit date<input name="preferredDate" type="date" required /></label><label>Preferred time slot<select name="timeSlot" required><option value="">Choose a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>${referral}${upload}<label class="full">${config.notes}<textarea name="details" placeholder="Share any helpful context"></textarea></label></div><div class="form-footer"><span>This enquiry will be recorded securely and its notification sent to admin@gimshealth.org.</span><button class="button" type="submit">${config.cta} ${icon("arrow")}</button></div><div class="form-status" aria-live="polite"></div></form></div></section></main>`;
}
function confirmation(ref, data, notification = {}) {
  const escapeText = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const accepted = (notification == null ? void 0 : notification.emailStatus) === "sent";
  const contactEnquiry = data.type === "contact";
  const primaryEmail = contactEnquiry ? CONTACT_PRIMARY_EMAIL : "admin@gimshealth.org";
  const recipientDescription = contactEnquiry ? `${primaryEmail}, with ${CONTACT_COPY_EMAIL} copied` : primaryEmail;
  const emailStatuses = {
    sent: "Email notification accepted by the mail provider. Inbox delivery is not confirmed here.",
    partial: "The mail provider accepted only part of the notification; delivery to both email addresses is not confirmed.",
    failed: "Email notification failed. Please contact the patient desk with your reference ID.",
    pending: "Email notification pending. Please contact the patient desk with your reference ID.",
    sending: "Email notification is in progress; delivery is not yet confirmed.",
    uncertain: "Email notification is unconfirmed. Please contact the patient desk with your reference ID."
  };
  const emailStatus = emailStatuses[notification == null ? void 0 : notification.emailStatus] || emailStatuses.uncertain;
  const description = accepted ? `Your enquiry has been recorded. The mail provider accepted its notification for ${recipientDescription}. Keep this reference ID for follow-up.` : contactEnquiry && (notification == null ? void 0 : notification.emailStatus) === "partial" ? `Your enquiry has been recorded, but the mail provider accepted only part of its notification. Notification to ${recipientDescription} is not confirmed for both recipients. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.` : `Your enquiry has been recorded, but its email notification to ${recipientDescription} is not confirmed. Please contact the patient desk with this reference ID. Do not submit the same enquiry again.`;
  const message = encodeURIComponent(`Hello GIMS Hospital, please help me follow up on my recorded enquiry. Reference: ${ref}.`);
  const emailLink = `mailto:${primaryEmail}?${contactEnquiry ? `cc=${encodeURIComponent(CONTACT_COPY_EMAIL)}&` : ""}subject=${encodeURIComponent(`GIMS enquiry ${ref}`)}&body=${encodeURIComponent(`Please help me follow up on my recorded enquiry. Reference: ${ref}.`)}`;
  const firstName = String(data.name || "there").trim().split(/\s+/)[0] || "there";
  return `<main><section class="confirmation-page"><div class="container confirmation-card"><div class="success-mark">${icon("check")}</div><div class="eyebrow">Enquiry recorded</div><h1>Thank you, ${escapeText(firstName)}.</h1><p>${description}</p><div class="reference"><span>Reference ID</span><strong>${escapeText(ref)}</strong></div><div class="confirmation-actions"><a class="button" href="https://wa.me/231770333111?text=${message}" target="_blank" rel="noreferrer">Send via WhatsApp now ${icon("arrow")}</a><a class="text-link" href="${escapeText(emailLink)}">Email the patient desk ${icon("arrow")}</a><a class="text-link" href="#/">Back to GIMS home ${icon("arrow")}</a></div><div class="small-note" role="status">${emailStatus} Opening Email or WhatsApp does not send a message; press Send in that app.</div></div></section></main>`;
}
let legacyAdminAuthorized = false;
let renderSequence = 0;
function admin() {
  return legacyAdminAuthorized ? enquiriesDashboard() : adminLoginPage();
}
function cleanPageLinks(html) {
  return html.replace(/href="#(\/[^"]*)"/g, 'href="$1"');
}
function missingPage(unavailable = false) {
  return `<main>${pageIntro(unavailable ? "Please try again" : "Page not found", unavailable ? "Current opportunities are temporarily unavailable." : "We couldn’t find that page.", unavailable ? "Please try again later or email hr@gimshealth.org for careers enquiries." : "This address or job opening may have changed. Explore our services or contact the patient desk.", ctaRow("#/", "Back to GIMS home"))}</main>`;
}
function renderPublicPage(path, data = {}) {
  let content;
  if (data.notFound || data.unavailable) content = missingPage(data.unavailable);
  else if (path === "/admin" || path === "/admin/careers") return adminLoginPage();
  else content = path === "/" ? home() : path === "/about" ? about() : path === "/departments" ? departmentsPage() : path === "/diagnostics" ? diagnostics() : path === "/insurance" ? insuranceDeskPage() : path === "/facility" ? facility() : path === "/news" ? news() : path === "/careers" ? careersPage(data) : path === "/contact" ? contact() : path === "/enquiry/doctor" ? enquiry("doctor") : path === "/enquiry/labs" ? enquiry("labs") : path === "/enquiry/scan" ? enquiry("scan") : missingPage();
  return cleanPageLinks(`${header(path)}${content}${footer()}`);
}
function updatePageMetadata(path, options = {}) {
  const metadata = pageMetadata(path, options);
  document.title = metadata.title;
  if (!document.head) return;
  document.head.querySelectorAll('meta[name="description"], meta[name="robots"], meta[name="keywords"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], title').forEach((node) => node.remove());
  document.head.insertAdjacentHTML("beforeend", renderHead(metadata));
}
async function render() {
  var _a;
  const path = getPath();
  const sequence = ++renderSequence;
  legacyAdminAuthorized = false;
  if (path === "/admin") {
    document.querySelector("#app").innerHTML = '<main class="admin-login"><div class="admin-login-card"><p role="status">Checking staff access…</p></div></main>';
    try {
      const result = await fetch("/api/auth/me", { credentials: "same-origin" });
      const auth = await result.json();
      legacyAdminAuthorized = Boolean(result.ok && auth.authorized);
    } catch {
      legacyAdminAuthorized = false;
    }
    if (sequence !== renderSequence || getPath() !== path) return;
  }
  let content = path === "/" ? home() : path === "/about" ? about() : path === "/departments" ? departmentsPage() : path === "/diagnostics" ? diagnostics() : path === "/insurance" ? insuranceDeskPage() : path === "/facility" ? facility() : path === "/news" ? news() : path === "/careers" ? careers() : path === "/contact" ? contact() : path === "/enquiry/doctor" ? enquiry("doctor") : path === "/enquiry/labs" ? enquiry("labs") : path === "/enquiry/scan" ? enquiry("scan") : path === "/admin/careers" ? adminCareersPage() : path === "/admin" ? admin() : missingPage();
  document.querySelector("#app").innerHTML = path.startsWith("/admin") ? content : cleanPageLinks(`${header()}${content}${footer()}`);
  updatePageMetadata(path);
  if (path === "/insurance") window.scrollTo(0, 0);
  bindEvents();
  if (path === "/careers") bindCareersPage();
  if (path === "/admin/careers") bindAdminCareersPage();
  if (path === "/admin" && !legacyAdminAuthorized) bindAdminLoginPage();
  if (path === "/admin" && legacyAdminAuthorized) {
    bindEnquiriesDashboard();
    (_a = document.querySelector("#admin-logout")) == null ? void 0 : _a.addEventListener("click", async () => {
      try {
        const auth = await (await fetch("/api/auth/me", { credentials: "same-origin" })).json();
        const response = await fetch("/api/auth/logout", { method: "POST", headers: { "X-CSRF-Token": auth.csrfToken }, credentials: "same-origin" });
        if (!response.ok) throw new Error("Logout failed");
        render();
      } catch {
        window.alert("Unable to sign out. Reload the page and try again.");
      }
    });
  }
}
let revealObserver;
function enhanceHomepage() {
  const homepage = document.querySelector(".home-page");
  document.body.classList.toggle("home-view", Boolean(homepage));
  revealObserver == null ? void 0 : revealObserver.disconnect();
  if (!homepage) return;
  homepage.querySelectorAll("[data-care-type]").forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.dataset.careType;
      if (!Object.hasOwn(careChoices, type)) return;
      homepage.querySelectorAll("[data-care-type]").forEach((tab) => {
        tab.setAttribute("aria-pressed", String(tab === button));
      });
      homepage.querySelector("#care-choice").innerHTML = careChoice(type);
    });
  });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  homepage.querySelectorAll(".section > .container, .location-banner > .container").forEach((section) => {
    section.classList.add("reveal", "reveal-pending");
    revealObserver.observe(section);
  });
}
function bindEvents() {
  var _a;
  enhanceHomepage();
  const requestedDepartment = new URLSearchParams(((_a = window.location.hash) == null ? void 0 : _a.startsWith("#/")) ? window.location.hash.split("?")[1] || "" : window.location.search || "").get("department");
  const departmentSelect = document.querySelector('#enquiry-form[data-type="doctor"] select[name="service"]');
  if (departmentSelect && departments.some(([name]) => name === requestedDepartment)) {
    departmentSelect.value = requestedDepartment;
  }
  document.querySelectorAll(".mobile-menu").forEach((button) => button.addEventListener("click", () => {
    var _a2;
    return (_a2 = document.querySelector(".main-nav")) == null ? void 0 : _a2.classList.toggle("open");
  }));
  document.querySelectorAll(".main-nav a").forEach((a) => a.addEventListener("click", () => {
    var _a2;
    return (_a2 = document.querySelector(".main-nav")) == null ? void 0 : _a2.classList.remove("open");
  }));
  const same = document.querySelector("#same-whatsapp");
  const mobile = document.querySelector('input[name="mobile"]');
  const whatsapp = document.querySelector('input[name="whatsapp"]');
  if (same && mobile && whatsapp) same.addEventListener("change", () => {
    whatsapp.value = same.checked ? mobile.value : "";
    if (same.checked) mobile.addEventListener("input", () => {
      if (same.checked) whatsapp.value = mobile.value;
    });
  });
  const form = document.querySelector("#enquiry-form");
  const referralSource = form == null ? void 0 : form.querySelector('select[name="referralSource"]');
  const referralDetails = form == null ? void 0 : form.querySelector(".referral-details");
  const updateReferralFields = () => {
    if (!referralSource || !referralDetails) return;
    const referred = ["Doctor", "Hospital", "Clinic"].includes(referralSource.value);
    referralDetails.hidden = !referred;
    referralDetails.querySelectorAll("input").forEach((input) => {
      input.required = referred && input.name === "referrerOrganization";
    });
  };
  referralSource == null ? void 0 : referralSource.addEventListener("change", updateReferralFields);
  updateReferralFields();
  if (form) form.addEventListener("submit", async (event) => {
    var _a2, _b;
    event.preventDefault();
    const type = form.dataset.type;
    const status = form.querySelector(".form-status");
    const submit = form.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(form).entries());
    (_a2 = form.dataset).submissionId || (_a2.submissionId = crypto.randomUUID());
    const payload = new FormData(form);
    payload.set("type", type);
    payload.set("submissionId", form.dataset.submissionId);
    payload.set("mobile", `+231 ${data.mobile || ""}`.trim());
    payload.set("whatsapp", `+231 ${data.whatsapp || ""}`.trim());
    submit.disabled = true;
    status.className = "form-status";
    status.textContent = "Sending securely to the GIMS patient desk…";
    try {
      const endpoint = type === "doctor" ? "/api/enquiries" : "/api/diagnostics/enquiries";
      const prepared = ((_b = payload.get("prescription")) == null ? void 0 : _b.size) ? await prepareSubmission(payload, "prescription", (message) => {
        status.textContent = message;
      }) : { body: payload, headers: {} };
      const response = await fetch(endpoint, { method: "POST", headers: { "X-GIMS-Request": "1", ...prepared.headers }, body: prepared.body, credentials: "same-origin" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The enquiry could not be sent.");
      document.querySelector("#app").innerHTML = cleanPageLinks(`${header()}${confirmation(result.reference, { ...data, type }, { emailStatus: result.emailStatus })}${footer()}`);
      updatePageMetadata(getPath(), { confirmation: true });
      window.scrollTo(0, 0);
    } catch (error) {
      status.className = "form-status error";
      status.textContent = error.message || "The enquiry could not be sent. Please try again.";
      submit.disabled = false;
    }
  });
  const general = document.querySelector("#general-form");
  if (general) general.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = general.querySelector(".form-status");
    status.className = "form-status success";
    status.textContent = "Thanks — the patient desk will be in touch shortly.";
    general.reset();
  });
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) contactForm.addEventListener("submit", async (event) => {
    var _a2;
    event.preventDefault();
    const status = contactForm.querySelector(".form-status");
    const submit = contactForm.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(contactForm).entries());
    (_a2 = contactForm.dataset).submissionId || (_a2.submissionId = crypto.randomUUID());
    const payload = new FormData(contactForm);
    payload.set("type", "contact");
    payload.set("submissionId", contactForm.dataset.submissionId);
    submit.disabled = true;
    status.className = "form-status";
    status.textContent = "Sending securely to the GIMS patient desk…";
    try {
      const response = await fetch("/api/contact/enquiries", { method: "POST", headers: { "X-GIMS-Request": "1" }, body: payload, credentials: "same-origin" });
      const result = await response.json();
      if (!response.ok || typeof (result == null ? void 0 : result.reference) !== "string" || !result.reference.trim()) throw new Error((result == null ? void 0 : result.error) || "The enquiry could not be confirmed. Try again with this form; its submission reference is retained.");
      document.querySelector("#app").innerHTML = cleanPageLinks(`${header()}${confirmation(result.reference, { ...data, type: "contact" }, { emailStatus: result.emailStatus })}${footer()}`);
      updatePageMetadata(getPath(), { confirmation: true });
      window.scrollTo(0, 0);
    } catch (error) {
      status.className = "form-status error";
      status.textContent = error.message || "The enquiry could not be confirmed. Try again with this form; its submission reference is retained.";
      submit.disabled = false;
    }
  });
  document.querySelectorAll(".status-select").forEach((select) => select.addEventListener("change", () => {
    const enquiries = JSON.parse(localStorage.getItem("gimsEnquiries") || "[]");
    enquiries[Number(select.dataset.enquiryIndex)].status = select.value;
    localStorage.setItem("gimsEnquiries", JSON.stringify(enquiries));
  }));
}
if (typeof window !== "undefined") {
  const migrateLegacyLink = () => {
    if (!window.location.hash.startsWith("#/")) return false;
    window.history.replaceState({}, "", window.location.hash.slice(1));
    return true;
  };
  window.addEventListener("hashchange", () => {
    migrateLegacyLink();
    render();
  });
  window.addEventListener("popstate", () => {
    migrateLegacyLink();
    render();
  });
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!link || link.target || link.hasAttribute("download")) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || !["http:", "https:"].includes(url.protocol)) return;
    const pathname = url.hash.startsWith("#/") ? url.hash.slice(1).split("?")[0] : url.pathname;
    if (pathname === "/careers") return;
    if (!["/", "/about", "/departments", "/diagnostics", "/insurance", "/facility", "/news", "/contact", "/enquiry/doctor", "/enquiry/labs", "/enquiry/scan", "/admin", "/admin/careers"].includes(pathname)) return;
    if (url.hash && !url.hash.startsWith("#/")) return;
    event.preventDefault();
    navigate(url.hash.startsWith("#/") ? url.hash.slice(1) : `${url.pathname}${url.search}`);
  });
  const migrated = migrateLegacyLink();
  if (migrated && getPath() === "/careers") {
    window.location.reload();
  } else if (!migrated && !getPath().startsWith("/admin") && document.querySelector("#app main")) {
    bindEvents();
    if (getPath() === "/careers") bindCareersPage();
  } else render();
}
function renderPage(path, publicData = {}) {
  return renderPublicPage(path, publicData);
}
export {
  renderPage
};
