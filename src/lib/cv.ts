import { resolve } from 'node:path';
import { cvApproved, isRelease } from './site';

export function getCvFile() {
  if (!isRelease) return resolve('review/george-staines-cv.pdf');
  return cvApproved ? resolve('src/content/george-staines-cv.pdf') : undefined;
}
