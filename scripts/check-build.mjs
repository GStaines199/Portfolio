import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const release = process.argv.includes('--release');
const directory = resolve(release ? 'dist' : '.preview-dist');
const base = (process.env.PORTFOLIO_BASE || '/').replace(/\/$/, '');
const errors = [];

function listHtml(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const child = join(directory, entry.name);
    if (entry.isDirectory()) return listHtml(child);
    return entry.name.endsWith('.html') ? [child] : [];
  });
}

function verifyReference(file, html, reference) {
  if (reference.startsWith('#')) {
    if (!html.includes(`id="${reference.slice(1)}"`)) errors.push(`${file} has a missing target ${reference}`);
    return;
  }
  if (!reference.startsWith('/') || reference.startsWith('//')) return;

  const pathname = new URL(reference, 'https://portfolio.test').pathname;
  if (!pathname.startsWith(`${base}/`)) {
    errors.push(`${file} references ${reference} outside the configured base path`);
    return;
  }
  const relative = decodeURIComponent(pathname.slice(base.length + 1));
  const target = resolve(directory, relative);
  const servedFile = pathname.endsWith('/') ? join(target, 'index.html') : target;
  if (!existsSync(servedFile)) errors.push(`${file} links to missing output ${reference}`);
}

const pages = listHtml(directory);
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) errors.push(`${file} needs exactly one h1`);
  if (!html.includes('lang="en-AU"')) errors.push(`${file} is missing its page language`);

  const indexable = release && !file.endsWith('404.html');
  const robots = indexable ? 'index, follow' : 'noindex, nofollow';
  if (!html.includes(`name="robots" content="${robots}"`)) errors.push(`${file} has incorrect robots metadata`);
  if (indexable && !html.includes('rel="canonical"')) errors.push(`${file} is missing its canonical URL`);

  for (const tag of html.matchAll(/<(?:a|img|script|link|video|track)\b[^>]*>/g)) {
    for (const [, link] of tag[0].matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
      verifyReference(file, html, link);
    }
    if (tag[0].startsWith('<img') && !/\balt="[^"]+"/.test(tag[0])) errors.push(`${file} has an image without descriptive alt text`);
  }
}

const robots = readFileSync(join(directory, 'robots.txt'), 'utf8');
const sitemap = readFileSync(join(directory, 'sitemap.xml'), 'utf8');
if (release && !robots.includes('Sitemap: https://')) errors.push('Public robots.txt lacks a sitemap URL');
if (!release && (!robots.includes('Disallow: /') || sitemap.includes('<loc>'))) errors.push('Preview exposes indexing directives');
if (!existsSync(join(directory, '404.html'))) errors.push('Missing custom 404.html');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${pages.length} HTML pages, internal links, generated assets and indexing directives.`);
}
