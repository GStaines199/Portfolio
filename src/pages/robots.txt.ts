import type { APIRoute } from 'astro';
import { isRelease, pathTo } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const text = isRelease && site
    ? `User-agent: *\nAllow: ${pathTo()}\nSitemap: ${new URL(pathTo('sitemap.xml'), site)}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
