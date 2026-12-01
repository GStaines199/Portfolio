import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

if (process.env.PORTFOLIO_RELEASE_APPROVED !== 'yes') {
  console.error('Complete the publication review and set PORTFOLIO_RELEASE_APPROVED=yes before a release build.');
  process.exit(1);
}

if (existsSync('review')) {
  console.error('Build the release from a clean checkout that excludes the local review directory.');
  process.exit(1);
}

const astro = new URL('../node_modules/astro/astro.js', import.meta.url);
const result = spawnSync(process.execPath, [fileURLToPath(astro), 'build'], {
  stdio: 'inherit',
  env: { ...process.env, PORTFOLIO_MODE: 'release' },
});

if (result.error) console.error(result.error);
process.exit(result.status ?? 1);
