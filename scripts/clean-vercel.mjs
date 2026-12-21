import { rm } from 'node:fs/promises';

// Only remove generated browser bundles, never supplied hospital image assets.
await rm(new URL('../public/assets/', import.meta.url), { recursive: true, force: true });
console.log('Cleared generated public/assets before the Vercel build.');
