import { extname } from 'node:path';
import { PUBLIC_PAGES, JOB_ID, normalizePath, pageMetadata, renderHead, sitemapXml, robotsText } from '../shared/seo.mjs';

export function installSeo(app, { loadTemplate, renderPage, loadJobs }) {
  app.get('/sitemap.xml', async (request, response, next) => {
    try {
      const { jobs } = await loadJobs();
      response.set('Cache-Control', 'no-cache').type('application/xml').send(sitemapXml(jobs));
    } catch {
      // Core public pages remain discoverable if the optional live jobs catalogue is unavailable.
      response.set('Cache-Control', 'no-cache').type('application/xml').send(sitemapXml());
    }
  });
  app.get('/robots.txt', (request, response) => response.set('Cache-Control', 'no-cache').type('text/plain').send(robotsText()));
  app.use(async (request, response, next) => {
    if (!['GET', 'HEAD'].includes(request.method) || request.path.startsWith('/api/') || request.path.startsWith('/auth/')) return next();
    const path = normalizePath(request.path);
    const privatePage = path === '/admin' || path === '/admin/careers';
    if (!PUBLIC_PAGES[path] && !privatePage && (extname(path) || path.startsWith('/@') || path.startsWith('/src/') || path.startsWith('/node_modules/'))) return next();
    if ((PUBLIC_PAGES[path] || privatePage) && path !== request.path) {
      return response.redirect(301, `${path}${request.url.includes('?') ? request.url.slice(request.url.indexOf('?')) : ''}`);
    }
    let notFound = !PUBLIC_PAGES[path] && !privatePage;
    let unavailable = false;
    let jobs = [], mailReady = false, job;
    if (path === '/careers') {
      const selectedId = request.query.job;
      if (selectedId !== undefined && (typeof selectedId !== 'string' || !JOB_ID.test(selectedId))) notFound = true;
      if (!notFound) {
        try {
          ({ jobs, mailReady } = await loadJobs());
          jobs = jobs.filter(item => !item.deletedAt);
          if (selectedId) { job = jobs.find(item => item.id.toLowerCase() === selectedId.toLowerCase()); notFound = !job; }
        } catch { unavailable = true; }
      }
    }
    try {
      const metadata = pageMetadata(path, { job, notFound, unavailable });
      const template = await loadTemplate(request.originalUrl);
      const body = await renderPage(path, { jobs, mailReady, job, notFound, unavailable });
      const html = template.replace('<!--seo-head-->', renderHead(metadata)).replace('<!--app-html-->', () => body);
      if (!template.includes('<!--seo-head-->') || !template.includes('<!--app-html-->')) throw new Error('Missing server-rendering template markers.');
      response.set('Cache-Control', privatePage ? 'private, no-store' : 'no-cache');
      if (privatePage || notFound || unavailable) response.set('X-Robots-Tag', 'noindex, nofollow');
      response.status(unavailable ? 503 : notFound ? 404 : 200).type('html').send(html);
    } catch (error) { next(error); }
  });
}
