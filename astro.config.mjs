import { defineConfig } from 'astro/config';

const release = process.env.PORTFOLIO_MODE === 'release';
const origin = process.env.PORTFOLIO_ORIGIN;
const base = process.env.PORTFOLIO_BASE || '/';

if (!/^\/(?:[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*)?$/.test(base) ||
    base.split('/').some((segment) => segment === '.' || segment === '..')) {
  throw new Error('PORTFOLIO_BASE must be / or a path such as /Portfolio, with no trailing slash.');
}

if (release && (!origin || new URL(origin).origin !== origin || !origin.startsWith('https://'))) {
  throw new Error('A release requires PORTFOLIO_ORIGIN to be an HTTPS origin with no trailing slash.');
}

export default defineConfig({
  site: release ? origin : undefined,
  base,
  outDir: release ? './dist' : './.preview-dist',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
