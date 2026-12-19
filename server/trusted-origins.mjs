import { readFileSync } from 'node:fs';

export function trustedOriginsFor(environment = process.env) {
  const origins = new Set(JSON.parse(readFileSync(new URL('./origins.json', import.meta.url), 'utf8')));
  if (environment.VERCEL === '1') {
    for (const host of [environment.VERCEL_URL, environment.VERCEL_PROJECT_PRODUCTION_URL]) {
      if (!host) continue;
      const url = new URL(`https://${host}`);
      if (url.host !== host || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
        throw new Error('Invalid Vercel deployment hostname.');
      }
      origins.add(url.origin);
    }
  }
  return origins;
}
