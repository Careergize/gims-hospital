import { approvedInsuranceProviders } from '../shared/insurance.mjs';

export function insuranceDeskPage() {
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
          ${approvedInsuranceProviders.map(name => `<article class="insurance-provider"><div class="insurance-provider-top"><span class="insurance-provider-mark" aria-hidden="true">✓</span><span class="insurance-provider-status">Approved provider</span></div><h3>${name}</h3></article>`).join('')}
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
