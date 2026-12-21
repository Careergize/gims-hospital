import express from 'express';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { installAuth } from './server/auth.mjs';
import { installCareers, loadPublicJobs as loadMysqlPublicJobs } from './server/careers-api.mjs';
import { installGoogleBackend, loadGooglePublicJobs } from './server/google-backend.mjs';
import { callAppsScript } from './server/apps-script-client.mjs';
import { readFile } from 'node:fs/promises';
import { installSeo } from './server/seo.mjs';
import { installDiagnostics } from './server/diagnostics-api.mjs';
import { installMailDiagnostics } from './server/mail-diagnostics.mjs';
import { databaseReady, closeDb } from './server/db.mjs';
import { PublicError } from './server/validation.mjs';

export const backendName = () => process.env.GIMS_BACKEND || 'apps-script';
export async function loadPublicJobs() {
  return backendName() === 'mysql' ? loadMysqlPublicJobs() : loadGooglePublicJobs();
}

export function createApp({ backend = backendName(), googleOptions } = {}) {
  if (!['mysql', 'apps-script'].includes(backend)) throw new Error('Unsupported GIMS_BACKEND.');
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use((request, response, next) => {
    response.set('X-Content-Type-Options', 'nosniff');
    response.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (request.path.startsWith('/api/') || request.path.startsWith('/auth/')) response.set('Cache-Control', 'no-store');
    next();
  });
  app.use(express.json({ limit: '32kb' }));
  app.get('/health', async (request, response) => {
    let ready = false;
    try { ready = backend === 'mysql' ? await databaseReady() : Boolean((await (googleOptions?.call || callAppsScript)('health'))?.ready); } catch { /* expose readiness only */ }
    response.set('Cache-Control', 'no-store').status(ready ? 200 : 503).type('text').send(ready ? 'ok' : backend === 'mysql' ? 'Careers database initialization required.' : 'Google backend setup or availability needs attention.');
  });
  if (backend === 'apps-script') installGoogleBackend(app, googleOptions);
  else {
    installAuth(app);
    installCareers(app);
    installDiagnostics(app);
    installMailDiagnostics(app);
  }
  app.get('/api/backend', (request, response) => response.json({ backend, chunkedUploads: backend === 'apps-script' }));
  app.use('/api', (request, response) => response.status(404).json({ error: 'API endpoint not found.' }));
  for (const [path, destination] of [['/careers.php','/careers'], ['/admin/careers.php','/admin/careers']]) {
    app.get(path, (request, response) => {
      const job = typeof request.query.job === 'string' && /^[0-9a-f-]{36}$/i.test(request.query.job) ? `?job=${encodeURIComponent(request.query.job)}` : '';
      response.set('Cache-Control', 'no-cache').redirect(301, `${destination}${job}`);
    });
  }
  return app;
}
export function installErrorHandler(app) {
  app.use((error, request, response, next) => {
    if (response.headersSent) return next(error);
    const status = error instanceof PublicError ? error.status : error.type === 'entity.too.large' ? 413 : 500;
    const message = error instanceof PublicError ? error.message : status === 413 ? 'The request is too large.' : 'The service could not complete your request. Please try again.';
    if (status === 500) console.warn('A GIMS server request failed; no personal or credential data was logged.');
    response.status(status).json({ error: message });
  });
}
async function start() {
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid TCP port.');
  const app = createApp();
  const server = createServer(app);
  server.requestTimeout = 60000;
  server.headersTimeout = 30000;
  let vite;
  if (process.argv.includes('--dev')) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({ server: { middlewareMode: true, hmr: { server }, allowedHosts: true }, appType: 'custom' });
    installSeo(app, {
      loadTemplate: async url => vite.transformIndexHtml(url, await readFile(new URL('./index.html', import.meta.url), 'utf8')),
      renderPage: async (path, data) => (await vite.ssrLoadModule('/src/entry-server.js')).renderPage(path, data),
      loadJobs: loadPublicJobs
    });
    app.use(vite.middlewares);
    app.use((request, response) => response.status(404).type('text').send('Not found.'));
  } else {
    const root = fileURLToPath(new URL('./dist/', import.meta.url));
    const template = await readFile(new URL('./dist/index.html', import.meta.url), 'utf8');
    const { renderPage } = await import('./dist-ssr/entry-server.js');
    installSeo(app, { loadTemplate: async () => template, renderPage, loadJobs: loadPublicJobs });
    app.use(express.static(root, { dotfiles: 'deny', index: false, setHeaders: (response, file) => {
      response.set('Cache-Control', file.includes('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache');
    } }));
    app.use((request, response) => response.status(404).type('text').send('Not found.'));
  }
  installErrorHandler(app);
  server.listen(port, '0.0.0.0', () => console.log(`GIMS ${vite ? 'development' : 'production'} server listening on port ${port}`));
  for (const signal of ['SIGTERM','SIGINT']) process.on(signal, () => server.close(async () => { if (vite) await vite.close(); await closeDb(); process.exit(0); }));
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await start();
