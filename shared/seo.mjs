// The verified public hospital domain; never derive canonical URLs from request headers.
export const SITE_ORIGIN = 'https://www.gimshealth.org';
export const SITE_NAME = 'GIMS Hospital';
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/gims-social-preview-v1.png`;
export const PUBLIC_PAGES = Object.freeze({
  '/': { title: 'GIMS Hospital | 24/7 Healthcare in Monrovia, Liberia', description: 'Visit GIMS Hospital in Congo Town, Monrovia for doctor consultations, laboratory tests, imaging and 24/7 emergency care. Contact our patient desk.' },
  '/about': { title: 'About GIMS Hospital | Patient-First Care in Monrovia', description: 'Learn about GIMS Hospital, established in 2022 in Monrovia, Liberia. Meet our leadership and discover our commitment to compassionate, patient-first care.' },
  '/departments': { title: 'Medical Departments in Monrovia | GIMS Hospital', description: 'Explore GIMS Hospital departments in Monrovia, including general medicine, cardiology, pediatrics, surgery and more. Ask our patient desk about your visit.' },
  '/diagnostics': { title: 'Laboratory Tests & Imaging in Monrovia | GIMS Hospital', description: 'Find hospital-based laboratory tests, ultrasound, echocardiogram and Doppler services at GIMS Hospital in Monrovia. Enquire about preparation and availability.' },
  '/insurance': { title: 'Insurance Desk | GIMS Hospital', description: 'Contact the GIMS Hospital Insurance Desk in Monrovia for help with cover checks, authorisation and billing enquiries. Coverage depends on your policy.' },
  '/facility': { title: 'Hospital Facilities & Emergency Care | GIMS Hospital', description: 'Explore GIMS Hospital facilities in Monrovia, including surgical suites, ICU beds, private rooms, emergency care and an in-house pharmacy. Ask our team.' },
  '/news': { title: 'Hospital News & Community Updates | GIMS Hospital', description: 'Read GIMS Hospital updates from Monrovia, Liberia, including community outreach, preventive health awareness and hospital life. Contact us to learn more.' },
  '/careers': { title: 'Healthcare Careers in Monrovia | GIMS Hospital', description: 'Explore current healthcare job opportunities at GIMS Hospital in Monrovia, Liberia. View role requirements and contact our HR team at hr@gimshealth.org.' },
  '/contact': { title: 'Contact GIMS Hospital | Congo Town, Monrovia, Liberia', description: 'Call GIMS Hospital on +231 880 148 888 or message +231 770 333 111. Find us in Sophie Community, Beachside, Congo Town, Monrovia. Open 24/7.' },
  '/enquiry/doctor': { title: 'Doctor Appointment Enquiry in Monrovia | GIMS Hospital', description: 'Send a doctor appointment enquiry to GIMS Hospital in Monrovia. Choose a department and preferred visit time. Our team follows up; this is not a booking.' },
  '/enquiry/labs': { title: 'Laboratory Test Enquiry in Monrovia | GIMS Hospital', description: 'Enquire about laboratory testing at GIMS Hospital in Congo Town, Monrovia. Share your preferred visit details. All tests take place at the hospital.' },
  '/enquiry/scan': { title: 'Ultrasound & Scan Enquiry in Monrovia | GIMS Hospital', description: 'Enquire about ultrasound, echocardiogram or Doppler testing at GIMS Hospital in Monrovia. Our team follows up with availability and preparation guidance.' }
});
export const JOB_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const normalizePath = path => String(path || '/').replace(/\/+$/, '') || '/';
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

export function pageMetadata(path, { job, notFound = false, unavailable = false, confirmation = false } = {}) {
  path = normalizePath(path);
  const privatePage = path === '/admin' || path.startsWith('/admin/');
  const page = PUBLIC_PAGES[path];
  const missing = notFound || (!page && !privatePage);
  let title = page?.title || 'Staff Sign-In | GIMS Hospital';
  let description = page?.description || 'Secure staff access for GIMS Hospital.';
  let canonical = page ? `${SITE_ORIGIN}${path === '/' ? '/' : path}` : null;
  if (job && path === '/careers') {
    const role = String(job.jobRole || 'Healthcare role').trim();
    title = `${role} | Careers at GIMS Hospital`;
    description = `Apply for ${role}${job.department ? ` in ${job.department}` : ''} at GIMS Hospital${job.jobLocation ? `, ${job.jobLocation}` : ', Monrovia, Liberia'}. View the requirements and contact HR at hr@gimshealth.org.`.slice(0, 160);
    canonical += `?job=${encodeURIComponent(job.id)}`;
  }
  if (missing) { title = 'Page Not Found | GIMS Hospital'; description = 'This page or job opening is no longer available. Explore GIMS Hospital services or contact our patient desk for help.'; }
  if (unavailable) { title = 'Careers Temporarily Unavailable | GIMS Hospital'; description = 'Current job opportunities could not be loaded. Please try again later or contact the GIMS Hospital HR team at hr@gimshealth.org.'; }
  if (confirmation) { title = 'Enquiry Recorded | GIMS Hospital'; description = 'Your enquiry has been recorded. Contact the GIMS patient desk for follow-up.'; }
  if (privatePage || missing || unavailable || confirmation) canonical = null;
  return { title, description, canonical, robots: privatePage || missing || unavailable || confirmation ? 'noindex, nofollow' : 'index, follow, max-image-preview:large', image: SOCIAL_IMAGE, siteName: SITE_NAME, type: 'website' };
}

export function renderHead(metadata) {
  const meta = (attribute, name, value) => `<meta ${attribute}="${name}" content="${escapeHtml(value)}" />`;
  return [
    `<title>${escapeHtml(metadata.title)}</title>`,
    meta('name', 'description', metadata.description),
    meta('name', 'robots', metadata.robots),
    meta('name', 'keywords', 'GIMS Hospital, Monrovia hospital, healthcare Liberia, Congo Town, medical services'),
    metadata.canonical ? `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />` : '',
    meta('property', 'og:type', metadata.type),
    meta('property', 'og:site_name', metadata.siteName),
    meta('property', 'og:title', metadata.title),
    meta('property', 'og:description', metadata.description),
    metadata.canonical ? meta('property', 'og:url', metadata.canonical) : '',
    meta('property', 'og:image', metadata.image),
    meta('property', 'og:image:type', 'image/png'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', 'GIMS Hospital — Gomez Institute of Medical Sciences'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', metadata.title),
    meta('name', 'twitter:description', metadata.description),
    meta('name', 'twitter:image', metadata.image),
    meta('name', 'twitter:image:alt', 'GIMS Hospital — Gomez Institute of Medical Sciences')
  ].filter(Boolean).join('\n    ');
}

export function sitemapXml(jobs = []) {
  const urls = Object.keys(PUBLIC_PAGES).map(path => `${SITE_ORIGIN}${path}`);
  for (const job of jobs) if (JOB_ID.test(String(job.id)) && !job.deletedAt) urls.push(`${SITE_ORIGIN}/careers?job=${encodeURIComponent(job.id)}`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(urls)].map(url => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}\n</urlset>\n`;
}

export function robotsText() {
  return `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /auth/\nDisallow: /admin\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
}
