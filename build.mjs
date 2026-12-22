// Copies public/ to dist/ and fills in the site's real address for share images and links
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'localhost:3000';
const site = (/^https?:/.test(host) ? host : `https://${host}`).replace(/\/$/, '');
rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
for (const f of readdirSync('dist')) if (/\.(html|xml|txt)$/.test(f)) writeFileSync(`dist/${f}`, readFileSync(`dist/${f}`, 'utf8').replaceAll('__SITE__', site));
console.log('Built for', site);
