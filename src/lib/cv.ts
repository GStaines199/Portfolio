import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { cvApproved, isRelease } from './site';

export function getCvFile() {
  if (!isRelease) {
    const reviewCv = resolve('review/george-staines-cv.pdf');
    if (existsSync(reviewCv)) return reviewCv;
  }
  return cvApproved ? resolve('src/content/george-staines-cv.pdf') : undefined;
}
