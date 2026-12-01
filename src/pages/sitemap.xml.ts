import type { APIRoute } from 'astro';
import { getProjects, isRelease, pathTo } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const sections = ['', 'projects/', 'about/', 'cv/', 'contact/'];
  const projects = isRelease ? (await getProjects()).map(({ id }) => `projects/${id}/`) : [];
  const paths = isRelease && site ? [...sections, ...projects].map((path) => new URL(pathTo(path), site)) : [];
  const urls = paths.map((url) => `  <url><loc>${url.href.replaceAll('&', '&amp;')}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
