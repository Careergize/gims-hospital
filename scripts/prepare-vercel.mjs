import { cp, mkdir, rm, access } from 'node:fs/promises';

await access(new URL('../dist/index.html', import.meta.url));
await access(new URL('../dist-ssr/entry-server.js', import.meta.url));
await rm(new URL('../public/assets/', import.meta.url), { recursive: true, force: true });
await mkdir(new URL('../public/assets/', import.meta.url), { recursive: true });
await cp(new URL('../dist/assets/', import.meta.url), new URL('../public/assets/', import.meta.url), { recursive: true });
// Express owns these routes so active job URLs can be included at request time.
// The normal build regenerates their source copies before every subsequent build.
await rm(new URL('../public/sitemap.xml', import.meta.url), { force: true });
await rm(new URL('../public/robots.txt', import.meta.url), { force: true });
console.log('Vercel assets prepared; sitemap.xml and robots.txt remain Express routes.');
