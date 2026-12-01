import type { APIRoute, GetStaticPaths } from 'astro';
import { existsSync, readFileSync } from 'node:fs';
import { getCvFile } from '../../lib/cv';
import { cvApproved, isRelease } from '../../lib/site';

export const getStaticPaths: GetStaticPaths = () => {
  const file = getCvFile();
  if (isRelease && cvApproved && (!file || !existsSync(file))) {
    throw new Error('The approved CV PDF is missing from src/content.');
  }
  return file && existsSync(file)
    ? [{ params: { file: 'george-staines-cv.pdf' }, props: { file } }]
    : [];
};

export const GET: APIRoute = ({ props }) => new Response(new Uint8Array(readFileSync(props.file)), {
  headers: { 'Content-Type': 'application/pdf' },
});
