// External-hosting entry point. The managed application's server.mjs is unchanged.
import express from 'express';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createApp, installErrorHandler } from './server.mjs';
import { installSeo } from './server/seo.mjs';
import { loadPublicJobs } from './server/careers-api.mjs';
import { renderPage } from './dist-ssr/entry-server.js';

const app = createApp();
const template = await readFile(new URL('./dist/index.html', import.meta.url), 'utf8');
installSeo(app, { loadTemplate: async () => template, renderPage, loadJobs: loadPublicJobs });
// Vercel serves public/ via its CDN. This fallback also supports local adapter tests.
app.use(express.static(fileURLToPath(new URL('./dist/', import.meta.url)), {
  dotfiles: 'deny',
  index: false,
  setHeaders(response, file) {
    response.set('Cache-Control', file.includes('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache');
  }
}));
app.use((request, response) => response.status(404).type('text').send('Not found.'));
installErrorHandler(app);
export default app;
