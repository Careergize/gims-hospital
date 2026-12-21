import { writeFile } from 'node:fs/promises';
import { PUBLIC_PAGES, sitemapXml, robotsText } from '../shared/seo.mjs';

// The server adds active public job URLs at request time. No database is read at build time.
await writeFile(new URL('../public/sitemap.xml', import.meta.url), sitemapXml());
await writeFile(new URL('../public/robots.txt', import.meta.url), robotsText());
const routes = Object.entries(PUBLIC_PAGES).map(([path, page]) => ({ path, title: page.title }));
routes.push({ path: '/admin', title: 'GIMS Staff Sign-In' }, { path: '/admin/careers', title: 'GIMS Careers Management' });
await writeFile(new URL('../public/manus-routes.json', import.meta.url), `${JSON.stringify({ routes }, null, 2)}\n`);
