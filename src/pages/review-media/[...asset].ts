import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { getProjects, isRelease } from '../../lib/site';

const types: Record<string, string> = {
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt; charset=utf-8',
};

export const getStaticPaths: GetStaticPaths = async () => {
  if (isRelease) return [];

  return (await getProjects()).filter((project) => project.collection === 'reviewProjects').flatMap(({ id, data }) => {
    const { image, caseHighlight, gallery, video } = data;
    const paths = new Set(gallery.map(({ path }) => path));
    if (image) paths.add(image.path);
    if (caseHighlight) paths.add(caseHighlight.image.path);
    if (video) {
      paths.add(video.path);
      paths.add(video.poster);
      paths.add(video.captions);
    }

    return [...paths].map((path) => ({ params: { asset: `${id}/${path}` }, props: { id, path } }));
  });
};

export const GET: APIRoute = async ({ props }) => {
  const file = resolve('review/assets', props.id, props.path);
  const mediaType = types[extname(file).toLowerCase()];
  const body = await readFile(file);
  return new Response(new Uint8Array(body), {
    headers: { 'Content-Type': mediaType, 'X-Robots-Tag': 'noindex' },
  });
};
