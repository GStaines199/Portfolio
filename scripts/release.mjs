import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

if (process.env.PORTFOLIO_RELEASE_APPROVED !== 'yes') {
  console.error('Complete the publication review and set PORTFOLIO_RELEASE_APPROVED=yes before a release build.');
  process.exit(1);
}

if (existsSync('review')) {
  console.error('Build the release from a clean checkout that excludes the local review directory.');
  process.exit(1);
}

const manifest = new URL('../node_modules/astro/package.json', import.meta.url);
const { bin } = JSON.parse(readFileSync(manifest, 'utf8'));
const astro = new URL(bin.astro, manifest);
const result = spawnSync(process.execPath, [fileURLToPath(astro), 'build'], {
  stdio: 'inherit',
  env: { ...process.env, PORTFOLIO_MODE: 'release' },
});

if (result.error) console.error(result.error);
process.exit(result.status ?? 1);
